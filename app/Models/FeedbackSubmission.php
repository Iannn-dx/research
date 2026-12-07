<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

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
}
