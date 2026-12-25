<?php

namespace App\Http\Resources;

use App\Enums\ArtisanVerificationStatus;
use App\Support\PlanCatalog;
use App\Support\PlanEntitlements;
use App\Support\Presence;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class PublicArtisanResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $primaryLocation = $this->whenLoaded('locations', function () {
            return $this->locations->firstWhere('is_primary', true) ?? $this->locations->first();
        });

        $plan = $this->relationLoaded('user')
            ? $this->user?->subscriptions?->first()?->subscriptionPlan
            : null;
        $entitlements = PlanEntitlements::fromPlan($plan);

        return [
            'id' => $this->id,
            'display_name' => $this->display_name,
            'photo_url' => $this->photo_path
                ? Storage::disk('public')->url($this->photo_path)
                : null,
            'description' => $this->description,
            'years_of_experience' => $this->years_of_experience,
            'specialties' => $this->specialties,
            'contact_phone' => null,
            'can_contact' => false,
            'is_verified' => $this->verification_status === ArtisanVerificationStatus::Verified,
            'is_premium' => $plan?->slug === PlanCatalog::PREMIUM || $entitlements->priorityListing,
            'certified_reviews' => $entitlements->certifiedReviews,
            'plan_name' => $plan?->name,
            ...($this->relationLoaded('user')
                ? Presence::payload($this->user?->last_seen_at)
                : Presence::payload(null)),
            'rating_average' => $this->rating_average,
            'reviews_count' => $this->reviews_count,
            'category' => CategoryResource::make($this->whenLoaded('category')),
            'primary_location' => $this->when(
                $this->relationLoaded('locations'),
                fn () => $primaryLocation ? LocationResource::make($primaryLocation) : null
            ),
            'services' => ArtisanServiceResource::collection($this->whenLoaded('artisanServices')),
            'locations' => LocationResource::collection($this->whenLoaded('locations')),
            'achievements' => AchievementResource::collection($this->whenLoaded('achievements')),
            'reviews' => PublicReviewResource::collection($this->whenLoaded('reviews')),
        ];
    }
}
