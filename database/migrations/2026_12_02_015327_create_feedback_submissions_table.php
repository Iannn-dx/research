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
        Schema::create('feedback_submissions', function (Blueprint $table) {
            $table->id();
            // profile
            $table->string('client_name');
            $table->unsignedTinyInteger('age')->nullable();
            $table->string('sex', 32);
            // type of client 
            $table->string('client_type');
            $table->string('client_type_other')->nullable();
            $table->unsignedSmallInteger('group_member_count')->nullable();
            // institution
            $table->string('institution_school')->nullable();
            // consent and privacy
            $table->text('comments')->nullable();
            $table->string('privacy_consent')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('feedback_submissions');
    }
};
