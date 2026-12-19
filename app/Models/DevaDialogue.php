<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DevaDialogue extends Model
{
    protected $fillable = [
        'key',
        'context',
        'text_id',
        'text_en',
        'state',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }
}
