<?php

namespace App\Services;

use App\Enums\AchievementPublicationStatus;
use App\Enums\ReviewModerationStatus;
use App\Models\ArtisanProfile;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ArtisanSearchService
{
    public function __construct(
        private readonly SettingsService $settings,
        private readonly SubscriptionService $subscriptions,
    ) {
    }

    public function search(array $filters): LengthAwarePaginator
    {
        $this->subscriptions->expireOverdue();
        $query = ArtisanProfile::query()
            ->publiclyVisible($this->settings->requireSubscriptionForVisibility())
            ->with([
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

        if (! empty($filters['city'])) {
            $city = $filters['city'];
            $query->whereHas('locations', fn ($locations) => $locations->where('city', $city));
        }

        if (! empty($filters['district'])) {
            $district = $filters['district'];
            $query->whereHas('locations', fn ($locations) => $locations->where('district', $district));
        }

        if (isset($filters['min_rating']) && $filters['min_rating'] !== null && $filters['min_rating'] !== '') {
            $query->where('rating_average', '>=', $filters['min_rating']);
        }

        return $query
            ->orderByDesc('rating_average')
            ->orderByDesc('reviews_count')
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
