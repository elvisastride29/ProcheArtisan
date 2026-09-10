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
        Schema::dropIfExists('service_requests');

        Schema::create('service_requests', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->unsignedBigInteger('client_id');
            $table->unsignedBigInteger('artisan_id');
            $table->unsignedBigInteger('service_id');
            $table->string('title', 180);
            $table->text('description');
            $table->string('city', 120);
            $table->string('district', 120)->nullable();
            $table->date('preferred_date')->nullable();
            $table->time('preferred_time')->nullable();
            $table->json('photo_paths')->nullable();
            $table->string('client_name_snapshot', 200);
            $table->string('client_phone_snapshot', 30)->nullable();
            $table->string('client_email_snapshot', 255);
            $table->string('status', 20)->default('pending');
            $table->string('cancellation_reason', 500)->nullable();
            $table->string('rejection_reason', 500)->nullable();
            $table->timestamp('accepted_at')->nullable();
            $table->timestamp('rejected_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();

            $table->index(['client_id', 'created_at'], 'service_requests_client_created_index');
            $table->index(['artisan_id', 'status', 'created_at'], 'service_requests_artisan_status_created_index');
            $table->index(['status', 'created_at'], 'service_requests_status_created_index');
            $table->index('service_id', 'service_requests_service_id_index');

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

            $table->foreign('service_id')
                ->references('id')
                ->on('services')
                ->restrictOnDelete()
                ->cascadeOnUpdate();
        });

        DB::statement("ALTER TABLE `service_requests` ADD CONSTRAINT `service_requests_status_check` CHECK (`status` IN ('pending','accepted','rejected','completed','cancelled'))");
        DB::statement('ALTER TABLE `service_requests` ADD CONSTRAINT `service_requests_client_artisan_distinct_check` CHECK (`client_id` <> `artisan_id`)');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('service_requests');
    }
};
