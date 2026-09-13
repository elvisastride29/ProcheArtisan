<?php

namespace App\Http\Controllers\Api\Client;

use App\Http\Controllers\Controller;
use App\Http\Requests\Client\CancelServiceRequestRequest;
use App\Http\Requests\Client\StoreServiceRequestRequest;
use App\Http\Requests\ListServiceRequestsRequest;
use App\Http\Resources\ServiceRequestResource;
use App\Models\ServiceRequest;
use App\Services\ServiceRequestService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ServiceRequestController extends Controller
{
    public function __construct(private readonly ServiceRequestService $requests) {}

    public function index(ListServiceRequestsRequest $request): JsonResponse
    {
        $paginator = $this->requests->listForClient(
            $request->user(),
            $request->input('status'),
            (int) $request->input('per_page', 15),
        );

        return $this->paginated($paginator);
    }

    public function store(StoreServiceRequestRequest $request): JsonResponse
    {
        $serviceRequest = $this->requests->create(
            $request->user(),
            $request->safe()->except(['photos', 'voice']),
            array_values(array_filter((array) $request->file('photos', []))),
            $request->file('voice'),
        );

        return response()->json([
            'request' => ServiceRequestResource::make($serviceRequest),
        ], 201);
    }

    public function show(Request $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->showForClient($request->user(), $serviceRequest)
            ),
        ]);
    }

    public function voice(Request $request, ServiceRequest $serviceRequest): BinaryFileResponse|StreamedResponse
    {
        $this->requests->showForClient($request->user(), $serviceRequest);

        return $this->requests->streamVoice($request->user(), $serviceRequest);
    }

    public function cancel(CancelServiceRequestRequest $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->cancel(
                    $request->user(),
                    $serviceRequest,
                    $request->validated('cancellation_reason'),
                )
            ),
        ]);
    }

    private function paginated($paginator): JsonResponse
    {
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
}
