<?php

namespace App\Services;

use App\Enums\SubscriptionStatus;
use App\Models\Achievement;
use App\Models\ArtisanService;
use App\Models\Location;
use App\Models\ServiceRequest;
use App\Models\Subscription;
use App\Models\SubscriptionPlan;
use App\Models\User;
use App\Support\PlanCatalog;
use App\Support\PlanEntitlements;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\ConflictHttpException;

class SubscriptionService
{
    public function __construct(private readonly NotificationService $notifications) {}

    public function expireOverdue(): void
    {
        $due = Subscription::query()
            ->where('status', SubscriptionStatus::Active)
            ->whereNotNull('ends_at')
            ->where('ends_at', '<=', now())
            ->with('artisan')
            ->get();

        foreach ($due as $subscription) {
            $subscription->update(['status' => SubscriptionStatus::Expired]);

            if ($subscription->artisan) {
                $this->ensureFreePlan($subscription->artisan);

                $this->notifications->notify(
                    $subscription->artisan,
                    NotificationService::SUBSCRIPTION_EXPIRED,
                    'Abonnement expiré',
                    'Votre formule Premium est arrivée à échéance. Votre compte reste actif en formule Gratuite.',
                    ['subscription_id' => $subscription->id],
                );
            }
        }
    }

    public function subscribe(User $artisan, int $planId): Subscription
    {
        $plan = SubscriptionPlan::query()
            ->where('id', $planId)
            ->where('is_active', true)
            ->first();

        if (! $plan) {
            throw ValidationException::withMessages([
                'subscription_plan_id' => ['Ce plan n’est pas disponible.'],
            ]);
        }

        $subscription = DB::transaction(function () use ($artisan, $plan): Subscription {
            Subscription::query()->where('artisan_id', $artisan->id)->lockForUpdate()->get();

            $hasPending = Subscription::query()
                ->where('artisan_id', $artisan->id)
                ->where('status', SubscriptionStatus::Pending)
                ->exists();

            if ($hasPending && ! $plan->isFree()) {
                throw new ConflictHttpException('Une demande d’abonnement est déjà en attente.');
            }

            $activeSamePlan = Subscription::query()
                ->where('artisan_id', $artisan->id)
                ->where('subscription_plan_id', $plan->id)
                ->where('status', SubscriptionStatus::Active)
                ->exists();

            if ($activeSamePlan) {
                throw ValidationException::withMessages([
                    'subscription_plan_id' => ['Cette formule est déjà active.'],
                ]);
            }

            return Subscription::query()->create([
                'artisan_id' => $artisan->id,
                'subscription_plan_id' => $plan->id,
                'status' => SubscriptionStatus::Pending,
            ])->load('subscriptionPlan');
        });

        return $plan->isFree()
            ? $this->activate($subscription)
            : $subscription;
    }

    public function activate(Subscription $subscription): Subscription
    {
        $this->expireOverdue();

        return DB::transaction(function () use ($subscription): Subscription {
            $locked = Subscription::query()->whereKey($subscription->id)->lockForUpdate()->firstOrFail();
            Subscription::query()->where('artisan_id', $locked->artisan_id)->lockForUpdate()->get();

            if ($locked->status !== SubscriptionStatus::Pending) {
                throw ValidationException::withMessages([
                    'status' => ['Seule une souscription en attente peut être activée.'],
                ]);
            }

            $active = Subscription::query()
                ->where('artisan_id', $locked->artisan_id)
                ->where('status', SubscriptionStatus::Active)
                ->where('id', '!=', $locked->id)
                ->first();

            if ($active) {
                $active->update([
                    'status' => SubscriptionStatus::Expired,
                    'ends_at' => now(),
                ]);
            }

            Subscription::query()
                ->where('artisan_id', $locked->artisan_id)
                ->where('status', SubscriptionStatus::Pending)
                ->where('id', '!=', $locked->id)
                ->update([
                    'status' => SubscriptionStatus::Cancelled,
                    'cancelled_at' => now(),
                ]);

            $plan = $locked->subscriptionPlan;
            $startsAt = now();

            $locked->update([
                'status' => SubscriptionStatus::Active,
                'starts_at' => $startsAt,
                'ends_at' => $plan->isFree()
                    ? null
                    : $startsAt->copy()->addDays($plan->duration_days),
            ]);

            return $locked->fresh()->load(['subscriptionPlan', 'artisan']);
        });
    }

    public function cancel(User $actor, Subscription $subscription): Subscription
    {
        abort_unless($subscription->artisan_id === $actor->id, 404);

        return DB::transaction(function () use ($actor, $subscription): Subscription {
            $locked = Subscription::query()->whereKey($subscription->id)->lockForUpdate()->firstOrFail();

            if (! in_array($locked->status, [SubscriptionStatus::Pending, SubscriptionStatus::Active], true)) {
                throw ValidationException::withMessages([
                    'status' => ['Cet abonnement ne peut plus être annulé.'],
                ]);
            }

            $locked->update([
                'status' => SubscriptionStatus::Cancelled,
                'cancelled_at' => now(),
            ]);

            $this->ensureFreePlan($actor);

            return $locked->fresh()->load('subscriptionPlan');
        });
    }

    public function currentFor(User $artisan): ?Subscription
    {
        $this->expireOverdue();

        return Subscription::query()
            ->where('artisan_id', $artisan->id)
            ->whereIn('status', [SubscriptionStatus::Active, SubscriptionStatus::Pending])
            ->with('subscriptionPlan')
            ->orderByRaw("FIELD(status, 'active', 'pending')")
            ->orderByDesc('id')
            ->first();
    }

    public function historyFor(User $artisan, int $perPage = 15): LengthAwarePaginator
    {
        $this->expireOverdue();

        return Subscription::query()
            ->where('artisan_id', $artisan->id)
            ->with('subscriptionPlan')
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function listForAdmin(?string $status, int $perPage = 20): LengthAwarePaginator
    {
        $this->expireOverdue();

        $query = Subscription::query()
            ->with(['subscriptionPlan', 'artisan'])
            ->orderByDesc('created_at');

        if ($status) {
            $query->where('status', $status);
        }

        return $query->paginate($perPage)->withQueryString();
    }

    public function ensureFreePlan(User $artisan): Subscription
    {
        $active = Subscription::query()
            ->where('artisan_id', $artisan->id)
            ->where('status', SubscriptionStatus::Active)
            ->with('subscriptionPlan')
            ->first();

        if ($active) {
            return $active;
        }

        $plan = PlanCatalog::freePlan();

        if (! $plan) {
            throw ValidationException::withMessages([
                'subscription_plan_id' => ['La formule Gratuite n’est pas disponible.'],
            ]);
        }

        return DB::transaction(function () use ($artisan, $plan): Subscription {
            Subscription::query()->where('artisan_id', $artisan->id)->lockForUpdate()->get();

            $active = Subscription::query()
                ->where('artisan_id', $artisan->id)
                ->where('status', SubscriptionStatus::Active)
                ->first();

            if ($active) {
                return $active->load('subscriptionPlan');
            }

            return Subscription::query()->create([
                'artisan_id' => $artisan->id,
                'subscription_plan_id' => $plan->id,
                'status' => SubscriptionStatus::Active,
                'starts_at' => now(),
                'ends_at' => null,
            ])->load('subscriptionPlan');
        });
    }

    public function entitlementsFor(User $artisan): PlanEntitlements
    {
        $current = $this->currentFor($artisan);

        if ($current?->status === SubscriptionStatus::Active) {
            $current->loadMissing('subscriptionPlan');

            return PlanEntitlements::fromPlan($current->subscriptionPlan);
        }

        return PlanEntitlements::free();
    }

    public function usageCount(User $artisan, string $resource): int
    {
        $profileId = $artisan->artisanProfile?->id;

        return match ($resource) {
            'services' => $profileId
                ? ArtisanService::query()->where('artisan_profile_id', $profileId)->count()
                : 0,
            'locations' => $profileId
                ? Location::query()->where('artisan_profile_id', $profileId)->count()
                : 0,
            'achievements' => $profileId
                ? Achievement::query()->where('artisan_profile_id', $profileId)->count()
                : 0,
            'requests' => ServiceRequest::query()
                ->where('artisan_id', $artisan->id)
                ->where('created_at', '>=', now()->startOfMonth())
                ->count(),
            default => 0,
        };
    }

    /**
     * @return array<string, array{used: int, max: int|null}>
     */
    public function usageFor(User $artisan): array
    {
        $entitlements = $this->entitlementsFor($artisan);

        return [
            'services' => [
                'used' => $this->usageCount($artisan, 'services'),
                'max' => $entitlements->maxServices,
            ],
            'locations' => [
                'used' => $this->usageCount($artisan, 'locations'),
                'max' => $entitlements->maxLocations,
            ],
            'achievements' => [
                'used' => $this->usageCount($artisan, 'achievements'),
                'max' => $entitlements->maxAchievements,
            ],
            'requests_month' => [
                'used' => $this->usageCount($artisan, 'requests'),
                'max' => $entitlements->maxRequestsPerMonth,
            ],
        ];
    }

    /**
     * @return list<int>
     */
    public function priorityPlanIds(): array
    {
        return SubscriptionPlan::query()
            ->where('is_active', true)
            ->get()
            ->filter(fn (SubscriptionPlan $plan): bool => $plan->entitlements()->priorityListing)
            ->pluck('id')
            ->all();
    }
}
