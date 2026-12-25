<?php

namespace Database\Seeders;

use App\Support\PlanCatalog;
use Illuminate\Database\Seeder;

class SubscriptionPlanSeeder extends Seeder
{
    public function run(): void
    {
        PlanCatalog::sync();
    }
}
