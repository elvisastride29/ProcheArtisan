<?php

namespace App\Http\Controllers\Api\Artisan;

use App\Http\Controllers\Controller;
use App\Http\Requests\Artisan\StoreArtisanServiceRequest;
use App\Http\Requests\Artisan\UpdateArtisanServiceRequest;
use App\Http\Resources\ArtisanServiceResource;
use App\Models\ArtisanService;
use App\Services\ArtisanOfferService;
use App\Services\ArtisanProfileService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ServiceOfferController extends Controller
{
    public function __construct(
        private readonly ArtisanProfileService $profiles,
        private readonly ArtisanOfferService $offers,
    ) {
    }

    public function index(Request $request): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());

        return response()->json([
            'services' => ArtisanServiceResource::collection(
                $profile->artisanServices()->with('service')->get()
            ),
        ]);
    }

    public function store(StoreArtisanServiceRequest $request): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());
        $offer = $this->offers->add($profile, (int) $request->validated('service_id'));

        return response()->json([
            'service' => ArtisanServiceResource::make($offer),
        ], 201);
    }

    public function update(UpdateArtisanServiceRequest $request, ArtisanService $artisanService): JsonResponse
    {
        $profile = $this->profiles->requireFor($request->user());
        $offer = $this->offers->setActive(
            $profile,
            $artisanService,
            $request->boolean('is_active'),
        );

        return response()->json([
            'service' => ArtisanServiceResource::make($offer),
        ]);
    }
}
