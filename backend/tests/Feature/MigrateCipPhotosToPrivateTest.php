<?php

namespace Tests\Feature;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\UserRole;
use App\Models\ArtisanProfile;
use App\Models\User;
use App\Support\ArtisanIdentityMedia;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class MigrateCipPhotosToPrivateTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    public function test_command_moves_public_cip_to_private_and_removes_public_copy(): void
    {
        Storage::fake('public');
        Storage::fake('local');

        $path = 'artisans/cip/demo-migrate.jpg';
        Storage::disk('public')->put($path, 'cip-bytes');

        $user = User::query()->create([
            'role' => UserRole::Artisan,
            'account_status' => AccountStatus::Active,
            'first_name' => 'Afi',
            'last_name' => 'Cip',
            'email' => 'cip-migrate@procheartisan.test',
            'password' => 'password',
            'email_verified_at' => now(),
        ]);

        $profile = ArtisanProfile::query()->create([
            'user_id' => $user->id,
            'display_name' => 'Atelier CIP',
            'verification_status' => ArtisanVerificationStatus::Pending,
            'cip_photo_path' => $path,
            'rating_average' => 0,
            'reviews_count' => 0,
        ]);

        $this->artisan('artisans:migrate-cip-to-private')
            ->assertSuccessful();

        $this->assertTrue(Storage::disk('local')->exists($path));
        $this->assertFalse(Storage::disk('public')->exists($path));
        $this->assertTrue(ArtisanIdentityMedia::exists($profile->fresh()->cip_photo_path));
    }

    public function test_dry_run_does_not_move_files(): void
    {
        Storage::fake('public');
        Storage::fake('local');

        $path = 'artisans/cip/demo-dry.jpg';
        Storage::disk('public')->put($path, 'cip-bytes');

        $user = User::query()->create([
            'role' => UserRole::Artisan,
            'account_status' => AccountStatus::Active,
            'first_name' => 'Dry',
            'last_name' => 'Run',
            'email' => 'cip-dry@procheartisan.test',
            'password' => 'password',
            'email_verified_at' => now(),
        ]);

        ArtisanProfile::query()->create([
            'user_id' => $user->id,
            'display_name' => 'Dry CIP',
            'verification_status' => ArtisanVerificationStatus::Pending,
            'cip_photo_path' => $path,
            'rating_average' => 0,
            'reviews_count' => 0,
        ]);

        $this->artisan('artisans:migrate-cip-to-private', ['--dry-run' => true])
            ->assertSuccessful();

        $this->assertTrue(Storage::disk('public')->exists($path));
        $this->assertFalse(Storage::disk('local')->exists($path));
    }
}
