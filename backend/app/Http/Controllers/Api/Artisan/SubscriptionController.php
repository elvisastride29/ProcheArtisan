<?php

namespace App\Http\Controllers\Api\Artisan;

use App\Http\Controllers\Controller;
use App\Http\Requests\Artisan\StoreSubscriptionRequest;
use App\Http\Resources\SubscriptionResource;
use App\Models\Subscription;
use App\Services\SubscriptionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SubscriptionController extends Controller
{
    public function __construct(private readonly SubscriptionService $subscriptions) {}

    public function current(Request $request): JsonResponse
    {
        $user = $request->user()->loadMissing('artisanProfile');
        $subscription = $this->subscriptions->currentFor($user);

        return response()->json([
            'subscription' => $subscription
                ? SubscriptionResource::make($subscription)
                : null,
            'usage' => $this->subscriptions->usageFor($user),
            'entitlements' => $this->subscriptions->entitlementsFor($user)->toLimitsArray(),
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $paginator = $this->subscriptions->historyFor(
            $request->user(),
            (int) $request->input('per_page', 15),
        );

        return response()->json([
            'subscriptions' => SubscriptionResource::collection($paginator->getCollection()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    public function store(StoreSubscriptionRequest $request): JsonResponse
    {
        $subscription = $this->subscriptions->subscribe(
            $request->user(),
            (int) $request->validated('subscription_plan_id'),
        );

        return response()->json([
            'subscription' => SubscriptionResource::make($subscription),
        ], 201);
    }

    public function cancel(Request $request, Subscription $subscription): JsonResponse
    {
        return response()->json([
            'subscription' => SubscriptionResource::make(
                $this->subscriptions->cancel($request->user(), $subscription)
            ),
        ]);
    }
}
