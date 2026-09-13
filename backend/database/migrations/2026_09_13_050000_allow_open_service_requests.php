<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $driver = Schema::getConnection()->getDriverName();

        if ($driver === 'mysql') {
            DB::statement('ALTER TABLE `service_requests` DROP CHECK `service_requests_client_artisan_distinct_check`');
            DB::statement('ALTER TABLE `service_requests` MODIFY `artisan_id` BIGINT UNSIGNED NULL');
        }

        Schema::table('service_requests', function (Blueprint $table): void {
            if (! Schema::hasColumn('service_requests', 'visibility')) {
                $table->string('visibility', 20)->default('direct')->after('service_id');
            }
        });

        if (! $this->indexExists('service_requests', 'service_requests_open_listing_index')) {
            Schema::table('service_requests', function (Blueprint $table): void {
                $table->index(['visibility', 'status', 'artisan_id'], 'service_requests_open_listing_index');
            });
        }

        if ($driver === 'mysql') {
            DB::statement('ALTER TABLE `service_requests` ADD CONSTRAINT `service_requests_client_artisan_distinct_check` CHECK (`artisan_id` IS NULL OR `client_id` <> `artisan_id`)');
            DB::statement("ALTER TABLE `service_requests` ADD CONSTRAINT `service_requests_visibility_check` CHECK (`visibility` IN ('direct','open'))");
            DB::statement('ALTER TABLE `request_events` DROP CHECK `request_events_event_type_check`');
            DB::statement("ALTER TABLE `request_events` ADD CONSTRAINT `request_events_event_type_check` CHECK (`event_type` IN ('created','accepted','rejected','cancelled','completed','interested'))");
        }

        Schema::create('request_interests', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('service_request_id');
            $table->unsignedBigInteger('artisan_id');
            $table->string('message', 2000)->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->unique(['service_request_id', 'artisan_id'], 'request_interests_unique');
            $table->foreign('service_request_id')->references('id')->on('service_requests')->cascadeOnDelete();
            $table->foreign('artisan_id')->references('id')->on('users')->restrictOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('request_interests');

        $driver = Schema::getConnection()->getDriverName();

        if ($driver === 'mysql') {
            DB::statement('ALTER TABLE `service_requests` DROP CHECK `service_requests_visibility_check`');
            DB::statement('ALTER TABLE `service_requests` DROP CHECK `service_requests_client_artisan_distinct_check`');
            DB::statement('ALTER TABLE `request_events` DROP CHECK `request_events_event_type_check`');
        }

        Schema::table('service_requests', function (Blueprint $table): void {
            $table->dropIndex('service_requests_open_listing_index');
            $table->dropColumn('visibility');
        });

        if ($driver === 'mysql') {
            DB::statement('ALTER TABLE `service_requests` MODIFY `artisan_id` BIGINT UNSIGNED NOT NULL');
            DB::statement('ALTER TABLE `service_requests` ADD CONSTRAINT `service_requests_client_artisan_distinct_check` CHECK (`client_id` <> `artisan_id`)');
            DB::statement("ALTER TABLE `request_events` ADD CONSTRAINT `request_events_event_type_check` CHECK (`event_type` IN ('created','accepted','rejected','cancelled','completed'))");
        }
    }

    private function indexExists(string $table, string $index): bool
    {
        $driver = Schema::getConnection()->getDriverName();

        if ($driver === 'sqlite') {
            $indexes = Schema::getConnection()->select("PRAGMA index_list('{$table}')");

            return collect($indexes)->contains(fn ($row) => ($row->name ?? '') === $index);
        }

        return Schema::hasIndex($table, $index);
    }
};
