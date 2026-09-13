<?php

namespace App\Services;

use App\Models\ArtisanProfile;
use App\Models\ArtisanService;
use App\Models\Service;
use Illuminate\Validation\ValidationException;

class ArtisanOfferService
{
    public function __construct(private readonly PlanLimitGuard $limits) {}

    public function add(ArtisanProfile $profile, int $serviceId): ArtisanService
    {
        $service = Service::query()
            ->where('id', $serviceId)
            ->where('is_active', true)
            ->first();

        if (! $service) {
            throw ValidationException::withMessages([
                'service_id' => ['Ce service n’est pas disponible.'],
            ]);
        }

        if ($service->category_id !== $profile->category_id) {
            throw ValidationException::withMessages([
                'service_id' => ['Ce service n’appartient pas à votre métier.'],
            ]);
        }

        $existing = $profile->artisanServices()->where('service_id', $serviceId)->first();

        if ($existing) {
            $existing->update(['is_active' => true]);

            return $existing->load('service');
        }

        $this->limits->assertCanAddService($profile);

        return $profile->artisanServices()->create([
            'service_id' => $serviceId,
            'is_active' => true,
        ])->load('service');
    }

    public function setActive(ArtisanProfile $profile, ArtisanService $artisanService, bool $isActive): ArtisanService
    {
        $this->assertOwned($profile, $artisanService);

        $artisanService->update(['is_active' => $isActive]);

        return $artisanService->load('service');
    }

    private function assertOwned(ArtisanProfile $profile, ArtisanService $artisanService): void
    {
        if ($artisanService->artisan_profile_id !== $profile->id) {
            abort(404);
        }
    }
}
