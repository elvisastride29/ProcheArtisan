<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('service_requests', function (Blueprint $table): void {
            if (! Schema::hasColumn('service_requests', 'moderation_status')) {
                $table->string('moderation_status', 20)->default('approved')->after('status');
            }
            if (! Schema::hasColumn('service_requests', 'moderation_rejection_reason')) {
                $table->string('moderation_rejection_reason', 500)->nullable()->after('moderation_status');
            }
            if (! Schema::hasColumn('service_requests', 'moderated_at')) {
                $table->timestamp('moderated_at')->nullable()->after('moderation_rejection_reason');
            }
            if (! Schema::hasColumn('service_requests', 'moderated_by')) {
                $table->unsignedBigInteger('moderated_by')->nullable()->after('moderated_at');
            }
            if (! Schema::hasColumn('service_requests', 'premium_exclusive_until')) {
                $table->timestamp('premium_exclusive_until')->nullable()->after('moderated_by');
            }
            if (! Schema::hasColumn('service_requests', 'general_notified_at')) {
                $table->timestamp('general_notified_at')->nullable()->after('premium_exclusive_until');
            }
        });

        if (! $this->indexExists('service_requests', 'service_requests_moderation_listing_index')) {
            Schema::table('service_requests', function (Blueprint $table): void {
                $table->index(
                    ['visibility', 'moderation_status', 'status', 'artisan_id'],
                    'service_requests_moderation_listing_index',
                );
            });
        }

        if (Schema::getConnection()->getDriverName() === 'mysql') {
            if (! $this->foreignExists('service_requests', 'service_requests_moderated_by_foreign')) {
                Schema::table('service_requests', function (Blueprint $table): void {
                    $table->foreign('moderated_by')
                        ->references('id')
                        ->on('users')
                        ->nullOnDelete();
                });
            }

            $this->dropCheck('service_requests', 'service_requests_moderation_status_check');
            DB::statement("ALTER TABLE `service_requests` ADD CONSTRAINT `service_requests_moderation_status_check` CHECK (`moderation_status` IN ('pending','approved','rejected'))");

            $this->dropCheck('request_events', 'request_events_event_type_check');
            DB::statement("ALTER TABLE `request_events` ADD CONSTRAINT `request_events_event_type_check` CHECK (`event_type` IN ('created','accepted','rejected','cancelled','completed','interested','moderation_approved','moderation_rejected'))");
        }
    }

    public function down(): void
    {
        $driver = Schema::getConnection()->getDriverName();

        if ($driver === 'mysql') {
            $this->dropCheck('service_requests', 'service_requests_moderation_status_check');
            $this->dropCheck('request_events', 'request_events_event_type_check');
            DB::statement("ALTER TABLE `request_events` ADD CONSTRAINT `request_events_event_type_check` CHECK (`event_type` IN ('created','accepted','rejected','cancelled','completed','interested'))");
        }

        Schema::table('service_requests', function (Blueprint $table): void {
            if ($this->indexExists('service_requests', 'service_requests_moderation_listing_index')) {
                $table->dropIndex('service_requests_moderation_listing_index');
            }
            if ($this->foreignExists('service_requests', 'service_requests_moderated_by_foreign')) {
                $table->dropForeign('service_requests_moderated_by_foreign');
            }
            $columns = collect([
                'moderation_status',
                'moderation_rejection_reason',
                'moderated_at',
                'moderated_by',
                'premium_exclusive_until',
                'general_notified_at',
            ])->filter(fn (string $column) => Schema::hasColumn('service_requests', $column))->all();

            if ($columns !== []) {
                $table->dropColumn($columns);
            }
        });
    }

    private function dropCheck(string $table, string $constraint): void
    {
        try {
            DB::statement("ALTER TABLE `{$table}` DROP CHECK `{$constraint}`");
        } catch (\Throwable) {
            // Constraint may not exist on a fresh or partially migrated database.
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

    private function foreignExists(string $table, string $name): bool
    {
        if (Schema::getConnection()->getDriverName() !== 'mysql') {
            return Schema::hasColumn($table, 'moderated_by') && $name === 'service_requests_moderated_by_foreign'
                ? false
                : false;
        }

        $database = Schema::getConnection()->getDatabaseName();
        $found = DB::selectOne(
            'SELECT CONSTRAINT_NAME FROM information_schema.TABLE_CONSTRAINTS
             WHERE CONSTRAINT_SCHEMA = ? AND TABLE_NAME = ? AND CONSTRAINT_NAME = ? AND CONSTRAINT_TYPE = ?',
            [$database, $table, $name, 'FOREIGN KEY'],
        );

        return $found !== null;
    }
};
