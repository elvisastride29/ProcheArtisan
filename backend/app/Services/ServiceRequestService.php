<?php

namespace App\Services;

use App\Enums\RequestEventType;
use App\Enums\RequestModerationStatus;
use App\Enums\ServiceRequestStatus;
use App\Enums\UserRole;
use App\Models\ArtisanProfile;
use App\Models\RequestInterest;
use App\Models\Service;
use App\Models\ServiceRequest;
use App\Models\User;
use App\Support\RequestMedia;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ServiceRequestService
{
    public function __construct(
        private readonly ArtisanSearchService $search,
        private readonly NotificationService $notifications,
        private readonly PlanLimitGuard $limits,
        private readonly RequestDistributionService $distribution,
    ) {}

    public function create(User $client, array $data, array $photos = [], ?UploadedFile $voice = null): ServiceRequest
    {
        $profile = null;

        if (! empty($data['artisan_profile_id'])) {
            $profile = ArtisanProfile::query()->with('user.artisanProfile')->find($data['artisan_profile_id']);

            if (! $profile || ! $this->search->isVisible($profile)) {
                throw ValidationException::withMessages([
                    'artisan_profile_id' => ['Cet artisan n’est pas disponible.'],
                ]);
            }

            $this->assertServiceOffered($profile, (int) $data['service_id']);
            $this->limits->assertCanReceiveRequest($profile->user);
        } else {
            $this->assertActiveService((int) $data['service_id']);
        }

        $photoPaths = $this->storePhotos($photos);

        $request = DB::transaction(function () use ($client, $profile, $data, $photoPaths, $voice): ServiceRequest {
            $request = ServiceRequest::query()->create([
                'client_id' => $client->id,
                'artisan_id' => $profile?->user_id,
                'service_id' => $data['service_id'],
                'visibility' => $profile ? 'direct' : 'open',
                'title' => $data['title'],
                'description' => trim((string) ($data['description'] ?? '')),
                'city' => $data['city'],
                'district' => $data['district'] ?? null,
                'preferred_date' => $data['preferred_date'] ?? null,
                'preferred_time' => $data['preferred_time'] ?? null,
                'photo_paths' => $photoPaths ?: null,
                'client_name_snapshot' => trim($client->first_name.' '.$client->last_name),
                'client_phone_snapshot' => $client->phone,
                'client_email_snapshot' => $client->email,
                'status' => ServiceRequestStatus::Pending,
                'moderation_status' => $profile
                    ? RequestModerationStatus::Approved
                    : RequestModerationStatus::Pending,
            ]);

            if ($voice) {
                $request->update([
                    'voice_path' => $voice->store('requests/'.$request->id.'/voice', RequestMedia::DISK),
                    'voice_original_name' => RequestMedia::safeOriginalName($voice),
                    'voice_mime' => $voice->getMimeType(),
                    'voice_size' => $voice->getSize(),
                ]);
            }

            $this->recordEvent($request, $client, RequestEventType::Created);

            if ($profile) {
                $this->notifications->notify(
                    $profile->user,
                    NotificationService::REQUEST_CREATED,
                    'Nouvelle demande',
                    $client->first_name.' vous a envoyé une demande : '.$request->title,
                    ['service_request_id' => $request->id],
                );
            } else {
                $this->notifications->notifyAdmins(
                    NotificationService::REQUEST_AWAITING_MODERATION,
                    'Demande à valider',
                    $client->first_name.' a publié « '.$request->title.' » ('.$request->city.').',
                    ['service_request_id' => $request->id],
                );
            }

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
            $client->id,
        );
    }

    public function listForArtisan(User $artisan, ?string $status, int $perPage = 15): LengthAwarePaginator
    {
        return $this->paginate(
            $artisan->serviceRequestsAsArtisan(),
            $status,
            $perPage,
            $artisan->id,
        );
    }

    /**
     * @param  array{moderation_status?: string, category_id?: int, q?: string, visibility?: string}  $filters
     */
    public function listForAdmin(?string $status, int $perPage = 20, array $filters = []): LengthAwarePaginator
    {
        $query = ServiceRequest::query();

        if (! empty($filters['moderation_status'])) {
            $query->where('moderation_status', $filters['moderation_status']);
        }

        if (! empty($filters['visibility'])) {
            $query->where('visibility', $filters['visibility']);
        }

        if (! empty($filters['category_id'])) {
            $query->whereHas('service', fn ($service) => $service->where('category_id', (int) $filters['category_id']));
        }

        if (! empty($filters['q'])) {
            $needle = trim((string) $filters['q']);
            $query->where(function ($inner) use ($needle): void {
                $inner->where('title', 'like', '%'.$needle.'%')
                    ->orWhere('description', 'like', '%'.$needle.'%')
                    ->orWhere('city', 'like', '%'.$needle.'%')
                    ->orWhere('district', 'like', '%'.$needle.'%')
                    ->orWhere('client_name_snapshot', 'like', '%'.$needle.'%')
                    ->orWhere('id', $needle);
            });
        }

        return $this->paginate($query, $status, $perPage);
    }

    public function listAvailableForArtisan(User $artisan, int $perPage = 15): LengthAwarePaginator
    {
        abort_unless($artisan->role === UserRole::Artisan, 403);

        $profile = $artisan->artisanProfile;
        if (! $profile) {
            return ServiceRequest::query()->whereRaw('1 = 0')->paginate($perPage);
        }

        $categoryIds = $this->distribution->matchingCategoryIdsForArtisan($profile);
        if ($categoryIds === []) {
            return ServiceRequest::query()->whereRaw('1 = 0')->paginate($perPage);
        }

        $query = ServiceRequest::query()
            ->where('visibility', 'open')
            ->whereNull('artisan_id')
            ->where('status', ServiceRequestStatus::Pending)
            ->where('moderation_status', RequestModerationStatus::Approved)
            ->where('client_id', '!=', $artisan->id)
            ->whereHas('service', fn ($service) => $service->whereIn('category_id', $categoryIds));

        if (! $this->distribution->artisanHasPriorityListing($artisan)) {
            $query->where(function ($window): void {
                $window->whereNull('premium_exclusive_until')
                    ->orWhere('premium_exclusive_until', '<=', now());
            });
        }

        return $this->paginate($query, null, $perPage, $artisan->id);
    }

    /**
     * @return Collection<int, ServiceRequest>
     */
    public function listRecentPublic(int $limit = 3): Collection
    {
        return ServiceRequest::query()
            ->where('visibility', 'open')
            ->whereNull('artisan_id')
            ->where('status', ServiceRequestStatus::Pending)
            ->where('moderation_status', RequestModerationStatus::Approved)
            ->with(['service.category'])
            ->latest('created_at')
            ->limit($limit)
            ->get();
    }

    public function expressInterest(User $artisan, ServiceRequest $request, ?string $message = null): ServiceRequest
    {
        abort_unless($artisan->role === UserRole::Artisan, 403);

        $profile = $artisan->artisanProfile;
        abort_unless($profile, 404);
        abort_unless($request->visibility === 'open', 404);
        abort_unless($this->distribution->artisanMatchesRequest($artisan, $request), 404);
        abort_unless($request->moderation_status === RequestModerationStatus::Approved, 404);

        if ($request->isOpen() && $request->isPremiumExclusive() && ! $this->distribution->artisanHasPriorityListing($artisan)) {
            abort(404);
        }

        if (! $this->search->isVisible($profile)) {
            throw ValidationException::withMessages([
                'artisan' => ['Votre profil n’est pas encore visible pour répondre aux demandes.'],
            ]);
        }

        $this->limits->assertCanReceiveRequest($artisan);

        $updated = DB::transaction(function () use ($artisan, $request, $message, $profile): ServiceRequest {
            $locked = ServiceRequest::query()
                ->whereKey($request->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->visibility !== 'open' || $locked->artisan_id !== null) {
                throw ValidationException::withMessages([
                    'request' => ['Cette demande n’est plus disponible.'],
                ]);
            }

            if ($locked->moderation_status !== RequestModerationStatus::Approved) {
                throw ValidationException::withMessages([
                    'request' => ['Cette demande n’est pas encore disponible.'],
                ]);
            }

            if ($locked->isPremiumExclusive() && ! $this->distribution->artisanHasPriorityListing($artisan)) {
                throw ValidationException::withMessages([
                    'request' => ['Cette demande est encore réservée aux artisans Premium.'],
                ]);
            }

            $this->assertStatus($locked, ServiceRequestStatus::Pending);

            $locked->update(['artisan_id' => $artisan->id]);

            RequestInterest::query()->create([
                'service_request_id' => $locked->id,
                'artisan_id' => $artisan->id,
                'message' => $message ? mb_substr(trim($message), 0, 2000) : null,
                'created_at' => now(),
            ]);

            $this->recordEvent($locked, $artisan, RequestEventType::Interested, $message);

            $this->notifications->notify(
                $locked->client,
                NotificationService::REQUEST_INTERESTED,
                'Un artisan est intéressé',
                ($profile->display_name ?: $artisan->first_name).' a répondu à votre demande « '.$locked->title.' ».',
                ['service_request_id' => $locked->id],
            );

            return $locked;
        });

        $detail = $this->loadDetail($updated);

        $text = $message !== null ? trim($message) : '';
        if ($text !== '') {
            app(RequestMessageService::class)->send($artisan, $detail, $text, null);
        }

        return $this->loadDetail($detail);
    }

    public function streamVoice(User $user, ServiceRequest $request): BinaryFileResponse|StreamedResponse
    {
        $this->assertCanHearVoice($user, $request);
        abort_unless($request->hasVoice(), 404);

        $disk = Storage::disk(RequestMedia::DISK);
        abort_unless($disk->exists($request->voice_path), 404);

        return $disk->response($request->voice_path, $request->voice_original_name ?: 'message-vocal', [
            'Content-Type' => $request->voice_mime ?: 'application/octet-stream',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
        ]);
    }

    public function showForClient(User $client, ServiceRequest $request): ServiceRequest
    {
        abort_unless($request->client_id === $client->id, 404);

        return $this->loadDetail($request);
    }

    public function showForArtisan(User $artisan, ServiceRequest $request): ServiceRequest
    {
        abort_unless($this->artisanCanView($artisan, $request), 404);

        return $this->loadDetail($request);
    }

    public function showForAdmin(ServiceRequest $request): ServiceRequest
    {
        return $this->loadDetail($request);
    }

    public function approveOpenRequest(User $admin, ServiceRequest $request): ServiceRequest
    {
        abort_unless($admin->role === UserRole::Admin, 403);

        $updated = DB::transaction(function () use ($admin, $request): ServiceRequest {
            $locked = ServiceRequest::query()
                ->whereKey($request->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->visibility !== 'open') {
                throw ValidationException::withMessages([
                    'request' => ['Seules les demandes publiées sur la plateforme nécessitent une validation.'],
                ]);
            }

            if ($locked->moderation_status !== RequestModerationStatus::Pending) {
                throw ValidationException::withMessages([
                    'moderation_status' => ['Cette demande a déjà été traitée.'],
                ]);
            }

            $hours = $this->distribution->premiumPriorityHours();
            $exclusiveUntil = $hours > 0 ? now()->addHours($hours) : now();

            $locked->update([
                'moderation_status' => RequestModerationStatus::Approved,
                'moderation_rejection_reason' => null,
                'moderated_at' => now(),
                'moderated_by' => $admin->id,
                'premium_exclusive_until' => $exclusiveUntil,
            ]);

            $this->recordEvent($locked, $admin, RequestEventType::ModerationApproved);

            return $locked->fresh() ?? $locked;
        });

        $this->notifications->notify(
            $updated->client,
            NotificationService::REQUEST_MODERATION_APPROVED,
            'Demande validée',
            'Votre demande « '.$updated->title.' » a été validée et est désormais visible sur la plateforme.',
            ['service_request_id' => $updated->id],
        );

        $this->distribution->notifyAfterApproval($updated);

        return $this->loadDetail($updated);
    }

    public function rejectOpenRequest(User $admin, ServiceRequest $request, string $reason): ServiceRequest
    {
        abort_unless($admin->role === UserRole::Admin, 403);

        $updated = DB::transaction(function () use ($admin, $request, $reason): ServiceRequest {
            $locked = ServiceRequest::query()
                ->whereKey($request->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->visibility !== 'open') {
                throw ValidationException::withMessages([
                    'request' => ['Seules les demandes publiées sur la plateforme nécessitent une validation.'],
                ]);
            }

            if ($locked->moderation_status !== RequestModerationStatus::Pending) {
                throw ValidationException::withMessages([
                    'moderation_status' => ['Cette demande a déjà été traitée.'],
                ]);
            }

            $locked->update([
                'moderation_status' => RequestModerationStatus::Rejected,
                'moderation_rejection_reason' => $reason,
                'moderated_at' => now(),
                'moderated_by' => $admin->id,
                'premium_exclusive_until' => null,
            ]);

            $this->recordEvent($locked, $admin, RequestEventType::ModerationRejected, $reason);

            return $locked->fresh() ?? $locked;
        });

        $this->notifications->notify(
            $updated->client,
            NotificationService::REQUEST_MODERATION_REJECTED,
            'Demande rejetée',
            $reason,
            ['service_request_id' => $updated->id],
        );

        return $this->loadDetail($updated);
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

            if ($other) {
                $this->notifications->notify(
                    $other,
                    NotificationService::REQUEST_CANCELLED,
                    'Demande annulée',
                    $reason ?: 'La demande « '.$locked->title.' » a été annulée.',
                    ['service_request_id' => $locked->id],
                );
            }

            return $locked;
        });
    }

    private function paginate($query, ?string $status, int $perPage, ?int $viewerId = null): LengthAwarePaginator
    {
        if ($status) {
            $query->where('status', $status);
        }

        if ($viewerId) {
            $query->withCount([
                'messages as unread_messages_count' => function ($messages) use ($viewerId): void {
                    $messages->where('sender_id', '!=', $viewerId)->whereNull('read_at');
                },
            ]);
        }

        return $query
            ->with(['service.category', 'artisanProfile', 'client', 'review'])
            ->orderByDesc('created_at')
            ->paginate($perPage)
            ->withQueryString();
    }

    private function assertCanHearVoice(User $user, ServiceRequest $request): void
    {
        $allowed = match ($user->role) {
            UserRole::Admin => true,
            UserRole::Client => $request->client_id === $user->id,
            UserRole::Artisan => $this->artisanCanView($user, $request),
        };

        abort_unless($allowed, 404);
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
            'service.category',
            'artisanProfile.user',
            'client',
            'artisan',
            'events' => fn ($events) => $events->orderBy('created_at')->orderBy('id')->with('actor'),
            'review.client',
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

    private function artisanCanView(User $artisan, ServiceRequest $request): bool
    {
        if ($artisan->role !== UserRole::Artisan) {
            return false;
        }

        if ($request->artisan_id === $artisan->id) {
            return true;
        }

        return $this->distribution->artisanCanAccessOpenRequest($artisan, $request);
    }

    private function assertActiveService(int $serviceId): void
    {
        $exists = Service::query()->whereKey($serviceId)->where('is_active', true)->exists();

        if (! $exists) {
            throw ValidationException::withMessages([
                'service_id' => ['Ce métier ou ce service n’est pas disponible.'],
            ]);
        }
    }

    private function offersService(ArtisanProfile $profile, int $serviceId): bool
    {
        return $profile->artisanServices()
            ->where('service_id', $serviceId)
            ->where('is_active', true)
            ->whereHas('service', fn ($service) => $service->where('is_active', true))
            ->exists();
    }

    private function assertServiceOffered(ArtisanProfile $profile, int $serviceId): void
    {
        if (! $this->offersService($profile, $serviceId)) {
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
