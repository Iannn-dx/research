<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SatisfactionRating extends Model
{
    //
    protected $fillable = [
        'feedback_submissions_id',
        'satisfaction_criterion_id',
    ];

    protected function casts(): array{
        return [
            'rating' => 'integer'
        ];
    }

    public function submission(): BelongsTo{
        return $this->belongsTo(FeedbackSubmission::class, 'feedback_submissions_id');
    }

    public function criterion(): BelongsTo{
        return $this->belongsTo(SatisfactionCriterion::class, 'satisfaction_criterion_id');
    }
}
