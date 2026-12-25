<?php

namespace App\Services;

use App\Enums\AchievementPublicationStatus;
use App\Enums\ReviewModerationStatus;
use App\Enums\SubscriptionStatus;
use App\Models\ArtisanProfile;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ArtisanSearchService
{
    public function __construct(
        private readonly SettingsService $settings,
        private readonly SubscriptionService $subscriptions,
    ) {}

    public function search(array $filters): LengthAwarePaginator
    {
        $this->subscriptions->expireOverdue();
        $query = ArtisanProfile::query()
            ->publiclyVisible($this->settings->requireSubscriptionForVisibility())
            ->with([
                'user.subscriptions' => fn ($subscriptions) => $subscriptions
                    ->where('status', SubscriptionStatus::Active)
                    ->with('subscriptionPlan'),
                'category',
                'locations' => fn ($locations) => $locations->where('is_primary', true),
                'artisanServices' => fn ($offers) => $offers
                    ->where('is_active', true)
                    ->whereHas('service', fn ($service) => $service->where('is_active', true))
                    ->with('service'),
            ]);

        if (! empty($filters['category_id'])) {
            $query->where('category_id', $filters['category_id']);
        }

        if (! empty($filters['service_id'])) {
            $query->whereHas('artisanServices', function ($offers) use ($filters): void {
                $offers
                    ->where('service_id', $filters['service_id'])
                    ->where('is_active', true)
                    ->whereHas('service', fn ($service) => $service->where('is_active', true));
            });
        }

        if (! empty($filters['q'])) {
            $term = $filters['q'];
            $query->where(function ($builder) use ($term): void {
                $builder
                    ->where('display_name', 'like', '%'.$term.'%')
                    ->orWhereHas('category', fn ($category) => $category->where('name', 'like', '%'.$term.'%'))
                    ->orWhereHas('artisanServices.service', fn ($service) => $service->where('name', 'like', '%'.$term.'%'));
            });
        }

        if (! empty($filters['city'])) {
            $city = $filters['city'];
            $query->whereHas('locations', function ($locations) use ($city): void {
                $locations->where(function ($place) use ($city): void {
                    $place
                        ->where('city', 'like', '%'.$city.'%')
                        ->orWhere('district', 'like', '%'.$city.'%');
                });
            });
        }

        if (! empty($filters['district'])) {
            $district = $filters['district'];
            $query->whereHas('locations', fn ($locations) => $locations->where('district', $district));
        }

        if (isset($filters['min_rating']) && $filters['min_rating'] !== null && $filters['min_rating'] !== '') {
            $query->where('rating_average', '>=', $filters['min_rating']);
        }

        if (! empty($filters['online'])) {
            $query->whereHas('user', function ($user) {
                $user
                    ->whereNotNull('last_seen_at')
                    ->where('last_seen_at', '>=', now()->subMinutes(2));
            });
        }

        $priorityIds = $this->subscriptions->priorityPlanIds();

        if ($priorityIds !== []) {
            $placeholders = implode(',', array_fill(0, count($priorityIds), '?'));
            $query->orderByRaw(
                "exists (
                    select 1 from subscriptions
                    where subscriptions.artisan_id = artisan_profiles.user_id
                      and subscriptions.status = ?
                      and subscriptions.subscription_plan_id in ({$placeholders})
                      and (subscriptions.ends_at is null or subscriptions.ends_at > ?)
                ) desc",
                [SubscriptionStatus::Active->value, ...$priorityIds, now()],
            );
        }

        $sort = $filters['sort'] ?? 'featured';

        if ($sort === 'featured') {
            $query->orderByRaw(
                'exists (
                    select 1 from users
                    where users.id = artisan_profiles.user_id
                      and users.last_seen_at is not null
                      and users.last_seen_at >= ?
                ) desc',
                [now()->subMinutes(2)],
            );
        }

        if ($sort === 'reviews') {
            $query->orderByDesc('reviews_count')->orderByDesc('rating_average');
        } else {
            $query->orderByDesc('rating_average')->orderByDesc('reviews_count');
        }

        return $query
            ->orderBy('display_name')
            ->paginate((int) ($filters['per_page'] ?? 12))
            ->withQueryString();
    }

    public function findPublic(ArtisanProfile $profile): ?ArtisanProfile
    {
        $this->subscriptions->expireOverdue();
        $visible = ArtisanProfile::query()
            ->publiclyVisible($this->settings->requireSubscriptionForVisibility())
            ->whereKey($profile->id)
            ->with([
                'user.subscriptions' => fn ($subscriptions) => $subscriptions
                    ->where('status', SubscriptionStatus::Active)
                    ->with('subscriptionPlan'),
                'category',
                'locations',
                'artisanServices' => fn ($offers) => $offers
                    ->where('is_active', true)
                    ->whereHas('service', fn ($service) => $service->where('is_active', true))
                    ->with('service'),
                'achievements' => fn ($achievements) => $achievements
                    ->where('publication_status', AchievementPublicationStatus::Published)
                    ->with('service')
                    ->orderByDesc('completed_on')
                    ->orderByDesc('id'),
                'reviews' => fn ($reviews) => $reviews
                    ->where('moderation_status', ReviewModerationStatus::Published)
                    ->with('client')
                    ->orderByDesc('created_at'),
            ])
            ->first();

        return $visible;
    }

    public function isVisible(ArtisanProfile $profile): bool
    {
        $this->subscriptions->expireOverdue();

        return ArtisanProfile::query()
            ->publiclyVisible($this->settings->requireSubscriptionForVisibility())
            ->whereKey($profile->id)
            ->exists();
    }
}
