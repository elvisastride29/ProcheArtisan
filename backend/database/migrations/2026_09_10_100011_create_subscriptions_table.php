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
     * Same MySQL 8.4 limitation as locations: a STORED generated column
     * cannot sit on a foreign-key column. Unique functional index instead.
     */
    public function up(): void
    {
        Schema::create('subscriptions', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->unsignedBigInteger('artisan_id');
            $table->unsignedBigInteger('subscription_plan_id');
            $table->string('status', 20)->default('pending');
            $table->timestamp('starts_at')->nullable();
            $table->timestamp('ends_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();

            $table->index(['artisan_id', 'status'], 'subscriptions_artisan_id_status_index');
            $table->index(['status', 'ends_at'], 'subscriptions_status_ends_at_index');

            $table->foreign('artisan_id')
                ->references('id')
                ->on('users')
                ->restrictOnDelete()
                ->restrictOnUpdate();

            $table->foreign('subscription_plan_id')
                ->references('id')
                ->on('subscription_plans')
                ->restrictOnDelete()
                ->cascadeOnUpdate();
        });

        DB::statement('ALTER TABLE `subscriptions` ADD UNIQUE INDEX `subscriptions_one_active_unique` ((IF(`status` = \'active\', `artisan_id`, NULL)))');
        DB::statement("ALTER TABLE `subscriptions` ADD CONSTRAINT `subscriptions_status_check` CHECK (`status` IN ('pending','active','expired','cancelled'))");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subscriptions');
    }
};
