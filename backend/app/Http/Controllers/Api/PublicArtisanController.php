<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SearchArtisansRequest;
use App\Http\Resources\PublicArtisanResource;
use App\Models\ArtisanProfile;
use App\Services\ArtisanSearchService;
use Illuminate\Http\JsonResponse;

class PublicArtisanController extends Controller
{
    public function __construct(private readonly ArtisanSearchService $search)
    {
    }

    public function index(SearchArtisansRequest $request): JsonResponse
    {
        $paginator = $this->search->search($request->validated());

        return response()->json([
            'artisans' => PublicArtisanResource::collection($paginator->getCollection()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    public function show(ArtisanProfile $artisanProfile): JsonResponse
    {
        $profile = $this->search->findPublic($artisanProfile);

        if (! $profile) {
            abort(404, 'Artisan introuvable.');
        }

        return response()->json([
            'artisan' => PublicArtisanResource::make($profile),
        ]);
    }
}
