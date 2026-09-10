<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ArtisanProfileResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'display_name' => $this->display_name,
            'verification_status' => $this->verification_status,
            'contact_phone' => $this->contact_phone,
            'rating_average' => $this->rating_average,
            'reviews_count' => $this->reviews_count,
        ];
    }
}
