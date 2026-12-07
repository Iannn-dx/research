<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceTypes extends Model
{
    //
    protected $fillable = [
        'code',
        'label',
        'description',
    ];

    protected function casts(): array {
        return [
            'is_active' => 'boolean'
        ];
    }
}
