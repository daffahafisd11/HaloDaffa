<?php

namespace App\Providers;

use App\Models\Certificate;
use App\Models\DevaDialogue;
use App\Models\Experience;
use App\Models\Profile;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Models\Skill;
use App\Models\SkillCategory;
use App\Models\SocialLink;
use App\Models\Translation;
use App\Models\WebsiteSetting;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        if (app()->isProduction() || str_starts_with((string) config('app.url'), 'https://')) {
            URL::forceScheme('https');
        }
        $flushSharedCache = static function (): void {
            Cache::forget('halodaffa.shared_site_data.public');
            Cache::forget('halodaffa.shared_site_data.admin');
            Cache::forget('halodaffa.shared_site_data.public.v2');
            Cache::forget('halodaffa.shared_site_data.admin.v2');
        };

        $models = [
            Certificate::class,
            DevaDialogue::class,
            Experience::class,
            Profile::class,
            Project::class,
            ProjectImage::class,
            Skill::class,
            SkillCategory::class,
            SocialLink::class,
            Translation::class,
            WebsiteSetting::class,
        ];

        foreach ($models as $modelClass) {
            $modelClass::saved($flushSharedCache);
            $modelClass::deleted($flushSharedCache);
        }
    }
}
