<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('service_requests', function (Blueprint $table) {
            $table->string('voice_path', 255)->nullable()->after('photo_paths');
            $table->string('voice_original_name', 255)->nullable()->after('voice_path');
            $table->string('voice_mime', 120)->nullable()->after('voice_original_name');
            $table->unsignedInteger('voice_size')->nullable()->after('voice_mime');
        });
    }

    public function down(): void
    {
        Schema::table('service_requests', function (Blueprint $table) {
            $table->dropColumn(['voice_path', 'voice_original_name', 'voice_mime', 'voice_size']);
        });
    }
};
