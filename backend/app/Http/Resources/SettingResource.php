<?php

namespace App\Http\Resources;

use App\Services\SettingsService;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SettingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'key' => $this->key,
            'value' => app(SettingsService::class)->cast($this->resource),
            'raw_value' => $this->value,
            'type' => $this->type,
            'group' => $this->group,
            'description' => $this->description,
            'updated_at' => $this->updated_at,
            'updated_by' => $this->whenLoaded('updatedBy', fn () => $this->updatedBy ? [
                'id' => $this->updatedBy->id,
                'first_name' => $this->updatedBy->first_name,
                'last_name' => $this->updatedBy->last_name,
            ] : null),
        ];
    }
}
