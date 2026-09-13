<?php

namespace Tests\Feature;

use App\Enums\AccountStatus;
use App\Enums\ServiceRequestStatus;
use App\Enums\UserRole;
use App\Models\Category;
use App\Models\Service;
use App\Models\ServiceRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicRecentRequestsTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    public function test_homepage_lists_the_three_latest_open_requests_without_client_details(): void
    {
        $service = $this->makeService();
        $client = $this->makeClient('client-recent@procheartisan.test');

        $oldest = $this->makeOpenRequest($client, $service, 'Fuite ancienne', now()->subDays(4));
        $this->makeOpenRequest($client, $service, 'Tableau électrique', now()->subDays(2));
        $this->makeOpenRequest($client, $service, 'Prises salon', now()->subDay());
        $latest = $this->makeOpenRequest($client, $service, 'Éclairage terrasse', now());

        $direct = $this->makeOpenRequest($client, $service, 'Demande privée', now()->subHours(2));
        $direct->update([
            'visibility' => 'direct',
            'artisan_id' => $this->makeClient('artisan-target@procheartisan.test', UserRole::Artisan)->id,
        ]);

        $cancelled = $this->makeOpenRequest($client, $service, 'Annulée', now()->subMinutes(10));
        $cancelled->update(['status' => ServiceRequestStatus::Cancelled]);

        $pendingModeration = $this->makeOpenRequest($client, $service, 'En attente admin', now()->subMinutes(5));
        $pendingModeration->update(['moderation_status' => 'pending']);

        $payload = $this->getJson('/api/requests/recent')
            ->assertOk()
            ->assertJsonCount(3, 'requests')
            ->assertJsonPath('requests.0.title', $latest->title)
            ->assertJsonPath('requests.0.service.name', $service->name)
            ->assertJsonPath('requests.0.service.category.name', $service->category->name)
            ->assertJsonPath('requests.2.title', 'Tableau électrique')
            ->assertJsonMissingPath('requests.0.client_name_snapshot')
            ->assertJsonMissingPath('requests.0.client_phone_snapshot')
            ->assertJsonMissingPath('requests.0.client_email_snapshot')
            ->json('requests');

        $titles = collect($payload)->pluck('title');
        $this->assertFalse($titles->contains($oldest->title));
        $this->assertFalse($titles->contains('Demande privée'));
        $this->assertFalse($titles->contains('Annulée'));
        $this->assertFalse($titles->contains('En attente admin'));
    }

    private function makeService(): Service
    {
        $category = Category::query()->create([
            'name' => 'Électricité',
            'slug' => 'electricite-recent',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        return Service::query()->create([
            'category_id' => $category->id,
            'name' => 'Dépannage électrique',
            'slug' => 'depannage-recent',
            'is_active' => true,
            'sort_order' => 1,
        ]);
    }

    private function makeClient(string $email, UserRole $role = UserRole::Client): User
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

    private function makeOpenRequest(User $client, Service $service, string $title, $createdAt): ServiceRequest
    {
        return ServiceRequest::query()->create([
            'client_id' => $client->id,
            'artisan_id' => null,
            'service_id' => $service->id,
            'visibility' => 'open',
            'title' => $title,
            'description' => 'Besoin publié pour les artisans concernés.',
            'city' => 'Cotonou',
            'district' => 'Akpakpa',
            'preferred_date' => now()->addDays(5)->toDateString(),
            'client_name_snapshot' => 'Client Confidentiel',
            'client_phone_snapshot' => '97000000',
            'client_email_snapshot' => $client->email,
            'status' => ServiceRequestStatus::Pending,
            'created_at' => $createdAt,
            'updated_at' => $createdAt,
        ]);
    }
}
