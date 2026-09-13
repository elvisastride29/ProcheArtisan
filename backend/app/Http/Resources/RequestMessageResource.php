<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RequestMessageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $user = $request->user();
        $isMine = $user !== null && (int) $this->sender_id === (int) $user->id;

        return [
            'id' => $this->id,
            'service_request_id' => $this->service_request_id,
            'sender_id' => $this->sender_id,
            'body' => $this->body,
            'type' => $this->attachment_kind ?: 'text',
            'attachment' => $this->attachment_path ? [
                'name' => $this->attachment_original_name,
                'mime' => $this->attachment_mime,
                'size' => $this->attachment_size,
                'kind' => $this->attachment_kind,
            ] : null,
            'created_at' => $this->created_at,
            'read_at' => $this->read_at,
            'is_mine' => $isMine,
            'is_read' => $isMine ? $this->read_at !== null : true,
            'sender' => $this->whenLoaded('sender', fn () => $this->sender ? [
                'id' => $this->sender->id,
                'first_name' => $this->sender->first_name,
                'last_name' => $this->sender->last_name,
                'role' => $this->sender->role,
            ] : null),
        ];
    }
}
