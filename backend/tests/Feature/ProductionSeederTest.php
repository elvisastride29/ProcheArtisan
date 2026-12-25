<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Category;
use App\Models\Setting;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\ProductionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ProductionSeederTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    private function configureAdmin(string $password = 'un-mot-de-passe-long'): void
    {
        config(['procheartisan.admin.email' => 'chef@example.com', 'procheartisan.admin.password' => $password]);
    }

    public function test_it_creates_one_admin_and_no_demo_account(): void
    {
        $this->configureAdmin();
        $this->seed(ProductionSeeder::class);

        $this->assertSame(['chef@example.com'], User::query()->pluck('email')->all());
        $this->assertSame(UserRole::Admin, User::query()->first()->role);
        $this->assertTrue(Category::query()->exists());
    }

    public function test_a_restart_keeps_changes_made_in_the_admin(): void
    {
        $this->configureAdmin();
        $this->seed(ProductionSeeder::class);

        Setting::query()->where('key', 'platform.contact_email')->update(['value' => 'aide@example.com']);
        Category::query()->where('slug', 'plomberie')->update(['is_active' => false]);
        User::query()->first()->update(['password' => 'nouveau-mot-de-passe']);

        $this->seed(ProductionSeeder::class);

        $this->assertSame('aide@example.com', Setting::query()->where('key', 'platform.contact_email')->value('value'));
        $this->assertFalse((bool) Category::query()->where('slug', 'plomberie')->value('is_active'));
        $this->assertTrue(Hash::check('nouveau-mot-de-passe', User::query()->first()->password));
        $this->assertSame(1, User::query()->count());
    }

    public function test_a_short_password_creates_no_admin(): void
    {
        $this->configureAdmin('password');
        $this->seed(ProductionSeeder::class);

        $this->assertSame(0, User::query()->count());
    }

    public function test_the_default_seeder_adds_no_demo_data_in_production(): void
    {
        $this->app['env'] = 'production';
        $this->configureAdmin();

        (new DatabaseSeeder)->setContainer($this->app)->__invoke();

        $this->assertSame(1, User::query()->count());
    }
}
