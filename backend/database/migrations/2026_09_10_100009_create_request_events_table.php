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
        Schema::create('request_events', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->unsignedBigInteger('service_request_id');
            $table->unsignedBigInteger('actor_user_id')->nullable();
            $table->string('event_type', 40);
            $table->string('comment', 500)->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['service_request_id', 'created_at'], 'request_events_service_request_id_created_at_index');

            $table->foreign('service_request_id')
                ->references('id')
                ->on('service_requests')
                ->restrictOnDelete()
                ->cascadeOnUpdate();

            $table->foreign('actor_user_id')
                ->references('id')
                ->on('users')
                ->restrictOnDelete()
                ->cascadeOnUpdate();
        });

        DB::statement("ALTER TABLE `request_events` ADD CONSTRAINT `request_events_event_type_check` CHECK (`event_type` IN ('created','accepted','rejected','cancelled','completed'))");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('request_events');
    }
};
