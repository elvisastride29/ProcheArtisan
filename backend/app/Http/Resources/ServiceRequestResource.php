<?php

namespace App\Http\Resources;

use App\Enums\ServiceRequestStatus;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ServiceRequestResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $preferredTime = $this->preferred_time;
        if (is_string($preferredTime) && strlen($preferredTime) >= 5) {
            $preferredTime = substr($preferredTime, 0, 5);
        }

        return [
            'id' => $this->id,
            'status' => $this->status,
            'title' => $this->title,
            'description' => $this->description,
            'city' => $this->city,
            'district' => $this->district,
            'preferred_date' => $this->preferred_date?->toDateString(),
            'preferred_time' => $preferredTime,
            'photo_urls' => collect($this->photo_paths ?? [])
                ->map(fn (string $path) => Storage::disk('public')->url($path))
                ->values(),
            'client_name_snapshot' => $this->client_name_snapshot,
            'client_phone_snapshot' => $this->client_phone_snapshot,
            'client_email_snapshot' => $this->client_email_snapshot,
            'rejection_reason' => $this->rejection_reason,
            'cancellation_reason' => $this->cancellation_reason,
            'accepted_at' => $this->accepted_at,
            'rejected_at' => $this->rejected_at,
            'completed_at' => $this->completed_at,
            'cancelled_at' => $this->cancelled_at,
            'created_at' => $this->created_at,
            'can_leave_review' => $this->status === ServiceRequestStatus::Completed
                && $this->relationLoaded('review')
                && $this->review === null,
            'service' => ServiceResource::make($this->whenLoaded('service')),
            'artisan_profile' => $this->whenLoaded('artisanProfile', fn () => $this->artisanProfile ? [
                'id' => $this->artisanProfile->id,
                'display_name' => $this->artisanProfile->display_name,
            ] : null),
            'events' => RequestEventResource::collection($this->whenLoaded('events')),
            'review' => $this->when(
                $this->relationLoaded('review'),
                fn () => $this->review ? ReviewResource::make($this->review) : null
            ),
        ];
    }
}
