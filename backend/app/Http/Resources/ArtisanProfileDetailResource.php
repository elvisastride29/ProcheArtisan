<?php

namespace App\Http\Resources;

use App\Support\ArtisanIdentityMedia;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ArtisanProfileDetailResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $hasActiveService = $this->artisanServices->contains(fn ($offer) => $offer->is_active);
        $hasPrimaryLocation = $this->locations->contains(fn ($location) => $location->is_primary);

        return [
            'id' => $this->id,
            'display_name' => $this->display_name,
            'photo_url' => $this->photo_path ? Storage::disk('public')->url($this->photo_path) : null,
            'cip_photo_url' => ArtisanIdentityMedia::temporaryUrl($this->resource, 'artisans.cip'),
            'description' => $this->description,
            'years_of_experience' => $this->years_of_experience,
            'specialties' => $this->specialties,
            'contact_phone' => $this->contact_phone,
            'verification_status' => $this->verification_status,
            'rejection_reason' => $this->rejection_reason,
            'verified_at' => $this->verified_at,
            'rating_average' => $this->rating_average,
            'reviews_count' => $this->reviews_count,
            'category' => CategoryResource::make($this->whenLoaded('category')),
            'services' => ArtisanServiceResource::collection($this->whenLoaded('artisanServices')),
            'locations' => LocationResource::collection($this->whenLoaded('locations')),
            'completeness' => [
                'has_category' => $this->category_id !== null,
                'has_active_service' => $hasActiveService,
                'has_primary_location' => $hasPrimaryLocation,
                'has_full_photo' => filled($this->photo_path),
                'has_cip_photo' => filled($this->cip_photo_path),
                'is_ready_for_validation' => $hasActiveService && $hasPrimaryLocation && filled($this->photo_path) && filled($this->cip_photo_path),
            ],
        ];
    }
}
