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
        Schema::create('targets', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            // At least one of target_url / api_spec_url is enforced at the request-validation level.
            $table->string('target_url')->nullable();
            $table->string('api_spec_url')->nullable();
            $table->string('target_type');
            $table->string('environment');
            $table->boolean('is_verified')->default(false);
            $table->string('verification_token')->nullable();
            $table->text('allowlist_note')->nullable();
            $table->foreignId('created_by')->constrained('users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('targets');
    }
};
