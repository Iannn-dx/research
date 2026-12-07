<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SatisfactionCriterion extends Model
{
    protected $fillable = [
        'code',
        'label',
        'description',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function ratings(): HasMany
    {
        return $this->hasMany(
            SatisfactionRating::class,
            'satisfaction_criterion_id'
        );
    }
}
