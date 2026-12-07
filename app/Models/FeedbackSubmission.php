<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class FeedbackSubmission extends Model
{
    //
    protected $fillable = [
        'client_name',
        'age',
        'sex',
        'client_type',
        'client_type_other',
        'group_member_count',
        'institution_school',
        'comments',
        'privacy_content',
    ];

    public function ratings(): HasMany{
        return $this->hasMany(SatisfactionRating::class, 'feedback_submissions_id');
    }
}
