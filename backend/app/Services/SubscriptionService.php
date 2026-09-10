<?php

namespace App\Services;

use App\Enums\SubscriptionStatus;
use App\Models\Subscription;
use App\Models\SubscriptionPlan;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\ConflictHttpException;

class SubscriptionService
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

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
                $this->notifications->notify(
                    $subscription->artisan,
                    NotificationService::SUBSCRIPTION_EXPIRED,
                    'Abonnement expiré',
                    'Votre abonnement plateforme est arrivé à échéance.',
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

        return DB::transaction(function () use ($artisan, $plan): Subscription {
            Subscription::query()->where('artisan_id', $artisan->id)->lockForUpdate()->get();

            $hasPending = Subscription::query()
                ->where('artisan_id', $artisan->id)
                ->where('status', SubscriptionStatus::Pending)
                ->exists();

            if ($hasPending) {
                throw new ConflictHttpException('Une demande d’abonnement est déjà en attente.');
            }

            return Subscription::query()->create([
                'artisan_id' => $artisan->id,
                'subscription_plan_id' => $plan->id,
                'status' => SubscriptionStatus::Pending,
            ])->load('subscriptionPlan');
        });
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

            $plan = $locked->subscriptionPlan;
            $startsAt = now();

            $locked->update([
                'status' => SubscriptionStatus::Active,
                'starts_at' => $startsAt,
                'ends_at' => $startsAt->copy()->addDays($plan->duration_days),
            ]);

            return $locked->fresh()->load(['subscriptionPlan', 'artisan']);
        });
    }

    public function cancel(User $actor, Subscription $subscription): Subscription
    {
        abort_unless($subscription->artisan_id === $actor->id, 404);

        return DB::transaction(function () use ($subscription): Subscription {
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
}
