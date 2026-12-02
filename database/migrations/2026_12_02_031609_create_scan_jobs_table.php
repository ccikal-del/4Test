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
        Schema::create('scan_jobs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('target_id')->constrained()->cascadeOnDelete();
            $table->foreignId('scan_profile_id')->constrained()->cascadeOnDelete();
            $table->string('zap_scan_id')->nullable()->index();
            $table->string('status')->default('queued')->index();
            $table->unsignedTinyInteger('progress')->default(0);
            $table->timestamp('started_at')->nullable();
            $table->timestamp('finished_at')->nullable();
            $table->unsignedInteger('summary_high')->default(0);
            $table->unsignedInteger('summary_medium')->default(0);
            $table->unsignedInteger('summary_low')->default(0);
            $table->index('scan_profile_id');
            // Timeline queries: vulnerability counts per target ordered by scan start.
            $table->index(['target_id', 'started_at']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('scan_jobs');
    }
};
