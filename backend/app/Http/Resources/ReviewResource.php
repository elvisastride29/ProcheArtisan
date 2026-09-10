<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReviewResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'rating' => $this->rating,
            'comment' => $this->comment,
            'moderation_status' => $this->moderation_status,
            'created_at' => $this->created_at,
            'author_name' => $this->whenLoaded('client', fn () => $this->client?->first_name),
            'service_request' => $this->whenLoaded('serviceRequest', fn () => $this->serviceRequest ? [
                'id' => $this->serviceRequest->id,
                'title' => $this->serviceRequest->title,
                'artisan_profile' => $this->when(
                    $this->serviceRequest->relationLoaded('artisanProfile') && $this->serviceRequest->artisanProfile,
                    fn () => [
                        'id' => $this->serviceRequest->artisanProfile->id,
                        'display_name' => $this->serviceRequest->artisanProfile->display_name,
                    ]
                ),
            ] : null),
        ];
    }
}
