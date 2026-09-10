<?php

namespace App\Models;

use App\Enums\AchievementPublicationStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Achievement extends Model
{
    protected $fillable = [
        'artisan_profile_id',
        'service_id',
        'title',
        'description',
        'image_path',
        'completed_on',
        'publication_status',
    ];

    protected function casts(): array
    {
        return [
            'completed_on' => 'date',
            'publication_status' => AchievementPublicationStatus::class,
        ];
    }

    public function artisanProfile(): BelongsTo
    {
        return $this->belongsTo(ArtisanProfile::class);
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }
}
