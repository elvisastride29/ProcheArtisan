<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\PublicServiceRequestResource;
use App\Services\ServiceRequestService;
use Illuminate\Http\JsonResponse;

class PublicServiceRequestController extends Controller
{
    public function __construct(private readonly ServiceRequestService $requests) {}

    public function recent(): JsonResponse
    {
        return response()->json([
            'requests' => PublicServiceRequestResource::collection(
                $this->requests->listRecentPublic(3)
            ),
        ]);
    }
}
