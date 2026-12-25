<?php

namespace App\Models;

use App\Support\PlanCatalog;
use App\Support\PlanEntitlements;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SubscriptionPlan extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'price_amount',
        'currency',
        'duration_days',
        'features',
        'is_active',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'price_amount' => 'decimal:2',
            'duration_days' => 'integer',
            'features' => 'array',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class);
    }

    public function isFree(): bool
    {
        return $this->slug === PlanCatalog::FREE || (float) $this->price_amount <= 0;
    }

    public function entitlements(): PlanEntitlements
    {
        return PlanEntitlements::fromPlan($this);
    }
}
