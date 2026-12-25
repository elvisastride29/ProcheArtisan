<?php

namespace App\Models;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\SubscriptionStatus;
use App\Enums\UserRole;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ArtisanProfile extends Model
{
    protected $fillable = [
        'user_id',
        'category_id',
        'display_name',
        'photo_path',
        'cip_photo_path',
        'description',
        'years_of_experience',
        'specialties',
        'contact_phone',
        'verification_status',
        'rejection_reason',
        'verified_at',
        'rating_average',
        'reviews_count',
    ];

    protected function casts(): array
    {
        return [
            'verification_status' => ArtisanVerificationStatus::class,
            'specialties' => 'array',
            'verified_at' => 'datetime',
            'rating_average' => 'decimal:2',
            'reviews_count' => 'integer',
            'years_of_experience' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function artisanServices(): HasMany
    {
        return $this->hasMany(ArtisanService::class);
    }

    public function services(): BelongsToMany
    {
        return $this->belongsToMany(Service::class, 'artisan_services')
            ->withPivot('id', 'is_active')
            ->withTimestamps();
    }

    public function locations(): HasMany
    {
        return $this->hasMany(Location::class);
    }

    public function achievements(): HasMany
    {
        return $this->hasMany(Achievement::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class, 'artisan_id', 'user_id');
    }

    public function scopePubliclyVisible(Builder $query, bool $requireSubscription = false): void
    {
        $query
            ->where('verification_status', ArtisanVerificationStatus::Verified)
            ->whereHas('user', function (Builder $userQuery): void {
                $userQuery
                    ->where('role', UserRole::Artisan)
                    ->where('account_status', AccountStatus::Active);
            })
            ->whereHas('category', fn (Builder $categoryQuery) => $categoryQuery->where('is_active', true));

        if ($requireSubscription) {
            $now = now();

            $query->whereHas('user.subscriptions', function (Builder $subscriptionQuery) use ($now): void {
                $subscriptionQuery
                    ->where('status', SubscriptionStatus::Active)
                    ->where('starts_at', '<=', $now)
                    ->where(function (Builder $dates) use ($now): void {
                        $dates->whereNull('ends_at')->orWhere('ends_at', '>', $now);
                    });
            });
        }
    }
}
