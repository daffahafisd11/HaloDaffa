<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\CertificateController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ExperienceController;
use App\Http\Controllers\Admin\MessageController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\SkillController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\LocaleController;
use App\Http\Controllers\PublicPortfolioController;
use App\Http\Controllers\SeoController;
use Illuminate\Support\Facades\Route;

// Public API & Health
Route::get('/api/health', function () {
    return response()->json([
        'status' => 'ok',
        'app' => 'HaloDaffa',
        'owner' => 'Daffa Hafisd Prabowo',
        'assistant' => 'Deva',
        'database' => config('database.default'),
    ]);
});

// SEO & Crawlers
Route::get('/sitemap.xml', [SeoController::class, 'sitemap'])->name('seo.sitemap');
Route::get('/robots.txt', [SeoController::class, 'robots'])->name('seo.robots');

// Language switcher
Route::post('/locale', [LocaleController::class, 'update'])->name('locale.update');

// Public Portfolio Pages (Inertia)
Route::get('/', [PublicPortfolioController::class, 'home'])->name('home');
Route::get('/about', [PublicPortfolioController::class, 'about'])->name('about');
Route::get('/skills', [PublicPortfolioController::class, 'skills'])->name('skills');
Route::get('/projects', [PublicPortfolioController::class, 'projects'])->name('projects');
Route::get('/projects/{slug}', [PublicPortfolioController::class, 'projectDetail'])->name('projects.show');
Route::get('/certificates', [PublicPortfolioController::class, 'certificates'])->name('certificates');
Route::get('/experience', [PublicPortfolioController::class, 'experience'])->name('experience');
Route::get('/contact', [PublicPortfolioController::class, 'contact'])->name('contact');
Route::get('/terminal', [PublicPortfolioController::class, 'terminal'])->name('terminal');
Route::get('/games', [PublicPortfolioController::class, 'games'])->name('games');
Route::get('/workspace', [PublicPortfolioController::class, 'workspace'])->name('workspace');
Route::redirect('/playground', '/games', 301);

// Contact submissions with rate limiting
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:6,1')
    ->name('contact.store');
Route::post('/api/contact', [ContactController::class, 'store'])
    ->middleware('throttle:6,1');

// Admin Authentication (No public registration)
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login'])
        ->middleware('throttle:5,1')
        ->name('login.attempt');

    Route::middleware(['auth', 'admin'])->group(function () {
        Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

        // Profile / About
        Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::post('/profile', [ProfileController::class, 'update'])->name('profile.update');

        // Skills & Categories
        Route::get('/skills', [SkillController::class, 'index'])->name('skills.index');
        Route::post('/skill-categories', [SkillController::class, 'storeCategory'])->name('skill-categories.store');
        Route::put('/skill-categories/{category}', [SkillController::class, 'updateCategory'])->name('skill-categories.update');
        Route::delete('/skill-categories/{category}', [SkillController::class, 'destroyCategory'])->name('skill-categories.destroy');
        Route::post('/skills', [SkillController::class, 'storeSkill'])->name('skills.store');
        Route::put('/skills/{skill}', [SkillController::class, 'updateSkill'])->name('skills.update');
        Route::delete('/skills/{skill}', [SkillController::class, 'destroySkill'])->name('skills.destroy');

        // Projects & Screenshots
        Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
        Route::post('/projects', [ProjectController::class, 'store'])->name('projects.store');
        Route::post('/projects/{project}', [ProjectController::class, 'update'])->name('projects.update');
        Route::delete('/projects/{project}', [ProjectController::class, 'destroy'])->name('projects.destroy');
        Route::delete('/project-images/{image}', [ProjectController::class, 'destroyImage'])->name('project-images.destroy');

        // Certificates
        Route::get('/certificates', [CertificateController::class, 'index'])->name('certificates.index');
        Route::post('/certificates', [CertificateController::class, 'store'])->name('certificates.store');
        Route::post('/certificates/{certificate}', [CertificateController::class, 'update'])->name('certificates.update');
        Route::delete('/certificates/{certificate}', [CertificateController::class, 'destroy'])->name('certificates.destroy');

        // Experience
        Route::get('/experience', [ExperienceController::class, 'index'])->name('experience.index');
        Route::post('/experience', [ExperienceController::class, 'store'])->name('experience.store');
        Route::put('/experience/{experience}', [ExperienceController::class, 'update'])->name('experience.update');
        Route::delete('/experience/{experience}', [ExperienceController::class, 'destroy'])->name('experience.destroy');

        // Contact Messages
        Route::get('/messages', [MessageController::class, 'index'])->name('messages.index');
        Route::patch('/messages/{message}/status', [MessageController::class, 'updateStatus'])->name('messages.status');
        Route::delete('/messages/{message}', [MessageController::class, 'destroy'])->name('messages.destroy');

        // Settings, Social Links, Translations & Deva
        Route::get('/settings', [SettingsController::class, 'index'])->name('settings.index');
        Route::put('/settings', [SettingsController::class, 'updateSettings'])->name('settings.update');
        Route::post('/social-links', [SettingsController::class, 'storeSocialLink'])->name('social-links.store');
        Route::put('/social-links/{socialLink}', [SettingsController::class, 'updateSocialLink'])->name('social-links.update');
        Route::delete('/social-links/{socialLink}', [SettingsController::class, 'destroySocialLink'])->name('social-links.destroy');
        Route::post('/translations', [SettingsController::class, 'storeTranslation'])->name('translations.store');
        Route::put('/translations/{translation}', [SettingsController::class, 'updateTranslation'])->name('translations.update');
        Route::put('/deva-dialogues/{dialogue}', [SettingsController::class, 'updateDevaDialogue'])->name('deva-dialogues.update');
    });
});
