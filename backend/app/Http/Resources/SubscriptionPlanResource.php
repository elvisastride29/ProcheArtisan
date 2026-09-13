<?php

namespace App\Http\Resources;

use App\Support\PlanEntitlements;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SubscriptionPlanResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $entitlements = PlanEntitlements::fromPlan($this->resource);

        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'price_amount' => $this->price_amount,
            'compare_at_amount' => $entitlements->compareAtAmount,
            'currency' => $this->currency,
            'display_currency' => $this->currency === 'XOF' ? 'FCFA' : $this->currency,
            'duration_days' => $this->duration_days,
            'features' => $entitlements->highlights,
            'limits' => $entitlements->toLimitsArray(),
            'is_free' => $this->isFree(),
            'is_active' => $this->is_active,
            'sort_order' => $this->sort_order,
        ];
    }
}
