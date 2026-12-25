<?php

namespace App\Models;

use App\Enums\RequestModerationStatus;
use App\Enums\ServiceRequestStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class ServiceRequest extends Model
{
    protected $attributes = [
        'visibility' => 'direct',
        'moderation_status' => 'approved',
    ];

    protected $fillable = [
        'client_id',
        'artisan_id',
        'service_id',
        'visibility',
        'title',
        'description',
        'city',
        'district',
        'preferred_date',
        'preferred_time',
        'photo_paths',
        'voice_path',
        'voice_original_name',
        'voice_mime',
        'voice_size',
        'client_name_snapshot',
        'client_phone_snapshot',
        'client_email_snapshot',
        'status',
        'moderation_status',
        'moderation_rejection_reason',
        'moderated_at',
        'moderated_by',
        'premium_exclusive_until',
        'general_notified_at',
        'cancellation_reason',
        'rejection_reason',
        'accepted_at',
        'rejected_at',
        'completed_at',
        'cancelled_at',
    ];

    protected function casts(): array
    {
        return [
            'status' => ServiceRequestStatus::class,
            'moderation_status' => RequestModerationStatus::class,
            'photo_paths' => 'array',
            'voice_size' => 'integer',
            'preferred_date' => 'date',
            'moderated_at' => 'datetime',
            'premium_exclusive_until' => 'datetime',
            'general_notified_at' => 'datetime',
            'accepted_at' => 'datetime',
            'rejected_at' => 'datetime',
            'completed_at' => 'datetime',
            'cancelled_at' => 'datetime',
        ];
    }

    public function client(): BelongsTo
    {
        return $this->belongsTo(User::class, 'client_id');
    }

    public function artisan(): BelongsTo
    {
        return $this->belongsTo(User::class, 'artisan_id');
    }

    public function moderator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'moderated_by');
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    public function events(): HasMany
    {
        return $this->hasMany(RequestEvent::class);
    }

    public function artisanProfile(): HasOne
    {
        return $this->hasOne(ArtisanProfile::class, 'user_id', 'artisan_id');
    }

    public function review(): HasOne
    {
        return $this->hasOne(Review::class);
    }

    public function messages(): HasMany
    {
        return $this->hasMany(RequestMessage::class);
    }

    public function interests(): HasMany
    {
        return $this->hasMany(RequestInterest::class);
    }

    public function isOpen(): bool
    {
        return $this->visibility === 'open' && $this->artisan_id === null;
    }

    public function isModerationApproved(): bool
    {
        return $this->moderation_status === RequestModerationStatus::Approved;
    }

    public function isPremiumExclusive(): bool
    {
        return $this->isOpen()
            && $this->isModerationApproved()
            && $this->status === ServiceRequestStatus::Pending
            && $this->premium_exclusive_until !== null
            && $this->premium_exclusive_until->isFuture();
    }

    public function hasVoice(): bool
    {
        return filled($this->voice_path);
    }
}
