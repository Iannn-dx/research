<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SubmissionServices extends Model
{
    //
    protected $fillable = [
        'feedback_submissions_id',
        'service_type_id',
        'other_details'
    ];
}
