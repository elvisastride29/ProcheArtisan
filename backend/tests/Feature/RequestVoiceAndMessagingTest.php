<?php

namespace Tests\Feature;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\UserRole;
use App\Models\ArtisanProfile;
use App\Models\ArtisanService;
use App\Models\Category;
use App\Models\Location;
use App\Models\RequestMessage;
use App\Models\Service;
use App\Models\ServiceRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class RequestVoiceAndMessagingTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    public function test_client_can_create_request_with_voice_only(): void
    {
        Storage::fake('local');

        [$client, $artisan, $profile, $service] = $this->seedParty();

        Sanctum::actingAs($client);

        $voice = UploadedFile::fake()->create('besoin.webm', 80, 'audio/webm');

        $response = $this->post('/api/client/requests', [
            'artisan_profile_id' => $profile->id,
            'service_id' => $service->id,
            'title' => 'Fuite cuisine',
            'city' => 'Cotonou',
            'voice' => $voice,
        ]);

        $response->assertCreated()
            ->assertJsonPath('request.has_voice', true)
            ->assertJsonPath('request.description', '');

        $this->assertNotNull(ServiceRequest::query()->first()?->voice_path);
    }

    public function test_only_participants_can_use_the_request_chat(): void
    {
        Storage::fake('local');

        [$client, $artisan, $profile, $service] = $this->seedParty();
        $outsider = $this->makeUser(UserRole::Client, 'outsider@procheartisan.test');
        $admin = $this->makeUser(UserRole::Admin, 'admin-chat@procheartisan.test');

        $request = ServiceRequest::query()->create([
            'client_id' => $client->id,
            'artisan_id' => $artisan->id,
            'service_id' => $service->id,
            'title' => 'Diagnostic électrique',
            'description' => 'Tableau qui saute',
            'city' => 'Cotonou',
            'client_name_snapshot' => 'Client Test',
            'client_email_snapshot' => $client->email,
        ]);

        Sanctum::actingAs($client);
        $this->postJson("/api/client/requests/{$request->id}/messages", [
            'body' => 'Bonjour, êtes-vous disponible demain ?',
        ])->assertCreated();

        Sanctum::actingAs($artisan);
        $this->getJson("/api/artisan/requests/{$request->id}/messages")
            ->assertOk()
            ->assertJsonCount(1, 'messages')
            ->assertJsonPath('messages.0.is_read', true);

        Sanctum::actingAs($outsider);
        $this->getJson("/api/client/requests/{$request->id}/messages")->assertNotFound();
        $this->postJson("/api/client/requests/{$request->id}/messages", [
            'body' => 'Intrusion',
        ])->assertNotFound();

        Sanctum::actingAs($admin);
        $this->getJson("/api/admin/requests/{$request->id}/messages")->assertNotFound();
        $this->getJson("/api/client/requests/{$request->id}/messages")->assertForbidden();
    }

    public function test_attachment_from_another_conversation_is_not_exposed(): void
    {
        Storage::fake('local');

        [$client, $artisan, $profile, $service] = $this->seedParty();
        [$otherClient, $otherArtisan, $otherProfile, $otherService] = $this->seedParty('b');

        $first = ServiceRequest::query()->create([
            'client_id' => $client->id,
            'artisan_id' => $artisan->id,
            'service_id' => $service->id,
            'title' => 'Demande A',
            'description' => 'A',
            'city' => 'Cotonou',
            'client_name_snapshot' => 'A',
            'client_email_snapshot' => $client->email,
        ]);

        $second = ServiceRequest::query()->create([
            'client_id' => $otherClient->id,
            'artisan_id' => $otherArtisan->id,
            'service_id' => $otherService->id,
            'title' => 'Demande B',
            'description' => 'B',
            'city' => 'Porto-Novo',
            'client_name_snapshot' => 'B',
            'client_email_snapshot' => $otherClient->email,
        ]);

        Sanctum::actingAs($otherClient);
        $this->post("/api/client/requests/{$second->id}/messages", [
            'body' => 'Photo confidentielle',
            'attachment' => UploadedFile::fake()->image('secret.jpg'),
        ])->assertCreated();

        $secret = RequestMessage::query()->where('service_request_id', $second->id)->firstOrFail();

        Sanctum::actingAs($client);
        $this->get("/api/client/requests/{$first->id}/messages/{$secret->id}/attachment")->assertNotFound();
        $this->get("/api/client/requests/{$second->id}/messages/{$secret->id}/attachment")->assertNotFound();
    }

    public function test_participants_can_exchange_text_image_audio_and_document(): void
    {
        Storage::fake('local');

        [$client, $artisan, $profile, $service] = $this->seedParty();
        $request = ServiceRequest::query()->create([
            'client_id' => $client->id,
            'artisan_id' => $artisan->id,
            'service_id' => $service->id,
            'title' => 'Fuite salle de bain',
            'description' => 'Fuite',
            'city' => 'Cotonou',
            'client_name_snapshot' => 'Client Test',
            'client_email_snapshot' => $client->email,
        ]);

        Sanctum::actingAs($client);
        $this->post("/api/client/requests/{$request->id}/messages", [
            'body' => 'Bonjour',
        ])->assertCreated()->assertJsonPath('message.body', 'Bonjour');

        $this->post("/api/client/requests/{$request->id}/messages", [
            'attachment' => UploadedFile::fake()->image('photo.jpg', 40, 40),
        ])->assertCreated()->assertJsonPath('message.attachment.kind', 'image');

        $this->post("/api/client/requests/{$request->id}/messages", [
            'attachment' => UploadedFile::fake()->create('voix.webm', 40, 'audio/webm'),
        ])->assertCreated()->assertJsonPath('message.attachment.kind', 'audio');

        $this->post("/api/client/requests/{$request->id}/messages", [
            'attachment' => UploadedFile::fake()->create('devis.pdf', 40, 'application/pdf'),
        ])->assertCreated()->assertJsonPath('message.attachment.kind', 'file');

        Sanctum::actingAs($artisan);
        $list = $this->getJson("/api/artisan/requests/{$request->id}/messages")
            ->assertOk()
            ->assertJsonCount(4, 'messages');

        $audioId = collect($list->json('messages'))->firstWhere('attachment.kind', 'audio')['id'];
        $this->get("/api/artisan/requests/{$request->id}/messages/{$audioId}/attachment")->assertOk();

        $this->post("/api/artisan/requests/{$request->id}/messages", [
            'body' => 'Bien reçu',
            'attachment' => UploadedFile::fake()->image('reponse.png', 20, 20),
        ])->assertCreated();

        Sanctum::actingAs($client);
        $this->getJson("/api/client/requests/{$request->id}/messages")
            ->assertOk()
            ->assertJsonCount(5, 'messages');
    }

    public function test_participants_can_exchange_image_audio_and_document(): void
    {
        Storage::fake('local');

        [$client, $artisan, $profile, $service] = $this->seedParty();

        $request = ServiceRequest::query()->create([
            'client_id' => $client->id,
            'artisan_id' => $artisan->id,
            'service_id' => $service->id,
            'title' => 'Fuite salle de bain',
            'description' => 'Photo et vocal',
            'city' => 'Cotonou',
            'client_name_snapshot' => 'Client Test',
            'client_email_snapshot' => $client->email,
        ]);

        Sanctum::actingAs($client);
        $this->post("/api/client/requests/{$request->id}/messages", [
            'attachment' => UploadedFile::fake()->image('fuite.jpg'),
        ])->assertCreated()->assertJsonPath('message.attachment.kind', 'image');

        Sanctum::actingAs($artisan);
        $this->post("/api/artisan/requests/{$request->id}/messages", [
            'attachment' => UploadedFile::fake()->create('reponse.webm', 40, 'audio/webm'),
        ])->assertCreated()->assertJsonPath('message.attachment.kind', 'audio');

        Sanctum::actingAs($client);
        $this->post("/api/client/requests/{$request->id}/messages", [
            'attachment' => UploadedFile::fake()->create('devis.pdf', 60, 'application/pdf'),
        ])->assertCreated()->assertJsonPath('message.attachment.kind', 'file');

        $this->getJson("/api/client/requests/{$request->id}/messages")
            ->assertOk()
            ->assertJsonCount(3, 'messages');

        $audio = RequestMessage::query()->where('attachment_kind', 'audio')->firstOrFail();
        $this->get("/api/client/requests/{$request->id}/messages/{$audio->id}/attachment")->assertOk();
        $this->get("/api/artisan/requests/{$request->id}/messages/{$audio->id}/attachment")->assertOk();
    }

    /**
     * @return array{0: User, 1: User, 2: ArtisanProfile, 3: Service}
     */
    private function seedParty(string $suffix = 'a'): array
    {
        $client = $this->makeUser(UserRole::Client, "client-{$suffix}@procheartisan.test");
        $artisan = $this->makeUser(UserRole::Artisan, "artisan-{$suffix}@procheartisan.test");

        $category = Category::query()->create([
            'name' => 'Électricité '.$suffix,
            'slug' => 'electricite-'.$suffix,
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $service = Service::query()->create([
            'category_id' => $category->id,
            'name' => 'Dépannage '.$suffix,
            'slug' => 'depannage-'.$suffix,
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $profile = ArtisanProfile::query()->create([
            'user_id' => $artisan->id,
            'category_id' => $category->id,
            'display_name' => 'Atelier '.$suffix,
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

        return [$client, $artisan, $profile, $service];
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
