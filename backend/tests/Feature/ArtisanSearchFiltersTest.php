<?php

namespace Tests\Feature;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\UserRole;
use App\Models\ArtisanProfile;
use App\Models\Category;
use App\Models\Location;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ArtisanSearchFiltersTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    public function test_public_search_combines_category_city_and_online_filters(): void
    {
        $plomberie = $this->makeCategory('Plomberie', 'plomberie-search');
        $peinture = $this->makeCategory('Peinture', 'peinture-search');

        $onlinePlumber = $this->makeVisibleArtisan('Plombier Cotonou', $plomberie, 'Cotonou', now());
        $this->makeVisibleArtisan('Plombier Parakou', $plomberie, 'Parakou', now()->subHour());
        $this->makeVisibleArtisan('Peintre Cotonou', $peinture, 'Cotonou', now());

        $this->getJson('/api/artisans?category_id='.$plomberie->id.'&city=Cotonou&online=1')
            ->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('artisans.0.id', $onlinePlumber->id)
            ->assertJsonPath('artisans.0.is_online', true);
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

    private function makeVisibleArtisan(string $displayName, Category $category, string $city, $lastSeen): ArtisanProfile
    {
        $user = User::query()->create([
            'role' => UserRole::Artisan,
            'account_status' => AccountStatus::Active,
            'first_name' => 'Test',
            'last_name' => $displayName,
            'email' => strtolower(str_replace(' ', '-', $displayName)).'@procheartisan.test',
            'password' => 'password',
            'last_seen_at' => $lastSeen,
        ]);

        $profile = ArtisanProfile::query()->create([
            'user_id' => $user->id,
            'category_id' => $category->id,
            'display_name' => $displayName,
            'verification_status' => ArtisanVerificationStatus::Verified,
            'verified_at' => now(),
            'rating_average' => 4.5,
            'reviews_count' => 1,
        ]);

        Location::query()->create([
            'artisan_profile_id' => $profile->id,
            'city' => $city,
            'district' => 'Centre',
            'is_primary' => true,
        ]);

        return $profile;
    }
}
