<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * MySQL 8.4 refuses a STORED generated column on a foreign-key column
     * (error 1215). A unique functional index provides the same rule:
     * at most one primary location per artisan_profile_id.
     */
    public function up(): void
    {
        Schema::dropIfExists('locations');

        Schema::create('locations', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->unsignedBigInteger('artisan_profile_id');
            $table->string('city', 120);
            $table->string('district', 120)->nullable();
            $table->boolean('is_primary')->default(false);
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();

            $table->index(['artisan_profile_id', 'is_primary'], 'locations_artisan_profile_id_is_primary_index');
            $table->index('city', 'locations_city_index');

            $table->foreign('artisan_profile_id')
                ->references('id')
                ->on('artisan_profiles')
                ->cascadeOnDelete()
                ->restrictOnUpdate();
        });

        DB::statement('ALTER TABLE `locations` ADD UNIQUE INDEX `locations_one_primary_unique` ((IF(`is_primary` = 1, `artisan_profile_id`, NULL)))');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('locations');
    }
};
