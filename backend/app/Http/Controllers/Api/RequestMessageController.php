<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreRequestMessageRequest;
use App\Http\Resources\RequestMessageResource;
use App\Models\RequestMessage;
use App\Models\ServiceRequest;
use App\Services\RequestMessageService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;

class RequestMessageController extends Controller
{
    public function __construct(private readonly RequestMessageService $messages) {}

    public function index(Request $request, ServiceRequest $serviceRequest): JsonResponse
    {
        $messages = $this->messages->listFor($request->user(), $serviceRequest);

        return response()->json([
            'messages' => RequestMessageResource::collection($messages),
        ]);
    }

    public function store(StoreRequestMessageRequest $request, ServiceRequest $serviceRequest): JsonResponse
    {
        $message = $this->messages->send(
            $request->user(),
            $serviceRequest,
            $request->validated('body'),
            $request->file('attachment'),
        );

        return response()->json([
            'message' => RequestMessageResource::make($message),
        ], 201);
    }

    public function attachment(
        Request $request,
        ServiceRequest $serviceRequest,
        RequestMessage $requestMessage,
    ): BinaryFileResponse|StreamedResponse {
        return $this->messages->streamAttachment(
            $request->user(),
            $serviceRequest,
            $requestMessage,
        );
    }
}
