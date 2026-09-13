<?php

namespace App\Services;

use App\Enums\AchievementPublicationStatus;
use App\Models\Achievement;
use App\Models\ArtisanProfile;
use App\Models\Service;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class ArtisanAchievementService
{
    public function __construct(private readonly PlanLimitGuard $limits) {}

    public function list(ArtisanProfile $profile)
    {
        return $profile->achievements()
            ->with('service')
            ->orderByDesc('completed_on')
            ->orderByDesc('id')
            ->get();
    }

    public function create(ArtisanProfile $profile, array $data, UploadedFile $image): Achievement
    {
        $this->limits->assertCanAddAchievement($profile);
        $this->assertServiceBelongsToProfile($profile, $data['service_id'] ?? null);

        $achievement = $profile->achievements()->create([
            'service_id' => $data['service_id'] ?? null,
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'image_path' => $image->store('artisans/achievements', 'public'),
            'completed_on' => $data['completed_on'] ?? null,
            'publication_status' => $data['publication_status'] ?? AchievementPublicationStatus::Draft,
        ]);

        return $achievement->load('service');
    }

    public function update(ArtisanProfile $profile, Achievement $achievement, array $data, ?UploadedFile $image = null): Achievement
    {
        $this->assertOwned($profile, $achievement);

        if (array_key_exists('service_id', $data)) {
            $this->assertServiceBelongsToProfile($profile, $data['service_id']);
        }

        if ($image) {
            Storage::disk('public')->delete($achievement->image_path);
            $data['image_path'] = $image->store('artisans/achievements', 'public');
        }

        $achievement->update($data);

        return $achievement->fresh()->load('service');
    }

    public function delete(ArtisanProfile $profile, Achievement $achievement): void
    {
        $this->assertOwned($profile, $achievement);

        Storage::disk('public')->delete($achievement->image_path);
        $achievement->delete();
    }

    private function assertOwned(ArtisanProfile $profile, Achievement $achievement): void
    {
        if ($achievement->artisan_profile_id !== $profile->id) {
            abort(404);
        }
    }

    private function assertServiceBelongsToProfile(ArtisanProfile $profile, mixed $serviceId): void
    {
        if ($serviceId === null) {
            return;
        }

        $service = Service::query()->where('id', $serviceId)->first();

        if (! $service || $service->category_id !== $profile->category_id) {
            throw ValidationException::withMessages([
                'service_id' => ['Ce service n’appartient pas à votre métier.'],
            ]);
        }
    }
}
