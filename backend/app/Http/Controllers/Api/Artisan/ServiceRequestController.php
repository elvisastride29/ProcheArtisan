<?php

namespace App\Http\Controllers\Api\Artisan;

use App\Http\Controllers\Controller;
use App\Http\Requests\Artisan\ExpressInterestRequest;
use App\Http\Requests\Artisan\RejectServiceRequestRequest;
use App\Http\Requests\Client\CancelServiceRequestRequest;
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
        $paginator = $this->requests->listForArtisan(
            $request->user(),
            $request->input('status'),
            (int) $request->input('per_page', 15),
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

    public function available(ListServiceRequestsRequest $request): JsonResponse
    {
        $paginator = $this->requests->listAvailableForArtisan(
            $request->user(),
            (int) $request->input('per_page', 15),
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

    public function interest(ExpressInterestRequest $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->expressInterest(
                    $request->user(),
                    $serviceRequest,
                    $request->validated('message'),
                )
            ),
        ]);
    }

    public function show(Request $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->showForArtisan($request->user(), $serviceRequest)
            ),
        ]);
    }

    public function voice(Request $request, ServiceRequest $serviceRequest): BinaryFileResponse|StreamedResponse
    {
        $this->requests->showForArtisan($request->user(), $serviceRequest);

        return $this->requests->streamVoice($request->user(), $serviceRequest);
    }

    public function accept(Request $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->accept($request->user(), $serviceRequest)
            ),
        ]);
    }

    public function reject(RejectServiceRequestRequest $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->reject(
                    $request->user(),
                    $serviceRequest,
                    $request->validated('rejection_reason'),
                )
            ),
        ]);
    }

    public function complete(Request $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->complete($request->user(), $serviceRequest)
            ),
        ]);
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
}
