<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class AchievementResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'image_url' => Storage::disk('public')->url($this->image_path),
            'completed_on' => $this->completed_on?->toDateString(),
            'publication_status' => $this->publication_status,
            'service' => ServiceResource::make($this->whenLoaded('service')),
        ];
    }
}
