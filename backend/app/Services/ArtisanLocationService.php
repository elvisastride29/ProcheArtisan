<?php

namespace App\Services;

use App\Models\ArtisanProfile;
use App\Models\Location;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ArtisanLocationService
{
    public function __construct(private readonly PlanLimitGuard $limits) {}

    public function create(ArtisanProfile $profile, array $data): Location
    {
        $this->limits->assertCanAddLocation($profile);

        return DB::transaction(function () use ($profile, $data): Location {
            $profile->locations()->lockForUpdate()->get();

            $hasLocations = $profile->locations()->exists();
            $isPrimary = $data['is_primary'] ?? ! $hasLocations;

            if (! $hasLocations) {
                $isPrimary = true;
            }

            if ($isPrimary) {
                $profile->locations()->update(['is_primary' => false]);
            }

            return $profile->locations()->create([
                'city' => $data['city'],
                'district' => $data['district'] ?? null,
                'is_primary' => $isPrimary,
            ]);
        });
    }

    public function update(ArtisanProfile $profile, Location $location, array $data): Location
    {
        $this->assertOwned($profile, $location);

        return DB::transaction(function () use ($profile, $location, $data): Location {
            $profile->locations()->lockForUpdate()->get();

            $isPrimary = $data['is_primary'] ?? $location->is_primary;

            if ($isPrimary) {
                $profile->locations()
                    ->where('id', '!=', $location->id)
                    ->update(['is_primary' => false]);
            }

            if ($location->is_primary && isset($data['is_primary']) && $data['is_primary'] === false) {
                $this->assertAnotherPrimary($profile, $location->id);
            }

            $location->update([
                'city' => $data['city'] ?? $location->city,
                'district' => array_key_exists('district', $data) ? $data['district'] : $location->district,
                'is_primary' => $isPrimary,
            ]);

            return $location->refresh();
        });
    }

    public function delete(ArtisanProfile $profile, Location $location): void
    {
        $this->assertOwned($profile, $location);

        DB::transaction(function () use ($profile, $location): void {
            $profile->locations()->lockForUpdate()->get();

            if ($location->is_primary && $profile->locations()->count() > 1) {
                throw ValidationException::withMessages([
                    'location' => ['Désignez une autre zone principale avant de supprimer celle-ci.'],
                ]);
            }

            $location->delete();
        });
    }

    private function assertAnotherPrimary(ArtisanProfile $profile, int $exceptId): void
    {
        $hasOther = $profile->locations()
            ->where('id', '!=', $exceptId)
            ->where('is_primary', true)
            ->exists();

        if (! $hasOther) {
            throw ValidationException::withMessages([
                'is_primary' => ['Un artisan doit conserver une zone principale.'],
            ]);
        }
    }

    private function assertOwned(ArtisanProfile $profile, Location $location): void
    {
        if ($location->artisan_profile_id !== $profile->id) {
            abort(404);
        }
    }
}
