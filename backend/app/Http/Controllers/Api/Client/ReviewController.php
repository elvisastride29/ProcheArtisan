<?php

namespace App\Http\Controllers\Api\Client;

use App\Http\Controllers\Controller;
use App\Http\Requests\Client\StoreReviewRequest;
use App\Http\Resources\ReviewResource;
use App\Models\Review;
use App\Models\ServiceRequest;
use App\Services\ReviewService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function __construct(private readonly ReviewService $reviews)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $paginator = $this->reviews->listForClient(
            $request->user(),
            (int) $request->input('per_page', 15),
        );

        return response()->json([
            'reviews' => ReviewResource::collection($paginator->getCollection()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    public function store(StoreReviewRequest $request, ServiceRequest $serviceRequest): JsonResponse
    {
        $review = $this->reviews->create(
            $request->user(),
            $serviceRequest,
            $request->validated(),
        );

        return response()->json([
            'review' => ReviewResource::make($review),
        ], 201);
    }

    public function show(Request $request, Review $review): JsonResponse
    {
        return response()->json([
            'review' => ReviewResource::make(
                $this->reviews->showForClient($request->user(), $review)
            ),
        ]);
    }
}
