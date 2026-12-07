
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('satisfaction_ratings', function (Blueprint $table) {
            $table->id();

            $table->foreignId('feedback_submissions_id')
                ->constrained('feedback_submissions')
                ->cascadeOnDelete();

            $table->foreignId('satisfaction_criterion_id')
                ->constrained('satisfaction_criteria')
                ->restrictOnDelete();

            $table->unsignedTinyInteger('rating');

            $table->unique([
                'feedback_submissions_id',
                'satisfaction_criterion_id'
            ]);

            $table->timestamps();
        });

        // Add PostgreSQL CHECK constraint AFTER table creation
        DB::statement("
            ALTER TABLE satisfaction_ratings
            ADD CONSTRAINT satisfaction_ratings_rating_check
            CHECK (rating BETWEEN 1 AND 5)
        ");
    }

    public function down(): void
    {
        Schema::dropIfExists('satisfaction_ratings');
    }
};
