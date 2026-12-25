<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\RejectOpenServiceRequestRequest;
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
        $paginator = $this->requests->listForAdmin(
            $request->input('status'),
            (int) $request->input('per_page', 20),
            [
                'moderation_status' => $request->input('moderation_status'),
                'visibility' => $request->input('visibility'),
                'category_id' => $request->input('category_id'),
                'q' => $request->input('q'),
            ],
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

    public function show(Request $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->showForAdmin($serviceRequest)
            ),
        ]);
    }

    public function voice(Request $request, ServiceRequest $serviceRequest): BinaryFileResponse|StreamedResponse
    {
        $this->requests->showForAdmin($serviceRequest);

        return $this->requests->streamVoice($request->user(), $serviceRequest);
    }

    public function approve(Request $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->approveOpenRequest($request->user(), $serviceRequest)
            ),
        ]);
    }

    public function reject(RejectOpenServiceRequestRequest $request, ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'request' => ServiceRequestResource::make(
                $this->requests->rejectOpenRequest(
                    $request->user(),
                    $serviceRequest,
                    (string) $request->validated('reason'),
                )
            ),
        ]);
    }
}
