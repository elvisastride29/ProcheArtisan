<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ListSubscriptionsRequest;
use App\Http\Requests\Admin\StoreSubscriptionPlanRequest;
use App\Http\Requests\Admin\UpdateSubscriptionPlanRequest;
use App\Http\Resources\SubscriptionPlanResource;
use App\Http\Resources\SubscriptionResource;
use App\Models\Subscription;
use App\Models\SubscriptionPlan;
use App\Services\SubscriptionService;
use Illuminate\Http\JsonResponse;

class SubscriptionController extends Controller
{
    public function __construct(private readonly SubscriptionService $subscriptions)
    {
    }

    public function plans(): JsonResponse
    {
        $plans = SubscriptionPlan::query()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        return response()->json([
            'plans' => SubscriptionPlanResource::collection($plans),
        ]);
    }

    public function storePlan(StoreSubscriptionPlanRequest $request): JsonResponse
    {
        $plan = SubscriptionPlan::query()->create($request->validated());

        return response()->json([
            'plan' => SubscriptionPlanResource::make($plan),
        ], 201);
    }

    public function updatePlan(UpdateSubscriptionPlanRequest $request, SubscriptionPlan $subscriptionPlan): JsonResponse
    {
        $subscriptionPlan->update($request->validated());

        return response()->json([
            'plan' => SubscriptionPlanResource::make($subscriptionPlan->fresh()),
        ]);
    }

    public function deactivatePlan(SubscriptionPlan $subscriptionPlan): JsonResponse
    {
        $subscriptionPlan->update(['is_active' => false]);

        return response()->json([
            'plan' => SubscriptionPlanResource::make($subscriptionPlan->fresh()),
            'message' => 'Plan retiré de la vente. L’historique des abonnements est conservé.',
        ]);
    }

    public function index(ListSubscriptionsRequest $request): JsonResponse
    {
        $paginator = $this->subscriptions->listForAdmin(
            $request->input('status'),
            (int) $request->input('per_page', 20),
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

    public function activate(Subscription $subscription): JsonResponse
    {
        return response()->json([
            'subscription' => SubscriptionResource::make(
                $this->subscriptions->activate($subscription)
            ),
        ]);
    }
}
