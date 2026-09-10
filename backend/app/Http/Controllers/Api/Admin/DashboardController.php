<?php

namespace App\Http\Controllers\Api\Admin;

use App\Enums\ArtisanVerificationStatus;
use App\Enums\ReviewModerationStatus;
use App\Enums\ServiceRequestStatus;
use App\Enums\SubscriptionStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\ArtisanProfile;
use App\Models\Review;
use App\Models\ServiceRequest;
use App\Models\Subscription;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function stats(): JsonResponse
    {
        return response()->json([
            'stats' => [
                'artisans_total' => ArtisanProfile::query()->count(),
                'artisans_pending' => ArtisanProfile::query()
                    ->where('verification_status', ArtisanVerificationStatus::Pending)
                    ->count(),
                'artisans_verified' => ArtisanProfile::query()
                    ->where('verification_status', ArtisanVerificationStatus::Verified)
                    ->count(),
                'artisans_suspended' => ArtisanProfile::query()
                    ->where('verification_status', ArtisanVerificationStatus::Suspended)
                    ->count(),
                'clients_total' => User::query()->where('role', UserRole::Client)->count(),
                'requests_total' => ServiceRequest::query()->count(),
                'requests_pending' => ServiceRequest::query()
                    ->where('status', ServiceRequestStatus::Pending)
                    ->count(),
                'requests_accepted' => ServiceRequest::query()
                    ->where('status', ServiceRequestStatus::Accepted)
                    ->count(),
                'requests_completed' => ServiceRequest::query()
                    ->where('status', ServiceRequestStatus::Completed)
                    ->count(),
                'reviews_total' => Review::query()->count(),
                'reviews_hidden' => Review::query()
                    ->where('moderation_status', ReviewModerationStatus::Hidden)
                    ->count(),
                'subscriptions_active' => Subscription::query()
                    ->where('status', SubscriptionStatus::Active)
                    ->count(),
                'subscriptions_pending' => Subscription::query()
                    ->where('status', SubscriptionStatus::Pending)
                    ->count(),
            ],
        ]);
    }
}
