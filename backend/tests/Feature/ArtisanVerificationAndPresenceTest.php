<?php

namespace Tests\Feature;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\UserRole;
use App\Mail\ArtisanAccountVerifiedMail;
use App\Models\ArtisanProfile;
use App\Models\ArtisanService;
use App\Models\Category;
use App\Models\Location;
use App\Models\Service;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ArtisanVerificationAndPresenceTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    public function test_admin_cannot_verify_artisan_without_identity_photos(): void
    {
        [$admin, $profile] = $this->seedPendingArtisan(withPhotos: false);

        Sanctum::actingAs($admin);

        $this->postJson("/api/admin/artisans/{$profile->id}/verify")
            ->assertStatus(422)
            ->assertJsonValidationErrors(['profile']);
    }

    public function test_admin_verify_sends_email_when_dossier_is_complete(): void
    {
        Mail::fake();
        Storage::fake('public');

        [$admin, $profile] = $this->seedPendingArtisan(withPhotos: true);

        Sanctum::actingAs($admin);

        $this->postJson("/api/admin/artisans/{$profile->id}/verify")
            ->assertOk()
            ->assertJsonPath('artisan.verification_status', ArtisanVerificationStatus::Verified->value);

        Mail::assertSent(ArtisanAccountVerifiedMail::class, function (ArtisanAccountVerifiedMail $mail) use ($profile): bool {
            return $mail->hasTo($profile->user->email);
        });
    }

    public function test_heartbeat_marks_user_online(): void
    {
        $user = User::query()->create([
            'role' => UserRole::Artisan,
            'account_status' => AccountStatus::Active,
            'first_name' => 'Koffi',
            'last_name' => 'Mensah',
            'email' => 'online@procheartisan.test',
            'password' => 'password',
        ]);

        Sanctum::actingAs($user);

        $this->postJson('/api/auth/heartbeat')
            ->assertOk()
            ->assertJsonPath('is_online', true)
            ->assertJsonPath('presence_label', 'En ligne');
    }

    /**
     * @return array{0: User, 1: ArtisanProfile}
     */
    private function seedPendingArtisan(bool $withPhotos): array
    {
        $admin = User::query()->create([
            'role' => UserRole::Admin,
            'account_status' => AccountStatus::Active,
            'first_name' => 'Admin',
            'last_name' => 'PA',
            'email' => 'admin-verify@procheartisan.test',
            'password' => 'password',
        ]);

        $artisan = User::query()->create([
            'role' => UserRole::Artisan,
            'account_status' => AccountStatus::Active,
            'first_name' => 'Afi',
            'last_name' => 'Kossi',
            'email' => 'pending-artisan@procheartisan.test',
            'password' => 'password',
        ]);

        $category = Category::query()->create([
            'name' => 'Plomberie',
            'slug' => 'plomberie-test',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $service = Service::query()->create([
            'category_id' => $category->id,
            'name' => 'Fuite',
            'slug' => 'fuite-test',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $photo = $withPhotos ? UploadedFile::fake()->image('full.jpg')->store('artisans/photos', 'public') : null;
        $cip = $withPhotos ? UploadedFile::fake()->image('cip.jpg')->store('artisans/cip', 'local') : null;

        $profile = ArtisanProfile::query()->create([
            'user_id' => $artisan->id,
            'category_id' => $category->id,
            'display_name' => 'Afi Plomberie',
            'verification_status' => ArtisanVerificationStatus::Pending,
            'photo_path' => $photo,
            'cip_photo_path' => $cip,
            'rating_average' => 0,
            'reviews_count' => 0,
        ]);

        ArtisanService::query()->create([
            'artisan_profile_id' => $profile->id,
            'service_id' => $service->id,
            'is_active' => true,
        ]);

        Location::query()->create([
            'artisan_profile_id' => $profile->id,
            'city' => 'Cotonou',
            'district' => 'Akpakpa',
            'is_primary' => true,
        ]);

        return [$admin, $profile->load('user')];
    }
}
