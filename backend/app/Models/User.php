<?php

namespace App\Models;

use App\Enums\AccountStatus;
use App\Enums\UserRole;
use App\Mail\ResetPasswordMail;
use App\Services\ArtisanProfileService;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Support\Facades\Mail;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;

    protected $fillable = [
        'role',
        'account_status',
        'first_name',
        'last_name',
        'email',
        'google_id',
        'auth_provider',
        'email_verified_at',
        'password',
        'phone',
        'last_seen_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'role' => UserRole::class,
            'account_status' => AccountStatus::class,
            'email_verified_at' => 'datetime',
            'last_seen_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function profileIsComplete(): bool
    {
        return match ($this->role) {
            UserRole::Admin => true,
            UserRole::Client => filled($this->first_name) && filled($this->last_name) && filled($this->phone),
            UserRole::Artisan => $this->artisanProfileIsReady(),
        };
    }

    private function artisanProfileIsReady(): bool
    {
        $profile = $this->relationLoaded('artisanProfile')
            ? $this->artisanProfile
            : $this->artisanProfile()->first();

        if (! $profile) {
            return false;
        }

        return app(ArtisanProfileService::class)->completeness($profile)['is_ready_for_validation'];
    }

    public function artisanProfile(): HasOne
    {
        return $this->hasOne(ArtisanProfile::class);
    }

    public function serviceRequestsAsClient(): HasMany
    {
        return $this->hasMany(ServiceRequest::class, 'client_id');
    }

    public function serviceRequestsAsArtisan(): HasMany
    {
        return $this->hasMany(ServiceRequest::class, 'artisan_id');
    }

    public function reviewsAsClient(): HasMany
    {
        return $this->hasMany(Review::class, 'client_id');
    }

    public function reviewsAsArtisan(): HasMany
    {
        return $this->hasMany(Review::class, 'artisan_id');
    }

    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class, 'artisan_id');
    }

    public function notifications(): HasMany
    {
        return $this->hasMany(Notification::class);
    }

    public function sendPasswordResetNotification(#[\SensitiveParameter] $token): void
    {
        $url = rtrim((string) config('app.frontend_url'), '/').'/reinitialiser-mot-de-passe?'.http_build_query([
            'token' => $token,
            'email' => $this->getEmailForPasswordReset(),
        ]);

        Mail::to($this->email)->send(new ResetPasswordMail($url));
    }
}
