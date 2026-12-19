<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Experience extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'position_id',
        'position_en',
        'organization',
        'start_date',
        'end_date',
        'is_current',
        'description_id',
        'description_en',
        'responsibilities_id',
        'responsibilities_en',
        'technologies',
        'sort_order',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'is_current' => 'boolean',
            'responsibilities_id' => 'array',
            'responsibilities_en' => 'array',
            'technologies' => 'array',
            'is_published' => 'boolean',
        ];
    }
}
