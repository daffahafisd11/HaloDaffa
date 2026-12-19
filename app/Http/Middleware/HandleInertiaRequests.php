<?php

namespace App\Http\Middleware;

use App\Models\Certificate;
use App\Models\DevaDialogue;
use App\Models\Experience;
use App\Models\Profile;
use App\Models\Project;
use App\Models\SkillCategory;
use App\Models\SocialLink;
use App\Models\Translation;
use App\Models\WebsiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $locale = app()->getLocale();
        $isAdminArea = $request->is('admin*');

        return [
            ...parent::share($request),
            'locale' => $locale,
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                    'is_admin' => (bool) $request->user()->is_admin,
                ] : null,
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'site' => fn () => $this->sharedSiteData($isAdminArea),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function sharedSiteData(bool $isAdminArea): array
    {
        $cacheKey = $isAdminArea
            ? 'halodaffa.shared_site_data.admin.v2'
            : 'halodaffa.shared_site_data.public.v2';

        return Cache::remember($cacheKey, now()->addMinutes(10), function () use ($isAdminArea) {
            $settings = WebsiteSetting::query()
                ->get()
                ->keyBy('key')
                ->map(fn ($s) => [
                    'id' => $s->value_id,
                    'en' => $s->value_en,
                ])
                ->toArray();

            if ($isAdminArea) {
                return ['settings' => $settings];
            }

            $socialLinks = SocialLink::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get(['id', 'platform', 'label', 'url', 'icon'])
                ->toArray();

            $devaDialogues = DevaDialogue::query()
                ->where('is_active', true)
                ->get()
                ->keyBy('key')
                ->map(fn ($d) => [
                    'context' => $d->context,
                    'id' => $d->text_id,
                    'en' => $d->text_en,
                    'state' => $d->state,
                ])
                ->toArray();

            $translations = Translation::query()
                ->get()
                ->mapWithKeys(fn ($t) => [
                    "{$t->group}.{$t->key}" => [
                        'id' => $t->text_id,
                        'en' => $t->text_en,
                    ],
                ])
                ->toArray();

            $workspaceProjects = Project::query()
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->get(['slug', 'title_id', 'title_en', 'category', 'status_id', 'status_en', 'tech_stack', 'year'])
                ->toArray();

            $profile = Profile::query()->first([
                'id',
                'brand_name',
                'owner_name',
                'handle',
                'location',
                'role_id',
                'role_en',
                'summary_id',
                'summary_en',
                'backend_focus_id',
                'backend_focus_en',
            ]);

            $skillCategories = SkillCategory::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->with(['skills' => fn ($q) => $q->where('is_active', true)->orderBy('sort_order')])
                ->get()
                ->map(fn (SkillCategory $cat) => [
                    'id' => $cat->id,
                    'slug' => $cat->slug,
                    'name_id' => $cat->name_id,
                    'name_en' => $cat->name_en,
                    'description_id' => $cat->description_id,
                    'description_en' => $cat->description_en,
                    'skills' => $cat->skills->map(fn ($s) => [
                        'id' => $s->id,
                        'name' => $s->name,
                        'icon' => $s->icon,
                        'description_id' => $s->description_id,
                        'description_en' => $s->description_en,
                        'proficiency_id' => $s->proficiency_id,
                        'proficiency_en' => $s->proficiency_en,
                    ])->values()->all(),
                ])
                ->values()
                ->all();

            $certificates = Certificate::query()
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->get(['id', 'title_id', 'title_en', 'issuer', 'issued_at', 'credential_id'])
                ->toArray();

            $experiences = Experience::query()
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->get(['id', 'position_id', 'position_en', 'organization', 'start_date', 'end_date', 'is_current'])
                ->toArray();

            $terminalSnapshot = [
                'profile' => $profile?->toArray(),
                'skillCategories' => $skillCategories,
                'projects' => $workspaceProjects,
                'certificates' => $certificates,
                'experiences' => $experiences,
                'socialLinks' => $socialLinks,
            ];

            return [
                'settings' => $settings,
                'socialLinks' => $socialLinks,
                'devaDialogues' => $devaDialogues,
                'translations' => $translations,
                'workspaceProjects' => $workspaceProjects,
                'terminalSnapshot' => $terminalSnapshot,
            ];
        });
    }
}
