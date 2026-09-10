<?php

namespace App\Services;

use App\Enums\ReviewModerationStatus;
use App\Enums\ServiceRequestStatus;
use App\Models\ArtisanProfile;
use App\Models\Review;
use App\Models\ServiceRequest;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\ConflictHttpException;

class ReviewService
{
    public function __construct(
        private readonly SettingsService $settings,
        private readonly NotificationService $notifications,
    ) {
    }

    public function create(User $client, ServiceRequest $serviceRequest, array $data): Review
    {
        abort_unless($serviceRequest->client_id === $client->id, 404);

        $review = DB::transaction(function () use ($client, $serviceRequest, $data): Review {
            $locked = ServiceRequest::query()
                ->whereKey($serviceRequest->id)
                ->lockForUpdate()
                ->firstOrFail();

            abort_unless($locked->client_id === $client->id, 404);

            if ($locked->status !== ServiceRequestStatus::Completed) {
                throw ValidationException::withMessages([
                    'service_request' => ['Vous ne pouvez laisser un avis que sur une prestation terminée.'],
                ]);
            }

            if ($locked->review()->exists()) {
                throw new ConflictHttpException('Un avis existe déjà pour cette demande.');
            }

            $status = $this->settings->autoPublishReviews()
                ? ReviewModerationStatus::Published
                : ReviewModerationStatus::Hidden;

            $review = Review::query()->create([
                'service_request_id' => $locked->id,
                'client_id' => $locked->client_id,
                'artisan_id' => $locked->artisan_id,
                'rating' => $data['rating'],
                'comment' => $data['comment'] ?? null,
                'moderation_status' => $status,
            ]);

            $this->recalculateArtisanRating($locked->artisan_id);

            $this->notifications->notify(
                $locked->artisan,
                NotificationService::REVIEW_CREATED,
                'Nouvel avis',
                $client->first_name.' a laissé un avis sur votre prestation.',
                ['review_id' => $review->id, 'service_request_id' => $locked->id],
            );

            return $review;
        });

        return $review->load(['client', 'serviceRequest.artisanProfile']);
    }

    public function listForClient(User $client, int $perPage = 15): LengthAwarePaginator
    {
        return $client->reviewsAsClient()
            ->with(['serviceRequest.artisanProfile'])
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function listForArtisan(User $artisan, int $perPage = 15): LengthAwarePaginator
    {
        return $artisan->reviewsAsArtisan()
            ->where('moderation_status', ReviewModerationStatus::Published)
            ->with(['client', 'serviceRequest'])
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function listForAdmin(?string $moderationStatus, int $perPage = 20): LengthAwarePaginator
    {
        $query = Review::query()
            ->with(['client', 'artisan', 'serviceRequest.artisanProfile'])
            ->orderByDesc('created_at');

        if ($moderationStatus) {
            $query->where('moderation_status', $moderationStatus);
        }

        return $query->paginate($perPage)->withQueryString();
    }

    public function showForClient(User $client, Review $review): Review
    {
        abort_unless($review->client_id === $client->id, 404);

        return $review->load(['client', 'serviceRequest.artisanProfile']);
    }

    public function showForArtisan(User $artisan, Review $review): Review
    {
        abort_unless($review->artisan_id === $artisan->id, 404);
        abort_unless($review->moderation_status === ReviewModerationStatus::Published, 404);

        return $review->load(['client', 'serviceRequest']);
    }

    public function hide(User $admin, Review $review): Review
    {
        return $this->moderate($admin, $review, ReviewModerationStatus::Hidden);
    }

    public function publish(User $admin, Review $review): Review
    {
        return $this->moderate($admin, $review, ReviewModerationStatus::Published);
    }

    private function moderate(User $admin, Review $review, ReviewModerationStatus $status): Review
    {
        return DB::transaction(function () use ($admin, $review, $status): Review {
            $locked = Review::query()->whereKey($review->id)->lockForUpdate()->firstOrFail();

            $locked->update([
                'moderation_status' => $status,
                'moderated_at' => now(),
                'moderated_by' => $admin->id,
            ]);

            $this->recalculateArtisanRating($locked->artisan_id);

            return $locked->fresh()->load(['client', 'artisan', 'serviceRequest.artisanProfile']);
        });
    }

    private function recalculateArtisanRating(int $artisanUserId): void
    {
        $stats = Review::query()
            ->where('artisan_id', $artisanUserId)
            ->where('moderation_status', ReviewModerationStatus::Published)
            ->selectRaw('COUNT(*) as reviews_count, COALESCE(AVG(rating), 0) as rating_average')
            ->first();

        ArtisanProfile::query()
            ->where('user_id', $artisanUserId)
            ->update([
                'reviews_count' => (int) $stats->reviews_count,
                'rating_average' => round((float) $stats->rating_average, 2),
            ]);
    }
}
