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
        Schema::create('artisan_profiles', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->unsignedBigInteger('category_id');
            $table->string('display_name', 150);
            $table->string('photo_path', 255)->nullable();
            $table->text('description')->nullable();
            $table->unsignedTinyInteger('years_of_experience')->nullable();
            $table->json('specialties')->nullable();
            $table->string('contact_phone', 30)->nullable();
            $table->string('verification_status', 20)->default('pending');
            $table->string('rejection_reason', 500)->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->decimal('rating_average', 3, 2)->default('0.00');
            $table->unsignedInteger('reviews_count')->default(0);
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();

            $table->unique('user_id', 'artisan_profiles_user_id_unique');
            $table->index('category_id', 'artisan_profiles_category_id_index');
            $table->index(
                ['verification_status', 'category_id', 'rating_average'],
                'artisan_profiles_search_index'
            );

            $table->foreign('user_id')
                ->references('id')
                ->on('users')
                ->restrictOnDelete()
                ->cascadeOnUpdate();

            $table->foreign('category_id')
                ->references('id')
                ->on('categories')
                ->restrictOnDelete()
                ->cascadeOnUpdate();
        });

        DB::statement("ALTER TABLE `artisan_profiles` ADD CONSTRAINT `artisan_profiles_verification_status_check` CHECK (`verification_status` IN ('pending','verified','rejected','suspended'))");
        DB::statement('ALTER TABLE `artisan_profiles` ADD CONSTRAINT `artisan_profiles_rating_average_check` CHECK (`rating_average` BETWEEN 0 AND 5)');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('artisan_profiles');
    }
};
