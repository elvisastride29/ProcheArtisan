<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListServiceRequestsRequest;
use App\Http\Resources\ServiceRequestResource;
use App\Models\ServiceRequest;
use App\Services\ServiceRequestService;
use Illuminate\Http\JsonResponse;

class ServiceRequestController extends Controller
{
    public function __construct(private readonly ServiceRequestService $requests)
    {
    }

    public function index(ListServiceRequestsRequest $request): JsonResponse
    {
        $paginator = $this->requests->listForAdmin(
            $request->input('status'),
            (int) $request->input('per_page', 20),
        );

        return response()->json([
            'requests' => ServiceRequestResource::collection($paginator->getCollection()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    public function show(ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->showForAdmin($serviceRequest)
            ),
        ]);
    }
}
