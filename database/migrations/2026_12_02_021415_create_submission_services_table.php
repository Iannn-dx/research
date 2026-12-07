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
        Schema::create('submission_services', function (Blueprint $table) {
            $table->id();
            $table->foreignId('feedback_submissions_id')->constrained('feedback_submissions')->cascadeOnDelete();
            $table->foreignId('service_type_id')->constrained('service_types')->restrictOnDelete();
            $table->text('other_details')->nullable();

            $table->unique(['feedback_submissions_id', 'service_type_id']);
            $table->index('service_type_id');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('submission_services');
    }
};
