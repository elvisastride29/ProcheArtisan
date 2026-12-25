<?php

use App\Support\PlanCatalog;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        PlanCatalog::sync();
        PlanCatalog::assignFreeToArtisansWithoutPlan();
    }

    public function down(): void
    {
        //
    }
};
