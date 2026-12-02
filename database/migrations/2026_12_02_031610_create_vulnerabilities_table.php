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
        Schema::create('vulnerabilities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('scan_job_id')->constrained()->cascadeOnDelete();
            $table->foreignId('target_id')->constrained()->cascadeOnDelete();
            $table->string('fingerprint', 64)->unique();
            $table->string('title');
            $table->string('owasp_category')->nullable();
            $table->unsignedSmallInteger('cwe_id')->nullable();
            $table->string('severity')->index();
            $table->string('status')->default('open')->index();
            $table->text('url');
            $table->string('parameter')->nullable();
            $table->text('attack_payload')->nullable();
            $table->text('evidence_request')->nullable();
            $table->text('evidence_response')->nullable();
            $table->text('remediation_recommendation')->nullable();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            // SQLite does not auto-index foreign-key columns (MySQL/InnoDB does).
            $table->index('scan_job_id');
            $table->index('target_id');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vulnerabilities');
    }
};
