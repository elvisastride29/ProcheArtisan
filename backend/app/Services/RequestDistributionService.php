<?php

namespace App\Services;

use App\Enums\AccountStatus;
use App\Enums\RequestModerationStatus;
use App\Enums\ServiceRequestStatus;
use App\Enums\UserRole;
use App\Mail\OpenRequestAvailableMail;
use App\Models\ArtisanProfile;
use App\Models\ArtisanService;
use App\Models\ServiceRequest;
use App\Models\User;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class RequestDistributionService
{
    public function __construct(
        private readonly SubscriptionService $subscriptions,
        private readonly NotificationService $notifications,
        private readonly SettingsService $settings,
    ) {}

    public function premiumPriorityHours(): int
    {
        return $this->settings->premiumPriorityHours();
    }

    public function artisanHasPriorityListing(User $artisan): bool
    {
        return $this->subscriptions->entitlementsFor($artisan)->priorityListing;
    }

    /**
     * @return list<int>
     */
    public function matchingCategoryIdsForArtisan(ArtisanProfile $profile): array
    {
        $ids = collect();

        if ($profile->category_id) {
            $ids->push((int) $profile->category_id);
        }

        $fromOffers = ArtisanService::query()
            ->where('artisan_profile_id', $profile->id)
            ->where('is_active', true)
            ->whereHas('service', fn ($service) => $service->where('is_active', true))
            ->with('service:id,category_id')
            ->get()
            ->pluck('service.category_id')
            ->filter()
            ->map(fn ($id) => (int) $id);

        return $ids->merge($fromOffers)->unique()->values()->all();
    }

    public function artisanMatchesRequest(User $artisan, ServiceRequest $request): bool
    {
        $profile = $artisan->artisanProfile;

        if (! $profile) {
            return false;
        }

        $request->loadMissing('service');
        $categoryId = $request->service?->category_id;

        if (! $categoryId) {
            return false;
        }

        return in_array((int) $categoryId, $this->matchingCategoryIdsForArtisan($profile), true);
    }

    public function artisanCanAccessOpenRequest(User $artisan, ServiceRequest $request): bool
    {
        if ($artisan->role !== UserRole::Artisan) {
            return false;
        }

        if ($request->artisan_id === $artisan->id) {
            return true;
        }

        if (! $request->isOpen() || $request->status !== ServiceRequestStatus::Pending) {
            return false;
        }

        if ($request->moderation_status !== RequestModerationStatus::Approved) {
            return false;
        }

        if ($request->client_id === $artisan->id) {
            return false;
        }

        if (! $this->artisanMatchesRequest($artisan, $request)) {
            return false;
        }

        if ($request->isPremiumExclusive() && ! $this->artisanHasPriorityListing($artisan)) {
            return false;
        }

        return true;
    }

    /**
     * @return Collection<int, User>
     */
    public function matchingArtisans(ServiceRequest $request, ?bool $premiumOnly = null): Collection
    {
        $request->loadMissing('service');
        $categoryId = $request->service?->category_id;

        if (! $categoryId) {
            return collect();
        }

        $artisans = User::query()
            ->where('role', UserRole::Artisan)
            ->where('account_status', AccountStatus::Active)
            ->where('id', '!=', $request->client_id)
            ->whereHas('artisanProfile', function ($query) use ($categoryId): void {
                $query->where(function ($inner) use ($categoryId): void {
                    $inner->where('category_id', $categoryId)
                        ->orWhereHas('artisanServices', function ($offers) use ($categoryId): void {
                            $offers->where('is_active', true)
                                ->whereHas('service', fn ($service) => $service
                                    ->where('is_active', true)
                                    ->where('category_id', $categoryId));
                        });
                });
            })
            ->with(['artisanProfile', 'subscriptions.subscriptionPlan'])
            ->get();

        return $artisans
            ->filter(function (User $artisan) use ($premiumOnly): bool {
                if ($premiumOnly === null) {
                    return true;
                }

                $isPremium = $this->artisanHasPriorityListing($artisan);

                return $premiumOnly ? $isPremium : ! $isPremium;
            })
            ->values();
    }

    public function notifyMatchingArtisans(ServiceRequest $request, bool $premiumOnly): int
    {
        $request->loadMissing('service.category');
        $categoryName = $request->service?->category?->name ?: $request->service?->name ?: 'un artisan';
        $city = $request->city ?: 'votre zone';
        $body = 'Un client recherche un '.mb_strtolower($categoryName).' à '.$city.'.';
        $type = $premiumOnly
            ? NotificationService::REQUEST_AVAILABLE_PREMIUM
            : NotificationService::REQUEST_AVAILABLE;

        $sent = 0;

        foreach ($this->matchingArtisans($request, $premiumOnly) as $artisan) {
            $this->notifications->notify(
                $artisan,
                $type,
                'Nouvelle demande disponible',
                $body,
                ['service_request_id' => $request->id],
            );

            $this->sendAvailabilityMail($artisan, $request, $premiumOnly);
            $sent++;
        }

        return $sent;
    }

    public function notifyAfterApproval(ServiceRequest $request): int
    {
        if ($request->isPremiumExclusive()) {
            return $this->notifyMatchingArtisans($request, true);
        }

        $sent = $this->notifyMatchingArtisans($request, null);
        $request->update(['general_notified_at' => now()]);

        return $sent;
    }

    public function releaseExpiredWindows(): int
    {
        $released = 0;

        $requests = ServiceRequest::query()
            ->where('visibility', 'open')
            ->whereNull('artisan_id')
            ->where('status', ServiceRequestStatus::Pending)
            ->where('moderation_status', RequestModerationStatus::Approved)
            ->whereNull('general_notified_at')
            ->whereNotNull('premium_exclusive_until')
            ->where('premium_exclusive_until', '<=', now())
            ->with(['service.category'])
            ->get();

        foreach ($requests as $request) {
            $this->notifyMatchingArtisans($request, false);
            $request->update(['general_notified_at' => now()]);
            $released++;
        }

        return $released;
    }

    private function sendAvailabilityMail(User $artisan, ServiceRequest $request, bool $priority): void
    {
        if (! filled($artisan->email)) {
            return;
        }

        try {
            Mail::to($artisan->email)->send(new OpenRequestAvailableMail($request, $artisan, $priority));
        } catch (\Throwable $e) {
            report($e);
            Log::warning('Envoi e-mail demande ouverte impossible.', [
                'artisan_id' => $artisan->id,
                'service_request_id' => $request->id,
                'error' => $e->getMessage(),
            ]);
        }
    }
}
