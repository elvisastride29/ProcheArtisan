<?php

namespace App\Http\Controllers\Api\Artisan;

use App\Http\Controllers\Controller;
use App\Http\Requests\Artisan\StoreLocationRequest;
use App\Http\Requests\Artisan\UpdateLocationRequest;
use App\Http\Resources\LocationResource;
use App\Models\Location;
use App\Services\ArtisanLocationService;
use App\Services\ArtisanProfileService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LocationController extends Controller
{
    public function __construct(
        private readonly ArtisanProfileService $profiles,
        private readonly ArtisanLocationService $locations,
    ) {
    }

    public function index(Request $request): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());

        return response()->json([
            'locations' => LocationResource::collection($profile->locations()->get()),
        ]);
    }

    public function store(StoreLocationRequest $request): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());
        $location = $this->locations->create($profile, $request->validated());

        return response()->json([
            'location' => LocationResource::make($location),
        ], 201);
    }

    public function update(UpdateLocationRequest $request, Location $location): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());
        $location = $this->locations->update($profile, $location, $request->validated());

        return response()->json([
            'location' => LocationResource::make($location),
        ]);
    }

    public function destroy(Request $request, Location $location): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());
        $this->locations->delete($profile, $location);

        return response()->json([
            'message' => 'Zone d’intervention supprimée.',
        ]);
    }
}
