<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Certificate extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'title_id',
        'title_en',
        'issuer',
        'issued_at',
        'credential_id',
        'credential_url',
        'image_path',
        'category',
        'description_id',
        'description_en',
        'sort_order',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'issued_at' => 'date:Y-m-d',
            'is_published' => 'boolean',
        ];
    }
}
