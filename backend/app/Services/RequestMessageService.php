<?php

namespace App\Services;

use App\Enums\UserRole;
use App\Models\RequestMessage;
use App\Models\ServiceRequest;
use App\Models\User;
use App\Support\RequestMedia;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;

class RequestMessageService
{
    public function __construct(private readonly NotificationService $notifications) {}

    public function assertParticipant(User $user, ServiceRequest $request): void
    {
        $isClient = $user->role === UserRole::Client && $request->client_id === $user->id;
        $isArtisan = $user->role === UserRole::Artisan && $request->artisan_id === $user->id;

        abort_unless($isClient || $isArtisan, 404);
    }

    public function listFor(User $user, ServiceRequest $request): Collection
    {
        $this->assertParticipant($user, $request);

        RequestMessage::query()
            ->where('service_request_id', $request->id)
            ->where('sender_id', '!=', $user->id)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        return RequestMessage::query()
            ->where('service_request_id', $request->id)
            ->with('sender')
            ->orderBy('created_at')
            ->orderBy('id')
            ->limit(500)
            ->get();
    }

    public function unreadCount(User $user, ServiceRequest $request): int
    {
        $this->assertParticipant($user, $request);

        return RequestMessage::query()
            ->where('service_request_id', $request->id)
            ->where('sender_id', '!=', $user->id)
            ->whereNull('read_at')
            ->count();
    }

    public function send(User $user, ServiceRequest $request, ?string $body, ?UploadedFile $attachment): RequestMessage
    {
        $this->assertParticipant($user, $request);

        $text = $body !== null ? trim($body) : '';
        $text = $text === '' ? null : mb_substr($text, 0, 4000);

        if ($text === null && $attachment === null) {
            throw ValidationException::withMessages([
                'body' => ['Écrivez un message ou joignez un fichier.'],
            ]);
        }

        $message = DB::transaction(function () use ($user, $request, $text, $attachment): RequestMessage {
            $payload = [
                'service_request_id' => $request->id,
                'sender_id' => $user->id,
                'body' => $text,
            ];

            if ($attachment) {
                $directory = 'request-messages/'.$request->id;
                Storage::disk(RequestMedia::DISK)->makeDirectory($directory);
                $payload['attachment_path'] = $attachment->store($directory, RequestMedia::DISK);
                $payload['attachment_original_name'] = RequestMedia::safeOriginalName($attachment);
                $payload['attachment_mime'] = $attachment->getMimeType();
                $payload['attachment_size'] = $attachment->getSize();
                $payload['attachment_kind'] = RequestMedia::kindFor($attachment);
            }

            return RequestMessage::query()->create($payload);
        });

        $other = $request->client_id === $user->id ? $request->artisan : $request->client;
        if ($other) {
            $this->notifications->notify(
                $other,
                NotificationService::MESSAGE_RECEIVED,
                'Nouveau message',
                $user->first_name.' vous a écrit au sujet de « '.$request->title.' ».',
                ['service_request_id' => $request->id, 'message_id' => $message->id],
            );
        }

        return $message->load('sender');
    }

    public function streamAttachment(User $user, ServiceRequest $request, RequestMessage $message): BinaryFileResponse|StreamedResponse
    {
        $this->assertParticipant($user, $request);
        abort_unless($message->service_request_id === $request->id, 404);
        abort_unless($message->hasAttachment(), 404);

        $disk = Storage::disk(RequestMedia::DISK);
        abort_unless($disk->exists($message->attachment_path), 404);

        $inline = in_array($message->attachment_kind, ['audio', 'image'], true);
        $name = $message->attachment_original_name ?: 'piece-jointe';
        $headers = [
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
            'Content-Type' => $message->attachment_mime ?: 'application/octet-stream',
        ];

        if ($inline) {
            return $disk->response($message->attachment_path, $name, $headers);
        }

        return $disk->download($message->attachment_path, $name, $headers);
    }
}
