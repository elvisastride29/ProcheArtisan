<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ListReviewsRequest;
use App\Http\Resources\ReviewResource;
use App\Models\Review;
use App\Services\ReviewService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function __construct(private readonly ReviewService $reviews)
    {
    }

    public function index(ListReviewsRequest $request): JsonResponse
    {
        $paginator = $this->reviews->listForAdmin(
            $request->input('moderation_status'),
            (int) $request->input('per_page', 20),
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

    public function show(Review $review): JsonResponse
    {
        $review->load(['client', 'artisan', 'serviceRequest.artisanProfile']);

        return response()->json([
            'review' => ReviewResource::make($review),
        ]);
    }

    public function hide(Request $request, Review $review): JsonResponse
    {
        return response()->json([
            'review' => ReviewResource::make(
                $this->reviews->hide($request->user(), $review)
            ),
        ]);
    }

    public function publish(Request $request, Review $review): JsonResponse
    {
        return response()->json([
            'review' => ReviewResource::make(
                $this->reviews->publish($request->user(), $review)
            ),
        ]);
    }
}
