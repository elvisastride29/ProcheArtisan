<?php

namespace App\Models;

use App\Enums\RequestEventType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RequestEvent extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'service_request_id',
        'actor_user_id',
        'event_type',
        'comment',
        'created_at',
    ];

    protected function casts(): array
    {
        return [
            'event_type' => RequestEventType::class,
            'created_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        static::updating(function (): false {
            return false;
        });

        static::deleting(function (): false {
            return false;
        });
    }

    public function serviceRequest(): BelongsTo
    {
        return $this->belongsTo(ServiceRequest::class);
    }

    public function actor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actor_user_id');
    }
}
