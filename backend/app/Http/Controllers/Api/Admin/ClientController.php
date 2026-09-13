<?php

namespace App\Http\Controllers\Api\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateClientRequest;
use App\Http\Resources\ReviewResource;
use App\Http\Resources\ServiceRequestResource;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $paginator = User::query()
            ->where('role', UserRole::Client)
            ->withCount(['serviceRequestsAsClient', 'reviewsAsClient'])
            ->orderByDesc('created_at')
            ->paginate((int) $request->input('per_page', 50));

        return response()->json([
            'clients' => UserResource::collection($paginator->getCollection()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    public function show(User $user): JsonResponse
    {
        abort_unless($user->role === UserRole::Client, 404);

        $user->loadCount(['serviceRequestsAsClient', 'reviewsAsClient']);

        $requests = $user->serviceRequestsAsClient()
            ->with(['service', 'artisanProfile'])
            ->latest()
            ->limit(30)
            ->get();

        $reviews = $user->reviewsAsClient()
            ->with(['serviceRequest.artisanProfile'])
            ->latest()
            ->limit(30)
            ->get();

        return response()->json([
            'client' => UserResource::make($user),
            'requests_count' => $user->service_requests_as_client_count,
            'reviews_count' => $user->reviews_as_client_count,
            'requests' => ServiceRequestResource::collection($requests),
            'reviews' => ReviewResource::collection($reviews),
        ]);
    }

    public function update(UpdateClientRequest $request, User $user): JsonResponse
    {
        abort_unless($user->role === UserRole::Client, 404);

        $user->update($request->safe()->except('role'));

        return response()->json([
            'client' => UserResource::make($user->fresh()),
        ]);
    }
}
