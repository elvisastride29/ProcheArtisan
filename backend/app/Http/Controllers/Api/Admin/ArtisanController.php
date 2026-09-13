<?php

namespace App\Http\Controllers\Api\Admin;

use App\Enums\ArtisanVerificationStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ListArtisansRequest;
use App\Http\Requests\Admin\RejectArtisanRequest;
use App\Http\Resources\AdminArtisanResource;
use App\Http\Resources\ReviewResource;
use App\Http\Resources\ServiceRequestResource;
use App\Http\Resources\SubscriptionResource;
use App\Models\ArtisanProfile;
use App\Models\Review;
use App\Models\ServiceRequest;
use App\Models\Subscription;
use App\Services\ArtisanVerificationService;
use Illuminate\Http\JsonResponse;

class ArtisanController extends Controller
{
    public function __construct(private readonly ArtisanVerificationService $verification) {}

    public function index(ListArtisansRequest $request): JsonResponse
    {
        $query = ArtisanProfile::query()
            ->with(['user', 'category', 'locations'])
            ->withCount([
                'artisanServices as active_services_count' => fn ($q) => $q->where('is_active', true),
                'locations as primary_locations_count' => fn ($q) => $q->where('is_primary', true),
            ])
            ->orderByDesc('created_at');

        if ($request->filled('verification_status')) {
            $query->where('verification_status', $request->input('verification_status'));
        }

        if ($request->boolean('ready_only')) {
            $query->whereHas('artisanServices', fn ($q) => $q->where('is_active', true))
                ->whereHas('locations', fn ($q) => $q->where('is_primary', true))
                ->whereNotNull('photo_path')
                ->whereNotNull('cip_photo_path');
        }

        $paginator = $query->paginate((int) $request->input('per_page', 50))->withQueryString();

        return response()->json([
            'artisans' => AdminArtisanResource::collection($paginator->getCollection()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    public function pending(ListArtisansRequest $request): JsonResponse
    {
        $request->merge(['verification_status' => ArtisanVerificationStatus::Pending->value]);

        return $this->index($request);
    }

    public function show(ArtisanProfile $artisanProfile): JsonResponse
    {
        $artisanProfile->load([
            'user',
            'category',
            'artisanServices.service',
            'locations',
            'achievements.service',
        ]);

        $requests = ServiceRequest::query()
            ->where('artisan_id', $artisanProfile->user_id)
            ->with(['service', 'artisanProfile'])
            ->latest()
            ->limit(30)
            ->get();

        $reviews = Review::query()
            ->where('artisan_id', $artisanProfile->user_id)
            ->with(['client', 'serviceRequest'])
            ->latest()
            ->limit(30)
            ->get();

        $subscription = Subscription::query()
            ->where('artisan_id', $artisanProfile->user_id)
            ->with('subscriptionPlan')
            ->latest()
            ->first();

        return response()->json([
            'artisan' => AdminArtisanResource::make($artisanProfile),
            'requests' => ServiceRequestResource::collection($requests),
            'reviews' => ReviewResource::collection($reviews),
            'subscription' => $subscription ? SubscriptionResource::make($subscription) : null,
        ]);
    }

    public function verify(ArtisanProfile $artisanProfile): JsonResponse
    {
        return response()->json([
            'artisan' => AdminArtisanResource::make($this->verification->verify($artisanProfile)),
        ]);
    }

    public function reject(RejectArtisanRequest $request, ArtisanProfile $artisanProfile): JsonResponse
    {
        return response()->json([
            'artisan' => AdminArtisanResource::make(
                $this->verification->reject($artisanProfile, $request->validated('rejection_reason'))
            ),
        ]);
    }

    public function suspend(ArtisanProfile $artisanProfile): JsonResponse
    {
        return response()->json([
            'artisan' => AdminArtisanResource::make($this->verification->suspend($artisanProfile)),
        ]);
    }

    public function reopen(ArtisanProfile $artisanProfile): JsonResponse
    {
        return response()->json([
            'artisan' => AdminArtisanResource::make($this->verification->reopen($artisanProfile)),
        ]);
    }

    public function restore(ArtisanProfile $artisanProfile): JsonResponse
    {
        return response()->json([
            'artisan' => AdminArtisanResource::make($this->verification->restore($artisanProfile)),
        ]);
    }
}
