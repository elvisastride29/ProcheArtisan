<?php

namespace App\Http\Resources;

use App\Enums\RequestEventType;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RequestEventResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $type = $this->event_type instanceof RequestEventType
            ? $this->event_type->value
            : (string) $this->event_type;

        return [
            'id' => $this->id,
            'event_type' => $type,
            'event_label' => match ($type) {
                'created' => 'Créée',
                'accepted' => 'Acceptée',
                'completed' => 'Terminée',
                'rejected' => 'Refusée',
                'cancelled' => 'Annulée',
                'interested' => 'Artisan intéressé',
                'moderation_approved' => 'Validée par l’administrateur',
                'moderation_rejected' => 'Rejetée par l’administrateur',
                default => $type,
            },
            'comment' => $this->comment,
            'created_at' => $this->created_at,
            'actor' => $this->whenLoaded('actor', fn () => $this->actor ? [
                'id' => $this->actor->id,
                'first_name' => $this->actor->first_name,
                'last_name' => $this->actor->last_name,
                'role' => $this->actor->role,
            ] : null),
        ];
    }
}
