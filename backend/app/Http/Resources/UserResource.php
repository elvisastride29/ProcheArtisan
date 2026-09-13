<?php

namespace App\Http\Resources;

use App\Support\Presence;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'role' => $this->role,
            'account_status' => $this->account_status,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'profile_complete' => $this->profileIsComplete(),
            'auth_provider' => $this->auth_provider,
            'email_verified_at' => $this->email_verified_at,
            ...Presence::payload($this->last_seen_at),
            'created_at' => $this->created_at,
            'requests_count' => $this->whenCounted('serviceRequestsAsClient'),
            'reviews_count' => $this->whenCounted('reviewsAsClient'),
            'artisan_profile' => ArtisanProfileResource::make($this->whenLoaded('artisanProfile')),
        ];
    }
}
