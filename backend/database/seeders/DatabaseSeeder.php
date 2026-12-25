<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // En production, jamais de comptes ni de données de démonstration.
        if (app()->isProduction()) {
            $this->call(ProductionSeeder::class);

            return;
        }

        $this->call([
            SettingsSeeder::class,
            AdminUserSeeder::class,
            CatalogSeeder::class,
            SubscriptionPlanSeeder::class,
            DemoDataSeeder::class,
            OpenRequestDemoSeeder::class,
        ]);
    }
}
