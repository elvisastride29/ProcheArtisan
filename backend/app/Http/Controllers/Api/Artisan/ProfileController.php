<?php

namespace App\Http\Controllers\Api\Artisan;

use App\Http\Controllers\Controller;
use App\Http\Requests\Artisan\StoreArtisanProfileRequest;
use App\Http\Requests\Artisan\UpdateArtisanProfileRequest;
use App\Http\Resources\ArtisanProfileDetailResource;
use App\Services\ArtisanProfileService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function __construct(private readonly ArtisanProfileService $profiles) {}

    public function show(Request $request): JsonResponse
    {
        $profile = $this->profiles->getFor($request->user());

        if (! $profile) {
            return response()->json([
                'profile' => null,
                'message' => 'Aucun profil professionnel. Complétez l’étape Activité.',
            ]);
        }

        return response()->json([
            'profile' => ArtisanProfileDetailResource::make($profile),
        ]);
    }

    public function store(StoreArtisanProfileRequest $request): JsonResponse
    {
        $profile = $this->profiles->create(
            $request->user(),
            $request->safe()->except(['photo', 'cip_photo']),
            $request->file('photo'),
            $request->file('cip_photo'),
        );

        return response()->json([
            'profile' => ArtisanProfileDetailResource::make($profile),
        ], 201);
    }

    public function update(UpdateArtisanProfileRequest $request): JsonResponse
    {
        $profile = $this->profiles->update(
            $request->user(),
            $request->safe()->except(['photo', 'cip_photo']),
            $request->file('photo'),
            $request->file('cip_photo'),
        );

        return response()->json([
            'profile' => ArtisanProfileDetailResource::make($profile),
        ]);
    }
}
