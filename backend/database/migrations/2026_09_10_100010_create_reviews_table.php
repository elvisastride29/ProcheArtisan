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
        Schema::create('reviews', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->unsignedBigInteger('service_request_id');
            $table->unsignedBigInteger('client_id');
            $table->unsignedBigInteger('artisan_id');
            $table->unsignedTinyInteger('rating');
            $table->string('comment', 500)->nullable();
            $table->string('moderation_status', 20)->default('published');
            $table->timestamp('moderated_at')->nullable();
            $table->unsignedBigInteger('moderated_by')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();

            $table->unique('service_request_id', 'reviews_service_request_id_unique');
            $table->index(
                ['artisan_id', 'moderation_status', 'created_at'],
                'reviews_artisan_id_moderation_status_created_at_index'
            );
            $table->index(['client_id', 'created_at'], 'reviews_client_id_created_at_index');

            $table->foreign('service_request_id')
                ->references('id')
                ->on('service_requests')
                ->restrictOnDelete()
                ->cascadeOnUpdate();

            $table->foreign('client_id')
                ->references('id')
                ->on('users')
                ->restrictOnDelete()
                ->restrictOnUpdate();

            $table->foreign('artisan_id')
                ->references('id')
                ->on('users')
                ->restrictOnDelete()
                ->restrictOnUpdate();

            $table->foreign('moderated_by')
                ->references('id')
                ->on('users')
                ->nullOnDelete()
                ->cascadeOnUpdate();
        });

        DB::statement('ALTER TABLE `reviews` ADD CONSTRAINT `reviews_rating_check` CHECK (`rating` BETWEEN 1 AND 5)');
        DB::statement("ALTER TABLE `reviews` ADD CONSTRAINT `reviews_moderation_status_check` CHECK (`moderation_status` IN ('published','hidden'))");
        DB::statement('ALTER TABLE `reviews` ADD CONSTRAINT `reviews_client_artisan_distinct_check` CHECK (`client_id` <> `artisan_id`)');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reviews');
    }
};
