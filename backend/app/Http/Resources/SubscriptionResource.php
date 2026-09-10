<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SubscriptionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'status' => $this->status,
            'starts_at' => $this->starts_at,
            'ends_at' => $this->ends_at,
            'cancelled_at' => $this->cancelled_at,
            'created_at' => $this->created_at,
            'plan' => SubscriptionPlanResource::make($this->whenLoaded('subscriptionPlan')),
            'artisan' => $this->whenLoaded('artisan', fn () => $this->artisan ? [
                'id' => $this->artisan->id,
                'first_name' => $this->artisan->first_name,
                'last_name' => $this->artisan->last_name,
                'email' => $this->artisan->email,
            ] : null),
        ];
    }
}
