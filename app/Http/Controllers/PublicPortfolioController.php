<?php

namespace App\Http\Controllers;

use App\Models\Certificate;
use App\Models\Experience;
use App\Models\Profile;
use App\Models\Project;
use App\Models\SkillCategory;
use App\Models\SocialLink;
use App\Models\WebsiteSetting;
use Inertia\Inertia;
use Inertia\Response;

class PublicPortfolioController extends Controller
{
    public function home(): Response
    {
        $profile = Profile::query()->first();
        $skillCategories = SkillCategory::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->with(['skills' => fn ($q) => $q->where('is_active', true)->orderBy('sort_order')])
            ->get();

        $projects = Project::query()
            ->where('is_published', true)
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->limit(4)
            ->get();

        $certificates = Certificate::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->limit(3)
            ->get();

        $experiences = Experience::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->limit(3)
            ->get();

        return Inertia::render('Public/Home', [
            'seo' => $this->buildSeo('home'),
            'profile' => $profile,
            'skillCategories' => $skillCategories,
            'projects' => $projects,
            'certificates' => $certificates,
            'experiences' => $experiences,
        ]);
    }

    public function about(): Response
    {
        $profile = Profile::query()->first();
        $skillCategories = SkillCategory::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->with(['skills' => fn ($q) => $q->where('is_active', true)->orderBy('sort_order')])
            ->get();

        return Inertia::render('Public/About', [
            'seo' => $this->buildSeo('about'),
            'profile' => $profile,
            'skillCategories' => $skillCategories,
        ]);
    }

    public function skills(): Response
    {
        $skillCategories = SkillCategory::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->with(['skills' => fn ($q) => $q->where('is_active', true)->orderBy('sort_order')])
            ->get();

        return Inertia::render('Public/Skills', [
            'seo' => $this->buildSeo('skills'),
            'skillCategories' => $skillCategories,
        ]);
    }

    public function projects(): Response
    {
        $projects = Project::query()
            ->where('is_published', true)
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->with('images')
            ->get();

        return Inertia::render('Public/Projects', [
            'seo' => $this->buildSeo('projects'),
            'projects' => $projects,
        ]);
    }

    public function projectDetail(string $slug): Response
    {
        $project = Project::query()
            ->where('slug', $slug)
            ->where('is_published', true)
            ->with('images')
            ->firstOrFail();

        $locale = app()->getLocale();
        $title = $locale === 'en' ? $project->title_en : $project->title_id;
        $desc = $locale === 'en' ? $project->short_description_en : $project->short_description_id;

        return Inertia::render('Public/ProjectDetail', [
            'seo' => [
                'title' => "{$title} — HaloDaffa | Daffa Hafisd Prabowo",
                'description' => $desc,
                'canonical' => url("/projects/{$project->slug}"),
            ],
            'project' => $project,
        ]);
    }

    public function certificates(): Response
    {
        $certificates = Certificate::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('Public/Certificates', [
            'seo' => $this->buildSeo('certificates'),
            'certificates' => $certificates,
        ]);
    }

    public function experience(): Response
    {
        $experiences = Experience::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('Public/Experience', [
            'seo' => $this->buildSeo('experience'),
            'experiences' => $experiences,
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('Public/Contact', [
            'seo' => $this->buildSeo('contact'),
            'socialLinks' => SocialLink::query()->where('is_active', true)->orderBy('sort_order')->get(),
        ]);
    }

    public function terminal(): Response
    {
        return Inertia::render('Public/Terminal', [
            'seo' => $this->buildSeo('terminal'),
            'terminalData' => [
                'profile' => Profile::query()->first(),
                'skillCategories' => SkillCategory::query()
                    ->where('is_active', true)
                    ->orderBy('sort_order')
                    ->with(['skills' => fn ($q) => $q->where('is_active', true)->orderBy('sort_order')])
                    ->get(),
                'projects' => Project::query()
                    ->where('is_published', true)
                    ->orderBy('sort_order')
                    ->get(['slug', 'title_id', 'title_en', 'category', 'status_id', 'status_en', 'tech_stack', 'year']),
                'certificates' => Certificate::query()
                    ->where('is_published', true)
                    ->orderBy('sort_order')
                    ->get(['id', 'title_id', 'title_en', 'issuer', 'issued_at', 'credential_id']),
                'experiences' => Experience::query()
                    ->where('is_published', true)
                    ->orderBy('sort_order')
                    ->get(['id', 'position_id', 'position_en', 'organization', 'start_date', 'end_date', 'is_current']),
                'socialLinks' => SocialLink::query()
                    ->where('is_active', true)
                    ->orderBy('sort_order')
                    ->get(['platform', 'label', 'url']),
            ],
        ]);
    }

    public function games(): Response
    {
        return Inertia::render('Public/Games', [
            'seo' => $this->buildSeo('games'),
        ]);
    }

    public function workspace(): Response
    {
        return Inertia::render('Public/Workspace', [
            'seo' => $this->buildSeo('workspace'),
            'profile' => Profile::query()->first(),
            'skillCategories' => SkillCategory::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->with(['skills' => fn ($q) => $q->where('is_active', true)->orderBy('sort_order')])
                ->get(),
            'projects' => Project::query()
                ->where('is_published', true)
                ->orderByDesc('is_featured')
                ->orderBy('sort_order')
                ->get(),
            'certificates' => Certificate::query()
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->get(),
            'experiences' => Experience::query()
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->get(),
            'socialLinks' => SocialLink::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get(['id', 'platform', 'label', 'url', 'icon']),
        ]);
    }

    /**
     * @return array<string, string>
     */
    private function buildSeo(string $page): array
    {
        $locale = app()->getLocale();
        $siteTitleSetting = WebsiteSetting::query()->where('key', 'site_title')->first();
        $baseTitle = ($locale === 'en' ? $siteTitleSetting?->value_en : $siteTitleSetting?->value_id)
            ?? 'HaloDaffa — Daffa Hafisd Prabowo | Developer Portfolio';

        $metaMap = [
            'home' => [
                'title' => $baseTitle,
                'description' => $locale === 'en'
                    ? 'Personal developer portfolio of Daffa Hafisd Prabowo focused on Laravel backend engineering, PostgreSQL, and modern full-stack web apps.'
                    : 'Portofolio pengembang pribadi milik Daffa Hafisd Prabowo yang berfokus pada backend Laravel, PostgreSQL, dan aplikasi web full-stack modern.',
                'canonical' => url('/'),
            ],
            'about' => [
                'title' => ($locale === 'en' ? 'About' : 'Tentang').' — HaloDaffa | Daffa Hafisd Prabowo',
                'description' => $locale === 'en'
                    ? 'Learn about Daffa Hafisd Prabowo, his backend engineering mindset, Linux workflow, and full-stack journey.'
                    : 'Kenali profil Daffa Hafisd Prabowo, cara berpikir rekayasa backend, alur kerja Linux, dan perjalanan full-stack.',
                'canonical' => url('/about'),
            ],
            'skills' => [
                'title' => ($locale === 'en' ? 'Technical Skills' : 'Keahlian Teknis').' — HaloDaffa | Daffa Hafisd Prabowo',
                'description' => $locale === 'en'
                    ? 'Backend, frontend, PostgreSQL database, and engineering tools used by Daffa Hafisd Prabowo.'
                    : 'Teknologi backend, frontend, basis data PostgreSQL, dan alat kerja Daffa Hafisd Prabowo.',
                'canonical' => url('/skills'),
            ],
            'projects' => [
                'title' => ($locale === 'en' ? 'Projects' : 'Proyek').' — HaloDaffa | Daffa Hafisd Prabowo',
                'description' => $locale === 'en'
                    ? 'Selected software engineering projects including RANUSA, Kampung Trimulyo, and Tuklife Semarang.'
                    : 'Kumpulan proyek rekayasa perangkat lunak termasuk RANUSA, Kampung Trimulyo, dan Tuklife Semarang.',
                'canonical' => url('/projects'),
            ],
            'certificates' => [
                'title' => ($locale === 'en' ? 'Certificates' : 'Sertifikat').' — HaloDaffa | Daffa Hafisd Prabowo',
                'description' => $locale === 'en'
                    ? 'Certifications and technical credentials of Daffa Hafisd Prabowo.'
                    : 'Daftar sertifikat dan kredensial teknis Daffa Hafisd Prabowo.',
                'canonical' => url('/certificates'),
            ],
            'experience' => [
                'title' => ($locale === 'en' ? 'Experience' : 'Pengalaman').' — HaloDaffa | Daffa Hafisd Prabowo',
                'description' => $locale === 'en'
                    ? 'Project timeline and software engineering experience of Daffa Hafisd Prabowo.'
                    : 'Lini masa proyek dan pengalaman pengembangan perangkat lunak Daffa Hafisd Prabowo.',
                'canonical' => url('/experience'),
            ],
            'contact' => [
                'title' => ($locale === 'en' ? 'Contact' : 'Kontak').' — HaloDaffa | Daffa Hafisd Prabowo',
                'description' => $locale === 'en'
                    ? 'Reach out to Daffa Hafisd Prabowo for collaboration or software development inquiries.'
                    : 'Hubungi Daffa Hafisd Prabowo untuk kolaborasi atau diskusi pengembangan perangkat lunak.',
                'canonical' => url('/contact'),
            ],
            'terminal' => [
                'title' => 'Terminal Mode — HaloDaffa | Daffa Hafisd Prabowo',
                'description' => $locale === 'en'
                    ? 'Safe interactive Linux-inspired terminal mode with Deva assistant on HaloDaffa.'
                    : 'Mode terminal interaktif bernuansa Linux yang aman dengan asisten Deva di HaloDaffa.',
                'canonical' => url('/terminal'),
            ],
            'games' => [
                'title' => 'Mini Games — HaloDaffa | Daffa Hafisd Prabowo',
                'description' => $locale === 'en'
                    ? 'Play Snake, Code Typing Challenge, Terminal Puzzle, and Memory Match on HaloDaffa.'
                    : 'Mainkan Snake, Tantangan Ketik Kode, Puzzle Terminal, dan Memory Match di HaloDaffa.',
                'canonical' => url('/games'),
            ],
            'workspace' => [
                'title' => 'Workspace — HaloDaffa | Daffa Hafisd Prabowo',
                'description' => $locale === 'en'
                    ? 'Explore HaloDaffa inside a VS Code-inspired developer workspace with Explorer, Tabs, Breadcrumbs, and Integrated Terminal.'
                    : 'Jelajahi portofolio HaloDaffa melalui Workspace developer bernuansa VS Code lengkap dengan Explorer, Tab Editor, Breadcrumb, dan Terminal Terintegrasi.',
                'canonical' => url('/workspace'),
            ],
        ];

        return $metaMap[$page] ?? $metaMap['home'];
    }
}
