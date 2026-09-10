<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('achievements', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->unsignedBigInteger('artisan_profile_id');
            $table->unsignedBigInteger('service_id')->nullable();
            $table->string('title', 180);
            $table->text('description')->nullable();
            $table->string('image_path', 255);
            $table->date('completed_on')->nullable();
            $table->string('publication_status', 20)->default('draft');
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();

            $table->index(
                ['artisan_profile_id', 'publication_status'],
                'achievements_artisan_profile_id_publication_status_index'
            );

            $table->foreign('artisan_profile_id')
                ->references('id')
                ->on('artisan_profiles')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();

            $table->foreign('service_id')
                ->references('id')
                ->on('services')
                ->nullOnDelete()
                ->cascadeOnUpdate();
        });

        DB::statement("ALTER TABLE `achievements` ADD CONSTRAINT `achievements_publication_status_check` CHECK (`publication_status` IN ('draft','published'))");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('achievements');
    }
};
