<?php

namespace App\Services;

use App\Enums\AccountStatus;
use App\Enums\UserRole;
use App\Models\Notification;
use App\Models\User;

class NotificationService
{
    public const ARTISAN_PENDING = 'artisan.pending';

    public const PROFILE_VERIFIED = 'profile.verified';

    public const PROFILE_REJECTED = 'profile.rejected';

    public const PROFILE_SUSPENDED = 'profile.suspended';

    public const REQUEST_CREATED = 'request.created';

    public const REQUEST_AWAITING_MODERATION = 'request.awaiting_moderation';

    public const REQUEST_MODERATION_APPROVED = 'request.moderation_approved';

    public const REQUEST_MODERATION_REJECTED = 'request.moderation_rejected';

    public const REQUEST_AVAILABLE = 'request.available';

    public const REQUEST_AVAILABLE_PREMIUM = 'request.available_premium';

    public const REQUEST_INTERESTED = 'request.interested';

    public const REQUEST_ACCEPTED = 'request.accepted';

    public const REQUEST_REJECTED = 'request.rejected';

    public const REQUEST_CANCELLED = 'request.cancelled';

    public const REQUEST_COMPLETED = 'request.completed';

    public const REVIEW_INVITE = 'review.invite';

    public const REVIEW_CREATED = 'review.created';

    public const SUBSCRIPTION_EXPIRED = 'subscription.expired';

    public const MESSAGE_RECEIVED = 'message.received';

    public function notify(User $user, string $type, string $title, string $body, array $data = []): Notification
    {
        return $user->notifications()->create([
            'type' => $type,
            'title' => $title,
            'body' => $body,
            'data' => $data ?: null,
        ]);
    }

    public function notifyAdmins(string $type, string $title, string $body, array $data = []): void
    {
        User::query()
            ->where('role', UserRole::Admin)
            ->where('account_status', AccountStatus::Active)
            ->each(function (User $admin) use ($type, $title, $body, $data): void {
                $this->notify($admin, $type, $title, $body, $data);
            });
    }

    public function unreadCount(User $user): int
    {
        return $user->notifications()->whereNull('read_at')->count();
    }

    public function listFor(User $user, int $perPage = 20)
    {
        return $user->notifications()
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function markRead(User $user, Notification $notification): Notification
    {
        abort_unless($notification->user_id === $user->id, 404);

        if ($notification->read_at === null) {
            $notification->update(['read_at' => now()]);
        }

        return $notification->fresh();
    }

    public function markAllRead(User $user): int
    {
        return $user->notifications()
            ->whereNull('read_at')
            ->update(['read_at' => now()]);
    }
}
