<?php

namespace Database\Seeders;

use App\Models\SubscriptionPlan;
use Illuminate\Database\Seeder;

class SubscriptionPlanSeeder extends Seeder
{
    public function run(): void
    {
        $plans = [
            [
                'name' => 'Essentiel',
                'slug' => 'essentiel',
                'description' => 'Abonnement gratuit de visibilité de base.',
                'price_amount' => '0.00',
                'currency' => 'XOF',
                'duration_days' => 30,
                'features' => ['priority_listing' => false],
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Pro',
                'slug' => 'pro',
                'description' => 'Mise en avant dans la recherche (hors paiement de prestation).',
                'price_amount' => '10000.00',
                'currency' => 'XOF',
                'duration_days' => 30,
                'features' => ['priority_listing' => true],
                'is_active' => true,
                'sort_order' => 2,
            ],
        ];

        foreach ($plans as $plan) {
            SubscriptionPlan::query()->updateOrCreate(
                ['slug' => $plan['slug']],
                $plan
            );
        }
    }
}
