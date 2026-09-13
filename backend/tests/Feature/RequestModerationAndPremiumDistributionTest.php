<?php

namespace Tests\Feature;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\RequestModerationStatus;
use App\Enums\SubscriptionStatus;
use App\Enums\UserRole;
use App\Mail\OpenRequestAvailableMail;
use App\Models\ArtisanProfile;
use App\Models\ArtisanService;
use App\Models\Category;
use App\Models\Location;
use App\Models\Notification;
use App\Models\Service;
use App\Models\ServiceRequest;
use App\Models\Subscription;
use App\Models\SubscriptionPlan;
use App\Models\User;
use App\Support\PlanCatalog;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class RequestModerationAndPremiumDistributionTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    public function test_scenario_a_open_request_stays_pending_and_is_not_distributed(): void
    {
        Mail::fake();
        [$client, $premiumPlumber] = $this->seedCast();

        Sanctum::actingAs($client);
        $created = $this->publishPlumbingRequest($client)->json('request');

        $this->assertSame('pending', $created['moderation_status']);
        $this->assertSame('open', $created['visibility']);
        $this->assertDatabaseHas('service_requests', [
            'id' => $created['id'],
            'moderation_status' => RequestModerationStatus::Pending->value,
            'artisan_id' => null,
        ]);

        $this->getJson('/api/requests/recent')->assertOk()->assertJsonCount(0, 'requests');

        Sanctum::actingAs($premiumPlumber);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 0);
        $this->getJson('/api/artisan/requests/'.$created['id'])->assertNotFound();

        $this->assertSame(0, Notification::query()->where('user_id', $premiumPlumber->id)->count());
        Mail::assertNothingSent();
    }

    public function test_scenario_b_rejected_request_is_never_sent_to_artisans(): void
    {
        Mail::fake();
        [$client, $premiumPlumber, , $admin] = $this->seedCast();

        Sanctum::actingAs($client);
        $id = $this->publishPlumbingRequest($client)->json('request.id');

        Sanctum::actingAs($admin);
        $this->postJson('/api/admin/requests/'.$id.'/reject', [
            'reason' => 'Description trop vague, merci de préciser la fuite.',
        ])->assertOk()->assertJsonPath('request.moderation_status', 'rejected');

        Sanctum::actingAs($premiumPlumber);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 0);
        $this->getJson('/api/artisan/requests/'.$id)->assertNotFound();
        $this->assertSame(0, Notification::query()->where('user_id', $premiumPlumber->id)->count());
        Mail::assertNotSent(OpenRequestAvailableMail::class);
    }

    public function test_scenarios_c_to_f_approval_targets_matching_premium_only(): void
    {
        Mail::fake();
        [
            $client,
            $premiumA,
            $premiumB,
            $admin,
            $freePlumber,
            $electricPremium,
        ] = $this->seedCast();

        config(['procheartisan.requests.premium_priority_hours' => 24]);

        Sanctum::actingAs($client);
        $id = $this->publishPlumbingRequest($client)->json('request.id');

        Sanctum::actingAs($admin);
        $this->postJson('/api/admin/requests/'.$id.'/approve')
            ->assertOk()
            ->assertJsonPath('request.moderation_status', 'approved')
            ->assertJsonPath('request.is_premium_exclusive', true);

        $this->assertNotNull(ServiceRequest::query()->find($id)?->premium_exclusive_until);

        Sanctum::actingAs($premiumA);
        $this->getJson('/api/artisan/requests/available')
            ->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('requests.0.id', $id)
            ->assertJsonPath('requests.0.premium_priority', true);

        Sanctum::actingAs($premiumB);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 1);

        Sanctum::actingAs($freePlumber);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 0);
        $this->getJson('/api/artisan/requests/'.$id)->assertNotFound();
        $this->postJson('/api/artisan/requests/'.$id.'/interest')->assertNotFound();

        Sanctum::actingAs($electricPremium);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 0);
        $this->getJson('/api/artisan/requests/'.$id)->assertNotFound();

        $this->assertTrue(Notification::query()->where('user_id', $premiumA->id)->where('type', 'request.available_premium')->exists());
        $this->assertTrue(Notification::query()->where('user_id', $premiumB->id)->where('type', 'request.available_premium')->exists());
        $this->assertFalse(Notification::query()->where('user_id', $freePlumber->id)->exists());
        $this->assertFalse(Notification::query()->where('user_id', $electricPremium->id)->exists());

        Mail::assertSent(OpenRequestAvailableMail::class, 2);
        Mail::assertSent(OpenRequestAvailableMail::class, fn (OpenRequestAvailableMail $mail) => $mail->hasTo($premiumA->email) && $mail->priority);
        Mail::assertSent(OpenRequestAvailableMail::class, fn (OpenRequestAvailableMail $mail) => $mail->hasTo($premiumB->email));
        Mail::assertNotSent(OpenRequestAvailableMail::class, fn (OpenRequestAvailableMail $mail) => $mail->hasTo($freePlumber->email));
        Mail::assertNotSent(OpenRequestAvailableMail::class, fn (OpenRequestAvailableMail $mail) => $mail->hasTo($electricPremium->email));

        Sanctum::actingAs($premiumA);
        $this->postJson('/api/artisan/requests/'.$id.'/interest', [
            'message' => 'Je peux intervenir demain.',
        ])->assertOk();

        Sanctum::actingAs($premiumB);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 0);
        $this->postJson('/api/artisan/requests/'.$id.'/interest')->assertUnprocessable();
    }

    public function test_scenario_g_non_premium_can_access_after_priority_window(): void
    {
        Mail::fake();
        [$client, $premiumA, , $admin, $freePlumber, $electricPremium] = $this->seedCast();

        config(['procheartisan.requests.premium_priority_hours' => 24]);

        Sanctum::actingAs($client);
        $id = $this->publishPlumbingRequest($client)->json('request.id');

        Sanctum::actingAs($admin);
        $this->postJson('/api/admin/requests/'.$id.'/approve')->assertOk();

        $this->travel(25)->hours();
        $this->artisan('requests:release-premium-priority')->assertSuccessful();

        Sanctum::actingAs($freePlumber);
        $this->getJson('/api/artisan/requests/available')
            ->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('requests.0.id', $id)
            ->assertJsonPath('requests.0.is_premium_exclusive', false);

        $this->getJson('/api/artisan/requests/'.$id)->assertOk();
        $this->assertTrue(Notification::query()->where('user_id', $freePlumber->id)->where('type', 'request.available')->exists());

        Sanctum::actingAs($electricPremium);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 0);

        Sanctum::actingAs($premiumA);
        $this->getJson('/api/artisan/requests/available')->assertOk()->assertJsonPath('meta.total', 1);
    }

    public function test_admin_can_filter_open_requests_awaiting_moderation(): void
    {
        [$client, , , $admin] = $this->seedCast();

        Sanctum::actingAs($client);
        $id = $this->publishPlumbingRequest($client)->json('request.id');

        Sanctum::actingAs($admin);
        $this->getJson('/api/admin/requests?moderation_status=pending&visibility=open')
            ->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('requests.0.id', $id);
    }

    /**
     * @return array{0: User, 1: User, 2: User, 3: User, 4: User, 5: User}
     */
    private function seedCast(): array
    {
        PlanCatalog::sync();

        $plumbing = $this->makeCategory('Plomberie', 'plomberie-mod');
        $electric = $this->makeCategory('Électricité', 'electricite-mod');
        $plumbingService = $this->makeService($plumbing, 'Réparation de fuite', 'fuite-mod');
        $electricService = $this->makeService($electric, 'Dépannage', 'depannage-mod');

        $client = $this->makeUser(UserRole::Client, 'client-mod@procheartisan.test');
        $admin = $this->makeUser(UserRole::Admin, 'admin-mod@procheartisan.test');
        $premiumA = $this->makeArtisan('premium-a@procheartisan.test', $plumbing, $plumbingService, true);
        $premiumB = $this->makeArtisan('premium-b@procheartisan.test', $plumbing, $plumbingService, true);
        $freePlumber = $this->makeArtisan('free-plumb@procheartisan.test', $plumbing, $plumbingService, false);
        $electricPremium = $this->makeArtisan('premium-elec@procheartisan.test', $electric, $electricService, true);

        return [$client, $premiumA, $premiumB, $admin, $freePlumber, $electricPremium];
    }

    private function publishPlumbingRequest(User $client)
    {
        $service = Service::query()->where('slug', 'fuite-mod')->firstOrFail();

        Sanctum::actingAs($client);

        return $this->post('/api/client/requests', [
            'service_id' => $service->id,
            'title' => 'Fuite à Abomey-Calavi',
            'description' => 'Je cherche un plombier pour réparer une fuite d’eau à Abomey-Calavi.',
            'city' => 'Abomey-Calavi',
            'district' => 'Togba',
        ])->assertCreated();
    }

    private function makeCategory(string $name, string $slug): Category
    {
        return Category::query()->create([
            'name' => $name,
            'slug' => $slug,
            'is_active' => true,
            'sort_order' => 1,
        ]);
    }

    private function makeService(Category $category, string $name, string $slug): Service
    {
        return Service::query()->create([
            'category_id' => $category->id,
            'name' => $name,
            'slug' => $slug,
            'is_active' => true,
            'sort_order' => 1,
        ]);
    }

    private function makeArtisan(string $email, Category $category, Service $service, bool $premium): User
    {
        $user = $this->makeUser(UserRole::Artisan, $email);
        $profile = ArtisanProfile::query()->create([
            'user_id' => $user->id,
            'category_id' => $category->id,
            'display_name' => 'Atelier '.$email,
            'verification_status' => ArtisanVerificationStatus::Verified,
            'verified_at' => now(),
        ]);
        Location::query()->create([
            'artisan_profile_id' => $profile->id,
            'city' => 'Abomey-Calavi',
            'is_primary' => true,
        ]);
        ArtisanService::query()->create([
            'artisan_profile_id' => $profile->id,
            'service_id' => $service->id,
            'is_active' => true,
        ]);

        $plan = $premium ? PlanCatalog::definitions()[PlanCatalog::PREMIUM] : PlanCatalog::definitions()[PlanCatalog::FREE];
        $planModel = SubscriptionPlan::query()->where('slug', $plan['slug'])->firstOrFail();

        Subscription::query()->create([
            'artisan_id' => $user->id,
            'subscription_plan_id' => $planModel->id,
            'status' => SubscriptionStatus::Active,
            'starts_at' => now()->subDay(),
            'ends_at' => $premium ? now()->addDays(20) : null,
        ]);

        return $user->fresh(['artisanProfile.artisanServices', 'subscriptions.subscriptionPlan']);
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
