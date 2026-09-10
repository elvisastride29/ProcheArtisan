<?php

namespace App\Http\Controllers\Api\Artisan;

use App\Http\Controllers\Controller;
use App\Http\Requests\Artisan\StoreAchievementRequest;
use App\Http\Requests\Artisan\UpdateAchievementRequest;
use App\Http\Resources\AchievementResource;
use App\Models\Achievement;
use App\Services\ArtisanAchievementService;
use App\Services\ArtisanProfileService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AchievementController extends Controller
{
    public function __construct(
        private readonly ArtisanProfileService $profiles,
        private readonly ArtisanAchievementService $achievements,
    ) {
    }

    public function index(Request $request): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());

        return response()->json([
            'achievements' => AchievementResource::collection(
                $this->achievements->list($profile)
            ),
        ]);
    }

    public function store(StoreAchievementRequest $request): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());
        $achievement = $this->achievements->create(
            $profile,
            $request->safe()->except('image'),
            $request->file('image'),
        );

        return response()->json([
            'achievement' => AchievementResource::make($achievement),
        ], 201);
    }

    public function update(UpdateAchievementRequest $request, Achievement $achievement): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());
        $achievement = $this->achievements->update(
            $profile,
            $achievement,
            $request->safe()->except('image'),
            $request->file('image'),
        );

        return response()->json([
            'achievement' => AchievementResource::make($achievement),
        ]);
    }

    public function destroy(Request $request, Achievement $achievement): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());
        $this->achievements->delete($profile, $achievement);

        return response()->json([
            'message' => 'Réalisation supprimée.',
        ]);
    }
}
