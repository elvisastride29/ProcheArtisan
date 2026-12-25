<?php

namespace App\Services;

use App\Models\ArtisanProfile;
use App\Models\User;
use Illuminate\Validation\ValidationException;

class PlanLimitGuard
{
    public function __construct(private readonly SubscriptionService $subscriptions) {}

    public function assertCanAddService(ArtisanProfile $profile): void
    {
        $this->assert($profile->user, 'services');
    }

    public function assertCanAddLocation(ArtisanProfile $profile): void
    {
        $this->assert($profile->user, 'locations');
    }

    public function assertCanAddAchievement(ArtisanProfile $profile): void
    {
        $this->assert($profile->user, 'achievements');
    }

    public function assertCanReceiveRequest(User $artisan): void
    {
        $this->assert($artisan, 'requests');
    }

    private function assert(User $artisan, string $resource): void
    {
        $entitlements = $this->subscriptions->entitlementsFor($artisan);
        $used = $this->subscriptions->usageCount($artisan, $resource);

        if ($entitlements->allows($resource, $used)) {
            return;
        }

        throw ValidationException::withMessages([
            $resource => [$entitlements->limitMessage($resource)],
        ]);
    }
}
