<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class PublicServiceRequestResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'city' => $this->city,
            'district' => $this->district,
            'preferred_date' => $this->preferred_date?->toDateString(),
            'created_at' => $this->created_at,
            'visibility' => $this->visibility ?: 'open',
            'is_open' => $this->isOpen(),
            'photo_urls' => collect($this->photo_paths ?? [])
                ->map(fn (string $path) => Storage::disk('public')->url($path))
                ->values(),
            'service' => ServiceResource::make($this->whenLoaded('service')),
        ];
    }
}
