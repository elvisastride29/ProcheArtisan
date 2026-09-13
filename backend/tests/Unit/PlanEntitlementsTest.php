<?php

namespace Tests\Unit;

use App\Models\SubscriptionPlan;
use App\Support\PlanCatalog;
use App\Support\PlanEntitlements;
use Tests\TestCase;

class PlanEntitlementsTest extends TestCase
{
    public function test_free_defaults_limit_services_locations_and_requests(): void
    {
        $entitlements = PlanEntitlements::free();

        $this->assertSame(3, $entitlements->maxServices);
        $this->assertSame(1, $entitlements->maxLocations);
        $this->assertSame(6, $entitlements->maxAchievements);
        $this->assertSame(8, $entitlements->maxRequestsPerMonth);
        $this->assertFalse($entitlements->priorityListing);
        $this->assertFalse($entitlements->certifiedReviews);
        $this->assertFalse($entitlements->allows('services', 3));
        $this->assertTrue($entitlements->allows('services', 2));
    }

    public function test_premium_plan_unlocks_visibility_and_unlimited_requests(): void
    {
        $plan = new SubscriptionPlan(PlanCatalog::definitions()[PlanCatalog::PREMIUM]);
        $entitlements = PlanEntitlements::fromPlan($plan);

        $this->assertNull($entitlements->maxServices);
        $this->assertNull($entitlements->maxLocations);
        $this->assertSame(30, $entitlements->maxAchievements);
        $this->assertNull($entitlements->maxRequestsPerMonth);
        $this->assertTrue($entitlements->priorityListing);
        $this->assertTrue($entitlements->certifiedReviews);
        $this->assertTrue($entitlements->permanentVisibility);
        $this->assertSame(5900.0, $entitlements->compareAtAmount);
        $this->assertTrue($entitlements->allows('requests', 80));
        $this->assertCount(6, $entitlements->highlights);
    }
}
