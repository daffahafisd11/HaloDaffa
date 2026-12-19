<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $fillable = [
        'brand_name',
        'owner_name',
        'handle',
        'avatar_path',
        'location',
        'role_id',
        'role_en',
        'headline_id',
        'headline_en',
        'summary_id',
        'summary_en',
        'bio_id',
        'bio_en',
        'backend_focus_id',
        'backend_focus_en',
        'fullstack_interest_id',
        'fullstack_interest_en',
        'thinking_style_id',
        'thinking_style_en',
        'currently_learning',
        'career_goal_id',
        'career_goal_en',
        'workstation_profile',
    ];

    protected function casts(): array
    {
        return [
            'currently_learning' => 'array',
            'workstation_profile' => 'array',
        ];
    }
}
