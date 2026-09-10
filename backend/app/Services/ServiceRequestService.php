<?php

namespace App\Services;

use App\Enums\RequestEventType;
use App\Enums\ServiceRequestStatus;
use App\Enums\UserRole;
use App\Models\ArtisanProfile;
use App\Models\ServiceRequest;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class ServiceRequestService
{
    public function __construct(
        private readonly ArtisanSearchService $search,
        private readonly NotificationService $notifications,
    ) {
    }

    public function create(User $client, array $data, array $photos = []): ServiceRequest
    {
        $profile = ArtisanProfile::query()->find($data['artisan_profile_id']);

        if (! $profile || ! $this->search->isVisible($profile)) {
            throw ValidationException::withMessages([
                'artisan_profile_id' => ['Cet artisan n’est pas disponible.'],
            ]);
        }

        $this->assertServiceOffered($profile, (int) $data['service_id']);

        $photoPaths = $this->storePhotos($photos);

        $request = DB::transaction(function () use ($client, $profile, $data, $photoPaths): ServiceRequest {
            $request = ServiceRequest::query()->create([
                'client_id' => $client->id,
                'artisan_id' => $profile->user_id,
                'service_id' => $data['service_id'],
                'title' => $data['title'],
                'description' => $data['description'],
                'city' => $data['city'],
                'district' => $data['district'] ?? null,
                'preferred_date' => $data['preferred_date'] ?? null,
                'preferred_time' => $data['preferred_time'] ?? null,
                'photo_paths' => $photoPaths ?: null,
                'client_name_snapshot' => trim($client->first_name.' '.$client->last_name),
                'client_phone_snapshot' => $client->phone,
                'client_email_snapshot' => $client->email,
                'status' => ServiceRequestStatus::Pending,
            ]);

            $this->recordEvent($request, $client, RequestEventType::Created);

            $this->notifications->notify(
                $profile->user,
                NotificationService::REQUEST_CREATED,
                'Nouvelle demande',
                $client->first_name.' vous a envoyé une demande : '.$request->title,
                ['service_request_id' => $request->id],
            );

            return $request;
        });

        return $this->loadDetail($request);
    }

    public function listForClient(User $client, ?string $status, int $perPage = 15): LengthAwarePaginator
    {
        return $this->paginate(
            $client->serviceRequestsAsClient(),
            $status,
            $perPage,
        );
    }

    public function listForArtisan(User $artisan, ?string $status, int $perPage = 15): LengthAwarePaginator
    {
        return $this->paginate(
            $artisan->serviceRequestsAsArtisan(),
            $status,
            $perPage,
        );
    }

    public function listForAdmin(?string $status, int $perPage = 20): LengthAwarePaginator
    {
        return $this->paginate(ServiceRequest::query(), $status, $perPage);
    }

    public function showForClient(User $client, ServiceRequest $request): ServiceRequest
    {
        abort_unless($request->client_id === $client->id, 404);

        return $this->loadDetail($request);
    }

    public function showForArtisan(User $artisan, ServiceRequest $request): ServiceRequest
    {
        abort_unless($request->artisan_id === $artisan->id, 404);

        return $this->loadDetail($request);
    }

    public function showForAdmin(ServiceRequest $request): ServiceRequest
    {
        return $this->loadDetail($request);
    }

    public function accept(User $artisan, ServiceRequest $request): ServiceRequest
    {
        return $this->transition($artisan, $request, function (ServiceRequest $locked) use ($artisan): ServiceRequest {
            $this->assertArtisan($artisan, $locked);
            $this->assertStatus($locked, ServiceRequestStatus::Pending);

            $locked->update([
                'status' => ServiceRequestStatus::Accepted,
                'accepted_at' => now(),
            ]);

            $this->recordEvent($locked, $artisan, RequestEventType::Accepted);

            $this->notifications->notify(
                $locked->client,
                NotificationService::REQUEST_ACCEPTED,
                'Demande acceptée',
                'Votre demande « '.$locked->title.' » a été acceptée.',
                ['service_request_id' => $locked->id],
            );

            return $locked;
        });
    }

    public function reject(User $artisan, ServiceRequest $request, ?string $reason): ServiceRequest
    {
        return $this->transition($artisan, $request, function (ServiceRequest $locked) use ($artisan, $reason): ServiceRequest {
            $this->assertArtisan($artisan, $locked);
            $this->assertStatus($locked, ServiceRequestStatus::Pending);

            $locked->update([
                'status' => ServiceRequestStatus::Rejected,
                'rejection_reason' => $reason,
                'rejected_at' => now(),
            ]);

            $this->recordEvent($locked, $artisan, RequestEventType::Rejected, $reason);

            $this->notifications->notify(
                $locked->client,
                NotificationService::REQUEST_REJECTED,
                'Demande refusée',
                $reason ?: 'Votre demande « '.$locked->title.' » a été refusée.',
                ['service_request_id' => $locked->id],
            );

            return $locked;
        });
    }

    public function complete(User $artisan, ServiceRequest $request): ServiceRequest
    {
        return $this->transition($artisan, $request, function (ServiceRequest $locked) use ($artisan): ServiceRequest {
            $this->assertArtisan($artisan, $locked);
            $this->assertStatus($locked, ServiceRequestStatus::Accepted);

            $locked->update([
                'status' => ServiceRequestStatus::Completed,
                'completed_at' => now(),
            ]);

            $this->recordEvent($locked, $artisan, RequestEventType::Completed);

            $this->notifications->notify(
                $locked->client,
                NotificationService::REQUEST_COMPLETED,
                'Prestation terminée',
                'La demande « '.$locked->title.' » a été marquée comme réalisée.',
                ['service_request_id' => $locked->id],
            );

            $this->notifications->notify(
                $locked->client,
                NotificationService::REVIEW_INVITE,
                'Donnez votre avis',
                'Vous pouvez laisser un avis sur cette prestation.',
                ['service_request_id' => $locked->id],
            );

            return $locked;
        });
    }

    public function cancel(User $actor, ServiceRequest $request, ?string $reason): ServiceRequest
    {
        return $this->transition($actor, $request, function (ServiceRequest $locked) use ($actor, $reason): ServiceRequest {
            $isClient = $locked->client_id === $actor->id;
            $isArtisan = $locked->artisan_id === $actor->id;

            abort_unless($isClient || $isArtisan, 404);

            $status = $locked->status;

            if ($status === ServiceRequestStatus::Pending && ! $isClient) {
                throw ValidationException::withMessages([
                    'status' => ['Seul le client peut annuler une demande en attente.'],
                ]);
            }

            if ($status === ServiceRequestStatus::Accepted && ! $isClient && ! $isArtisan) {
                throw ValidationException::withMessages([
                    'status' => ['Cette demande ne peut pas être annulée.'],
                ]);
            }

            if (! in_array($status, [ServiceRequestStatus::Pending, ServiceRequestStatus::Accepted], true)) {
                throw ValidationException::withMessages([
                    'status' => ['Cette demande ne peut plus être annulée.'],
                ]);
            }

            $locked->update([
                'status' => ServiceRequestStatus::Cancelled,
                'cancellation_reason' => $reason,
                'cancelled_at' => now(),
            ]);

            $this->recordEvent($locked, $actor, RequestEventType::Cancelled, $reason);

            $other = $isClient ? $locked->artisan : $locked->client;

            $this->notifications->notify(
                $other,
                NotificationService::REQUEST_CANCELLED,
                'Demande annulée',
                $reason ?: 'La demande « '.$locked->title.' » a été annulée.',
                ['service_request_id' => $locked->id],
            );

            return $locked;
        });
    }

    private function paginate($query, ?string $status, int $perPage): LengthAwarePaginator
    {
        if ($status) {
            $query->where('status', $status);
        }

        return $query
            ->with(['service', 'artisanProfile', 'client', 'review'])
            ->orderByDesc('created_at')
            ->paginate($perPage)
            ->withQueryString();
    }

    private function transition(User $actor, ServiceRequest $request, callable $callback): ServiceRequest
    {
        $updated = DB::transaction(function () use ($request, $callback): ServiceRequest {
            $locked = ServiceRequest::query()
                ->whereKey($request->id)
                ->lockForUpdate()
                ->firstOrFail();

            return $callback($locked);
        });

        return $this->loadDetail($updated);
    }

    private function recordEvent(
        ServiceRequest $request,
        User $actor,
        RequestEventType $type,
        ?string $comment = null,
    ): void {
        $request->events()->create([
            'actor_user_id' => $actor->id,
            'event_type' => $type,
            'comment' => $comment,
            'created_at' => now(),
        ]);
    }

    private function loadDetail(ServiceRequest $request): ServiceRequest
    {
        return $request->fresh()->load([
            'service',
            'artisanProfile',
            'client',
            'artisan',
            'events' => fn ($events) => $events->orderBy('created_at')->orderBy('id')->with('actor'),
            'review',
        ]);
    }

    private function assertArtisan(User $artisan, ServiceRequest $request): void
    {
        abort_unless($request->artisan_id === $artisan->id, 404);
        abort_unless($artisan->role === UserRole::Artisan, 403);
    }

    private function assertStatus(ServiceRequest $request, ServiceRequestStatus $expected): void
    {
        if ($request->status !== $expected) {
            throw ValidationException::withMessages([
                'status' => ['Cette action n’est pas possible dans l’état actuel de la demande.'],
            ]);
        }
    }

    private function assertServiceOffered(ArtisanProfile $profile, int $serviceId): void
    {
        $offered = $profile->artisanServices()
            ->where('service_id', $serviceId)
            ->where('is_active', true)
            ->whereHas('service', fn ($service) => $service->where('is_active', true))
            ->exists();

        if (! $offered) {
            throw ValidationException::withMessages([
                'service_id' => ['Cet artisan ne propose pas ce service.'],
            ]);
        }
    }

    /**
     * @param  array<int, UploadedFile>  $photos
     * @return list<string>
     */
    private function storePhotos(array $photos): array
    {
        $paths = [];

        foreach ($photos as $photo) {
            $paths[] = $photo->store('requests/photos', 'public');
        }

        return $paths;
    }
}
