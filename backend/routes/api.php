<?php

use App\Http\Controllers\Api\Admin\ArtisanController as AdminArtisanController;
use App\Http\Controllers\Api\Admin\CatalogController as AdminCatalogController;
use App\Http\Controllers\Api\Admin\ClientController as AdminClientController;
use App\Http\Controllers\Api\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Api\Admin\ReviewController as AdminReviewController;
use App\Http\Controllers\Api\Admin\ServiceRequestController as AdminServiceRequestController;
use App\Http\Controllers\Api\Admin\SettingController as AdminSettingController;
use App\Http\Controllers\Api\Admin\SubscriptionController as AdminSubscriptionController;
use App\Http\Controllers\Api\Artisan\AchievementController;
use App\Http\Controllers\Api\Artisan\LocationController;
use App\Http\Controllers\Api\Artisan\ProfileController;
use App\Http\Controllers\Api\Artisan\ReviewController as ArtisanReviewController;
use App\Http\Controllers\Api\Artisan\ServiceOfferController;
use App\Http\Controllers\Api\Artisan\ServiceRequestController as ArtisanServiceRequestController;
use App\Http\Controllers\Api\Artisan\SubscriptionController as ArtisanSubscriptionController;
use App\Http\Controllers\Api\ArtisanCipController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\Api\Client\ReviewController as ClientReviewController;
use App\Http\Controllers\Api\Client\ServiceRequestController as ClientServiceRequestController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\GoogleAuthController;
use App\Http\Controllers\Api\NotificationController;
use App\Http\Controllers\Api\PublicArtisanController;
use App\Http\Controllers\Api\PublicServiceRequestController;
use App\Http\Controllers\Api\PublicSettingController;
use App\Http\Controllers\Api\RequestMessageController;
use App\Http\Controllers\Api\SubscriptionPlanController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function (): void {
    Route::post('register/client', [AuthController::class, 'registerClient'])->middleware('throttle:5,1');
    Route::post('register/artisan', [AuthController::class, 'registerArtisan'])->middleware('throttle:5,1');
    Route::post('login', [AuthController::class, 'login'])->middleware('throttle:5,1');
    Route::get('google/redirect', [GoogleAuthController::class, 'redirect'])->middleware('throttle:20,1');
    Route::get('google/callback', [GoogleAuthController::class, 'callback'])->middleware('throttle:20,1');
    Route::post('google/exchange', [GoogleAuthController::class, 'exchange'])->middleware('throttle:20,1');
    Route::post('forgot-password', [AuthController::class, 'forgotPassword'])->middleware('throttle:5,1');
    Route::get('reset-password', [AuthController::class, 'validateResetToken']);
    Route::post('reset-password', [AuthController::class, 'resetPassword'])->middleware('throttle:5,1');

    Route::middleware(['auth:sanctum', 'account.active', 'touch.last_seen'])->group(function (): void {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('me', [AuthController::class, 'me']);
        Route::post('heartbeat', [AuthController::class, 'heartbeat']);
        Route::put('me', [AuthController::class, 'updateMe']);
        Route::put('password', [AuthController::class, 'updatePassword']);
    });
});

Route::middleware(['auth:sanctum', 'account.active', 'touch.last_seen'])->group(function (): void {
    Route::get('notifications', [NotificationController::class, 'index']);
    Route::get('notifications/unread-count', [NotificationController::class, 'unreadCount']);
    Route::post('notifications/read-all', [NotificationController::class, 'markAllRead']);
    Route::post('notifications/{notification}/read', [NotificationController::class, 'markRead']);
});

Route::prefix('catalog')->group(function (): void {
    Route::get('categories', [CatalogController::class, 'categories']);
    Route::get('categories/{category}/services', [CatalogController::class, 'services']);
});

Route::get('media/artisans/{artisanProfile}/cip', [ArtisanCipController::class, 'show'])
    ->middleware('signed')
    ->name('artisans.cip');

Route::get('settings/public', PublicSettingController::class);
Route::get('subscription-plans', [SubscriptionPlanController::class, 'index']);
Route::get('requests/recent', [PublicServiceRequestController::class, 'recent']);
Route::post('contact', [ContactController::class, 'store'])->middleware('throttle:5,1');

Route::prefix('artisans')->group(function (): void {
    Route::get('/', [PublicArtisanController::class, 'index']);
    Route::get('{artisanProfile}', [PublicArtisanController::class, 'show']);
});

Route::prefix('artisan')->middleware(['auth:sanctum', 'account.active', 'touch.last_seen', 'role:artisan'])->group(function (): void {
    Route::get('profile', [ProfileController::class, 'show']);
    Route::post('profile', [ProfileController::class, 'store']);
    Route::put('profile', [ProfileController::class, 'update']);
    Route::post('profile/update', [ProfileController::class, 'update']);

    Route::get('services', [ServiceOfferController::class, 'index']);
    Route::post('services', [ServiceOfferController::class, 'store']);
    Route::put('services/{artisanService}', [ServiceOfferController::class, 'update']);

    Route::get('locations', [LocationController::class, 'index']);
    Route::post('locations', [LocationController::class, 'store']);
    Route::put('locations/{location}', [LocationController::class, 'update']);
    Route::delete('locations/{location}', [LocationController::class, 'destroy']);

    Route::get('achievements', [AchievementController::class, 'index']);
    Route::post('achievements', [AchievementController::class, 'store']);
    Route::match(['put', 'post'], 'achievements/{achievement}', [AchievementController::class, 'update']);
    Route::delete('achievements/{achievement}', [AchievementController::class, 'destroy']);

    Route::get('requests', [ArtisanServiceRequestController::class, 'index']);
    Route::get('requests/available', [ArtisanServiceRequestController::class, 'available']);
    Route::post('requests/{serviceRequest}/interest', [ArtisanServiceRequestController::class, 'interest']);
    Route::get('requests/{serviceRequest}/voice', [ArtisanServiceRequestController::class, 'voice']);
    Route::get('requests/{serviceRequest}/messages', [RequestMessageController::class, 'index']);
    Route::post('requests/{serviceRequest}/messages', [RequestMessageController::class, 'store'])->middleware('throttle:60,1');
    Route::get('requests/{serviceRequest}/messages/{requestMessage}/attachment', [RequestMessageController::class, 'attachment']);
    Route::get('requests/{serviceRequest}', [ArtisanServiceRequestController::class, 'show']);
    Route::post('requests/{serviceRequest}/accept', [ArtisanServiceRequestController::class, 'accept']);
    Route::post('requests/{serviceRequest}/reject', [ArtisanServiceRequestController::class, 'reject']);
    Route::post('requests/{serviceRequest}/complete', [ArtisanServiceRequestController::class, 'complete']);
    Route::post('requests/{serviceRequest}/cancel', [ArtisanServiceRequestController::class, 'cancel']);

    Route::get('reviews', [ArtisanReviewController::class, 'index']);
    Route::get('reviews/{review}', [ArtisanReviewController::class, 'show']);

    Route::get('subscription', [ArtisanSubscriptionController::class, 'current']);
    Route::get('subscriptions', [ArtisanSubscriptionController::class, 'index']);
    Route::post('subscriptions', [ArtisanSubscriptionController::class, 'store']);
    Route::post('subscriptions/{subscription}/cancel', [ArtisanSubscriptionController::class, 'cancel']);
});

Route::prefix('client')->middleware(['auth:sanctum', 'account.active', 'touch.last_seen', 'role:client'])->group(function (): void {
    Route::get('requests', [ClientServiceRequestController::class, 'index']);
    Route::post('requests', [ClientServiceRequestController::class, 'store']);
    Route::get('requests/{serviceRequest}/voice', [ClientServiceRequestController::class, 'voice']);
    Route::get('requests/{serviceRequest}/messages', [RequestMessageController::class, 'index']);
    Route::post('requests/{serviceRequest}/messages', [RequestMessageController::class, 'store'])->middleware('throttle:60,1');
    Route::get('requests/{serviceRequest}/messages/{requestMessage}/attachment', [RequestMessageController::class, 'attachment']);
    Route::get('requests/{serviceRequest}', [ClientServiceRequestController::class, 'show']);
    Route::post('requests/{serviceRequest}/cancel', [ClientServiceRequestController::class, 'cancel']);
    Route::post('requests/{serviceRequest}/review', [ClientReviewController::class, 'store']);
    Route::get('reviews', [ClientReviewController::class, 'index']);
    Route::get('reviews/{review}', [ClientReviewController::class, 'show']);
});

Route::prefix('admin')->middleware(['auth:sanctum', 'account.active', 'touch.last_seen', 'role:admin'])->group(function (): void {
    Route::get('stats', [AdminDashboardController::class, 'stats']);

    Route::get('artisans', [AdminArtisanController::class, 'index']);
    Route::get('artisans/pending', [AdminArtisanController::class, 'pending']);
    Route::get('artisans/{artisanProfile}', [AdminArtisanController::class, 'show']);
    Route::post('artisans/{artisanProfile}/verify', [AdminArtisanController::class, 'verify']);
    Route::post('artisans/{artisanProfile}/reject', [AdminArtisanController::class, 'reject']);
    Route::post('artisans/{artisanProfile}/suspend', [AdminArtisanController::class, 'suspend']);
    Route::post('artisans/{artisanProfile}/reopen', [AdminArtisanController::class, 'reopen']);
    Route::post('artisans/{artisanProfile}/restore', [AdminArtisanController::class, 'restore']);

    Route::get('clients', [AdminClientController::class, 'index']);
    Route::get('clients/{user}', [AdminClientController::class, 'show']);
    Route::put('clients/{user}', [AdminClientController::class, 'update']);

    Route::get('categories', [AdminCatalogController::class, 'categories']);
    Route::post('categories', [AdminCatalogController::class, 'storeCategory']);
    Route::put('categories/{category}', [AdminCatalogController::class, 'updateCategory']);
    Route::get('services', [AdminCatalogController::class, 'services']);
    Route::post('services', [AdminCatalogController::class, 'storeService']);
    Route::put('services/{service}', [AdminCatalogController::class, 'updateService']);

    Route::get('requests', [AdminServiceRequestController::class, 'index']);
    Route::get('requests/{serviceRequest}/voice', [AdminServiceRequestController::class, 'voice']);
    Route::get('requests/{serviceRequest}', [AdminServiceRequestController::class, 'show']);
    Route::post('requests/{serviceRequest}/approve', [AdminServiceRequestController::class, 'approve']);
    Route::post('requests/{serviceRequest}/reject', [AdminServiceRequestController::class, 'reject']);

    Route::get('reviews', [AdminReviewController::class, 'index']);
    Route::get('reviews/{review}', [AdminReviewController::class, 'show']);
    Route::post('reviews/{review}/hide', [AdminReviewController::class, 'hide']);
    Route::post('reviews/{review}/publish', [AdminReviewController::class, 'publish']);

    Route::get('subscription-plans', [AdminSubscriptionController::class, 'plans']);
    Route::post('subscription-plans', [AdminSubscriptionController::class, 'storePlan']);
    Route::put('subscription-plans/{subscriptionPlan}', [AdminSubscriptionController::class, 'updatePlan']);
    Route::post('subscription-plans/{subscriptionPlan}/deactivate', [AdminSubscriptionController::class, 'deactivatePlan']);
    Route::get('subscriptions', [AdminSubscriptionController::class, 'index']);
    Route::post('subscriptions/{subscription}/activate', [AdminSubscriptionController::class, 'activate']);

    Route::get('settings', [AdminSettingController::class, 'index']);
    Route::put('settings', [AdminSettingController::class, 'update']);
});
