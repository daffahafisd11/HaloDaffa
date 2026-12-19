<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Project extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'slug',
        'title_id',
        'title_en',
        'category',
        'status_id',
        'status_en',
        'short_description_id',
        'short_description_en',
        'full_description_id',
        'full_description_en',
        'problem_statement_id',
        'problem_statement_en',
        'objectives_id',
        'objectives_en',
        'features_id',
        'features_en',
        'architecture_overview_id',
        'architecture_overview_en',
        'database_overview_id',
        'database_overview_en',
        'challenges_id',
        'challenges_en',
        'solutions_id',
        'solutions_en',
        'tech_stack',
        'cover_image',
        'repository_url',
        'live_demo_url',
        'year',
        'is_featured',
        'is_published',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'objectives_id' => 'array',
            'objectives_en' => 'array',
            'features_id' => 'array',
            'features_en' => 'array',
            'tech_stack' => 'array',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
        ];
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProjectImage::class)->orderBy('sort_order');
    }
}
