<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('request_messages', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->unsignedBigInteger('service_request_id');
            $table->unsignedBigInteger('sender_id');
            $table->text('body')->nullable();
            $table->string('attachment_path', 255)->nullable();
            $table->string('attachment_original_name', 255)->nullable();
            $table->string('attachment_mime', 120)->nullable();
            $table->unsignedInteger('attachment_size')->nullable();
            $table->string('attachment_kind', 20)->nullable();
            $table->timestamp('read_at')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();

            $table->index(['service_request_id', 'created_at'], 'request_messages_request_created_index');
            $table->index(
                ['service_request_id', 'sender_id', 'read_at'],
                'request_messages_unread_index'
            );

            $table->foreign('service_request_id')
                ->references('id')
                ->on('service_requests')
                ->restrictOnDelete()
                ->cascadeOnUpdate();

            $table->foreign('sender_id')
                ->references('id')
                ->on('users')
                ->restrictOnDelete()
                ->cascadeOnUpdate();
        });

        DB::statement("ALTER TABLE `request_messages` ADD CONSTRAINT `request_messages_attachment_kind_check` CHECK (`attachment_kind` IS NULL OR `attachment_kind` IN ('audio','image','file'))");
        DB::statement('ALTER TABLE `request_messages` ADD CONSTRAINT `request_messages_content_check` CHECK (`body` IS NOT NULL OR `attachment_path` IS NOT NULL)');
    }

    public function down(): void
    {
        Schema::dropIfExists('request_messages');
    }
};
