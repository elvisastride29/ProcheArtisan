<?php

namespace App\Models;

use App\Enums\ServiceRequestStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class ServiceRequest extends Model
{
    protected $fillable = [
        'client_id',
        'artisan_id',
        'service_id',
        'title',
        'description',
        'city',
        'district',
        'preferred_date',
        'preferred_time',
        'photo_paths',
        'client_name_snapshot',
        'client_phone_snapshot',
        'client_email_snapshot',
        'status',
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
            'photo_paths' => 'array',
            'preferred_date' => 'date',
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
}
