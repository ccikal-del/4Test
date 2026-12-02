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
        Schema::create('reports', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('scope_type');
            $table->foreignId('target_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('scan_job_id')->nullable()->constrained()->nullOnDelete();
            $table->string('format');
            $table->string('file_path');
            $table->foreignId('generated_by')->constrained('users');
            $table->text('executive_summary')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};
