<?php

namespace Tests\Feature;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\SubscriptionStatus;
use App\Enums\UserRole;
use App\Models\ArtisanProfile;
use App\Models\ArtisanService;
use App\Models\Category;
use App\Models\Location;
use App\Models\Service;
use App\Models\Subscription;
use App\Models\SubscriptionPlan;
use App\Models\User;
use App\Support\PlanCatalog;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class OpenServiceRequestTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    public function test_client_can_publish_an_open_request(): void
    {
        [$client, $artisan, $profile, $service] = $this->seedParty();

        Sanctum::actingAs($client);

        $this->post('/api/client/requests', [
            'service_id' => $service->id,
            'title' => 'Réparation tableau électrique',
            'description' => 'Le tableau saute dès que le four démarre.',
            'city' => 'Cotonou',
            'district' => 'Akpakpa',
            'preferred_date' => now()->addDays(3)->toDateString(),
        ])->assertCreated()
            ->assertJsonPath('request.visibility', 'open')
            ->assertJsonPath('request.is_open', true)
            ->assertJsonPath('request.moderation_status', 'pending')
            ->assertJsonPath('request.title', 'Réparation tableau électrique');

        $this->assertDatabaseHas('service_requests', [
            'client_id' => $client->id,
            'artisan_id' => null,
            'visibility' => 'open',
            'service_id' => $service->id,
            'moderation_status' => 'pending',
        ]);

        Sanctum::actingAs($artisan);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 0);
    }

    public function test_matching_artisan_can_list_and_claim_an_open_request(): void
    {
        [$client, $artisan, $profile, $service] = $this->seedParty();
        [, $otherArtisan] = $this->seedParty('b');

        Sanctum::actingAs($client);
        $created = $this->post('/api/client/requests', [
            'service_id' => $service->id,
            'title' => 'Installation prise',
            'description' => 'Ajouter deux prises dans le salon.',
            'city' => 'Cotonou',
        ])->assertCreated()->json('request');

        $this->approveAsAdmin($created['id']);

        Sanctum::actingAs($artisan);
        $this->getJson('/api/artisan/requests/available')
            ->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('requests.0.id', $created['id']);

        $this->getJson('/api/artisan/requests/'.$created['id'])
            ->assertOk()
            ->assertJsonPath('request.can_express_interest', true);

        $this->postJson('/api/artisan/requests/'.$created['id'].'/interest', [
            'message' => 'Je peux passer demain matin.',
        ])->assertOk()
            ->assertJsonPath('request.is_open', false)
            ->assertJsonPath('request.can_express_interest', false);

        $this->assertDatabaseHas('service_requests', [
            'id' => $created['id'],
            'artisan_id' => $artisan->id,
        ]);

        Sanctum::actingAs($otherArtisan);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 0);
        $this->getJson('/api/artisan/requests/'.$created['id'])->assertNotFound();
        $this->postJson('/api/artisan/requests/'.$created['id'].'/interest', [
            'message' => 'Moi aussi.',
        ])->assertNotFound();
    }

    public function test_unrelated_artisan_cannot_see_or_claim_an_open_request(): void
    {
        [$client, , , $service] = $this->seedParty();
        $otherCategory = Category::query()->create([
            'name' => 'Plomberie x',
            'slug' => 'plomberie-x',
            'is_active' => true,
            'sort_order' => 2,
        ]);
        $otherService = Service::query()->create([
            'category_id' => $otherCategory->id,
            'name' => 'Fuite',
            'slug' => 'fuite-x',
            'is_active' => true,
            'sort_order' => 1,
        ]);
        $outsider = $this->makeUser(UserRole::Artisan, 'plomberie@procheartisan.test');
        $outsiderProfile = ArtisanProfile::query()->create([
            'user_id' => $outsider->id,
            'category_id' => $otherCategory->id,
            'display_name' => 'Plombier X',
            'verification_status' => ArtisanVerificationStatus::Verified,
            'verified_at' => now(),
        ]);
        Location::query()->create([
            'artisan_profile_id' => $outsiderProfile->id,
            'city' => 'Cotonou',
            'is_primary' => true,
        ]);
        ArtisanService::query()->create([
            'artisan_profile_id' => $outsiderProfile->id,
            'service_id' => $otherService->id,
            'is_active' => true,
        ]);

        Sanctum::actingAs($client);
        $created = $this->post('/api/client/requests', [
            'service_id' => $service->id,
            'title' => 'Câblage cuisine',
            'description' => 'Besoin d’un électricien uniquement.',
            'city' => 'Cotonou',
        ])->json('request');

        $this->approveAsAdmin($created['id']);

        Sanctum::actingAs($outsider);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 0);
        $this->getJson('/api/artisan/requests/'.$created['id'])->assertNotFound();
        $this->postJson('/api/artisan/requests/'.$created['id'].'/interest')->assertNotFound();
    }

    /**
     * @return array{0: User, 1: User, 2: ArtisanProfile, 3: Service}
     */
    private function seedParty(string $suffix = 'a'): array
    {
        $client = $this->makeUser(UserRole::Client, "client-open-{$suffix}@procheartisan.test");
        $artisan = $this->makeUser(UserRole::Artisan, "artisan-open-{$suffix}@procheartisan.test");

        $category = Category::query()->create([
            'name' => 'Électricité '.$suffix,
            'slug' => 'electricite-open-'.$suffix,
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $service = Service::query()->create([
            'category_id' => $category->id,
            'name' => 'Dépannage '.$suffix,
            'slug' => 'depannage-open-'.$suffix,
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $profile = ArtisanProfile::query()->create([
            'user_id' => $artisan->id,
            'category_id' => $category->id,
            'display_name' => 'Atelier ouvert '.$suffix,
            'verification_status' => ArtisanVerificationStatus::Verified,
            'verified_at' => now(),
        ]);

        Location::query()->create([
            'artisan_profile_id' => $profile->id,
            'city' => 'Cotonou',
            'district' => 'Akpakpa',
            'is_primary' => true,
        ]);

        ArtisanService::query()->create([
            'artisan_profile_id' => $profile->id,
            'service_id' => $service->id,
            'is_active' => true,
        ]);

        PlanCatalog::sync();
        $premium = SubscriptionPlan::query()->where('slug', PlanCatalog::PREMIUM)->firstOrFail();
        Subscription::query()->create([
            'artisan_id' => $artisan->id,
            'subscription_plan_id' => $premium->id,
            'status' => SubscriptionStatus::Active,
            'starts_at' => now()->subDay(),
            'ends_at' => now()->addDays(20),
        ]);

        return [$client, $artisan->fresh(), $profile, $service];
    }

    private function approveAsAdmin(int $requestId): void
    {
        $admin = User::query()->where('email', 'admin-open@procheartisan.test')->first()
            ?? $this->makeUser(UserRole::Admin, 'admin-open@procheartisan.test');

        Sanctum::actingAs($admin);
        $this->postJson('/api/admin/requests/'.$requestId.'/approve')->assertOk();
    }

    private function makeUser(UserRole $role, string $email): User
    {
        return User::query()->create([
            'role' => $role,
            'account_status' => AccountStatus::Active,
            'first_name' => 'Test',
            'last_name' => $role->value,
            'email' => $email,
            'password' => 'password',
            'email_verified_at' => now(),
        ]);
    }
}
