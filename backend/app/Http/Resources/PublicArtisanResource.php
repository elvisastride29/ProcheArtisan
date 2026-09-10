<?php

namespace App\Http\Resources;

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

        return [
            'id' => $this->id,
            'display_name' => $this->display_name,
            'photo_url' => $this->photo_path
                ? Storage::disk('public')->url($this->photo_path)
                : null,
            'description' => $this->description,
            'years_of_experience' => $this->years_of_experience,
            'specialties' => $this->specialties,
            'contact_phone' => $this->contact_phone,
            'can_contact' => filled($this->contact_phone),
            'is_verified' => true,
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
