<?php

namespace Tests\Feature;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\SubscriptionStatus;
use App\Enums\UserRole;
use App\Models\ArtisanProfile;
use App\Models\ArtisanService;
use App\Models\Category;
use App\Models\Service;
use App\Models\SubscriptionPlan;
use App\Models\User;
use App\Support\PlanCatalog;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SubscriptionPlansTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    public function test_catalog_exposes_free_and_premium_plans(): void
    {
        PlanCatalog::sync();

        $this->getJson('/api/subscription-plans')
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonPath('data.0.slug', PlanCatalog::FREE)
            ->assertJsonPath('data.0.price_amount', '0.00')
            ->assertJsonPath('data.1.slug', PlanCatalog::PREMIUM)
            ->assertJsonPath('data.1.price_amount', '2900.00')
            ->assertJsonPath('data.1.compare_at_amount', 5900);
    }

    public function test_subscribing_to_free_plan_activates_immediately(): void
    {
        PlanCatalog::sync();
        $artisan = $this->makeArtisan();
        $free = SubscriptionPlan::query()->where('slug', PlanCatalog::FREE)->firstOrFail();

        Sanctum::actingAs($artisan);

        $this->postJson('/api/artisan/subscriptions', [
            'subscription_plan_id' => $free->id,
        ])
            ->assertCreated()
            ->assertJsonPath('subscription.status', SubscriptionStatus::Active->value)
            ->assertJsonPath('subscription.plan.slug', PlanCatalog::FREE);
    }

    public function test_free_plan_blocks_a_fourth_service(): void
    {
        PlanCatalog::sync();
        [$artisan, $profile, $services] = $this->makeArtisanWithServices(3);
        $this->activateFree($artisan);

        Sanctum::actingAs($artisan);

        $this->postJson('/api/artisan/services', [
            'service_id' => $services[3]->id,
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['services']);

        $this->assertSame(3, $profile->artisanServices()->count());
    }

    private function makeArtisan(): User
    {
        [$artisan] = $this->makeArtisanWithServices(0);

        return $artisan;
    }

    /**
     * @return array{0: User, 1: ArtisanProfile, 2: list<Service>}
     */
    private function makeArtisanWithServices(int $assigned): array
    {
        $artisan = User::query()->create([
            'role' => UserRole::Artisan,
            'account_status' => AccountStatus::Active,
            'first_name' => 'Koffi',
            'last_name' => 'Mensah',
            'email' => 'plans-artisan@procheartisan.test',
            'password' => 'password',
        ]);

        $category = Category::query()->create([
            'name' => 'Plomberie',
            'slug' => 'plomberie-plans',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $services = [];
        foreach (['Fuite', 'Robinet', 'Débouchage', 'Chauffe-eau'] as $index => $name) {
            $services[] = Service::query()->create([
                'category_id' => $category->id,
                'name' => $name,
                'slug' => 'service-plans-'.$index,
                'is_active' => true,
                'sort_order' => $index + 1,
            ]);
        }

        $profile = ArtisanProfile::query()->create([
            'user_id' => $artisan->id,
            'category_id' => $category->id,
            'display_name' => 'Koffi Plomberie',
            'verification_status' => ArtisanVerificationStatus::Verified,
            'rating_average' => 0,
            'reviews_count' => 0,
        ]);

        for ($i = 0; $i < $assigned; $i++) {
            ArtisanService::query()->create([
                'artisan_profile_id' => $profile->id,
                'service_id' => $services[$i]->id,
                'is_active' => true,
            ]);
        }

        return [$artisan->fresh(), $profile, $services];
    }

    private function activateFree(User $artisan): void
    {
        $free = SubscriptionPlan::query()->where('slug', PlanCatalog::FREE)->firstOrFail();

        $artisan->subscriptions()->create([
            'subscription_plan_id' => $free->id,
            'status' => SubscriptionStatus::Active,
            'starts_at' => now(),
            'ends_at' => null,
        ]);
    }
}
