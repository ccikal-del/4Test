<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('scan_profiles', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->string('zap_scan_policy');
            $table->boolean('spider_enabled')->default(true);
            $table->boolean('active_scan_enabled')->default(true);
            $table->unsignedSmallInteger('max_duration_minutes')->default(60);
            $table->json('owasp_focus')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('scan_profiles');
    }
};
