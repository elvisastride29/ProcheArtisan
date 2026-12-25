<?php

namespace App\Http\Resources;

use App\Enums\RequestModerationStatus;
use App\Enums\ServiceRequestStatus;
use App\Enums\UserRole;
use App\Services\RequestDistributionService;
use App\Support\Presence;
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

        $viewer = $request->user();
        $isOpen = $this->visibility === 'open' && $this->artisan_id === null;
        $distribution = app(RequestDistributionService::class);
        $canExpressInterest = $viewer
            && $viewer->role === UserRole::Artisan
            && $isOpen
            && $this->status === ServiceRequestStatus::Pending
            && $distribution->artisanCanAccessOpenRequest($viewer, $this->resource);
        $revealClientContact = $this->shouldRevealClientContact($viewer);
        $revealArtisanContact = $this->shouldRevealArtisanContact($viewer);

        return [
            'id' => $this->id,
            'status' => $this->status,
            'moderation_status' => $this->moderation_status instanceof RequestModerationStatus
                ? $this->moderation_status->value
                : ($this->moderation_status ?: 'approved'),
            'moderation_rejection_reason' => $this->moderation_rejection_reason,
            'moderated_at' => $this->moderated_at,
            'premium_exclusive_until' => $this->premium_exclusive_until,
            'is_premium_exclusive' => $this->isPremiumExclusive(),
            'premium_priority' => $viewer
                && $viewer->role === UserRole::Artisan
                && $this->isPremiumExclusive()
                && $distribution->artisanHasPriorityListing($viewer),
            'visibility' => $this->visibility ?: 'direct',
            'is_open' => $isOpen,
            'can_express_interest' => $canExpressInterest,
            'title' => $this->title,
            'description' => $this->description,
            'city' => $this->city,
            'district' => $this->district,
            'preferred_date' => $this->preferred_date?->toDateString(),
            'preferred_time' => $preferredTime,
            'photo_urls' => collect($this->photo_paths ?? [])
                ->map(fn (string $path) => Storage::disk('public')->url($path))
                ->values(),
            'has_voice' => filled($this->voice_path),
            'unread_messages_count' => (int) ($this->unread_messages_count ?? 0),
            'client_name_snapshot' => $this->client_name_snapshot,
            'client_phone_snapshot' => $revealClientContact ? $this->client_phone_snapshot : null,
            'client_email_snapshot' => $revealClientContact ? $this->client_email_snapshot : null,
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
                'photo_url' => $this->artisanProfile->photo_path
                    ? Storage::disk('public')->url($this->artisanProfile->photo_path)
                    : null,
                'contact_phone' => $revealArtisanContact ? $this->artisanProfile->contact_phone : null,
                'verification_status' => $this->artisanProfile->verification_status,
                ...Presence::payload($this->artisanProfile->relationLoaded('user')
                    ? $this->artisanProfile->user?->last_seen_at
                    : null),
            ] : null),
            'events' => RequestEventResource::collection($this->whenLoaded('events')),
            'review' => $this->when(
                $this->relationLoaded('review'),
                fn () => $this->review ? ReviewResource::make($this->review) : null
            ),
        ];
    }

    private function shouldRevealClientContact(?\App\Models\User $viewer): bool
    {
        if (! $viewer) {
            return false;
        }

        if ($viewer->role === UserRole::Admin || $viewer->id === $this->client_id) {
            return true;
        }

        if ($viewer->role !== UserRole::Artisan || $this->artisan_id !== $viewer->id) {
            return false;
        }

        return in_array($this->status, [
            ServiceRequestStatus::Accepted,
            ServiceRequestStatus::Completed,
        ], true);
    }

    private function shouldRevealArtisanContact(?\App\Models\User $viewer): bool
    {
        if (! $viewer) {
            return false;
        }

        if ($viewer->role === UserRole::Admin || $viewer->id === $this->artisan_id) {
            return true;
        }

        if ($viewer->role !== UserRole::Client || $this->client_id !== $viewer->id) {
            return false;
        }

        return in_array($this->status, [
            ServiceRequestStatus::Accepted,
            ServiceRequestStatus::Completed,
        ], true);
    }
}
