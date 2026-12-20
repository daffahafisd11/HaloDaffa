<?php

namespace Tests\Feature;

use App\Models\Certificate;
use App\Models\ContactMessage;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SkillCategory;
use App\Models\User;
use Database\Seeders\PortfolioSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(PortfolioSeeder::class);

        $this->admin = User::factory()->create([
            'name' => 'Daffa Admin Test',
            'email' => 'admin@halodaffa.test',
            'password' => Hash::make('Str0ngP@ssword!'),
            'is_admin' => true,
        ]);
    }

    public function test_guest_and_non_admin_are_blocked_from_admin_dashboard(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->get('/admin/projects')->assertRedirect('/admin/login');

        $regularUser = User::factory()->create(['is_admin' => false]);
        $this->actingAs($regularUser)->get('/admin')->assertStatus(403);
    }

    public function test_admin_can_login_and_view_dashboard_stats(): void
    {
        $this->get('/admin/login')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page->component('Admin/Login'));

        $this->post('/admin/login', [
            'email' => 'admin@halodaffa.test',
            'password' => 'Str0ngP@ssword!',
        ])->assertRedirect('/admin');

        $this->get('/admin')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Dashboard')
                ->where('stats.projects', Project::count())
                ->where('stats.skills', Skill::count())
            );
    }

    public function test_admin_can_crud_projects_with_uploaded_cover(): void
    {
        Storage::fake('public');

        $response = $this->actingAs($this->admin)->post('/admin/projects', [
            'title_id' => 'Sistem Inventori',
            'title_en' => 'Inventory System',
            'slug' => 'sistem-inventori',
            'short_description_id' => 'Ringkasan singkat.',
            'short_description_en' => 'Short summary.',
            'full_description_id' => 'Deskripsi lengkap sistem inventori berbasis Laravel.',
            'full_description_en' => 'Full description of Laravel inventory system.',
            'problem_statement_id' => 'Pencatatan stok manual rawan selisih.',
            'problem_statement_en' => 'Manual stock tracking is error-prone.',
            'architecture_overview_id' => 'Laravel MVC dengan PostgreSQL transaksi.',
            'architecture_overview_en' => 'Laravel MVC with PostgreSQL transactions.',
            'category' => 'backend',
            'status_id' => 'Aktif',
            'status_en' => 'Active',
            'year' => '2026',
            'tech_stack' => ['Laravel', 'PostgreSQL'],
            'is_published' => true,
            'is_featured' => false,
            'sort_order' => 10,
            'cover_file' => UploadedFile::fake()->image('cover.png', 640, 480),
        ]);

        $response->assertRedirect()->assertSessionHasNoErrors();

        $project = Project::where('slug', 'sistem-inventori')->firstOrFail();
        $this->assertNotNull($project->cover_image);

        // Reject unsafe non-image upload
        $this->actingAs($this->admin)->post('/admin/projects', [
            'title_id' => 'Unsafe',
            'title_en' => 'Unsafe',
            'short_description_id' => 'x',
            'short_description_en' => 'x',
            'full_description_id' => 'x',
            'full_description_en' => 'x',
            'problem_statement_id' => 'x',
            'problem_statement_en' => 'x',
            'architecture_overview_id' => 'x',
            'architecture_overview_en' => 'x',
            'category' => 'backend',
            'status_id' => 'Aktif',
            'status_en' => 'Active',
            'year' => '2026',
            'cover_file' => UploadedFile::fake()->create('shell.php', 10, 'application/x-php'),
        ])->assertSessionHasErrors('cover_file');

        $this->actingAs($this->admin)
            ->delete("/admin/projects/{$project->id}")
            ->assertRedirect();

        $this->assertSoftDeleted('projects', ['id' => $project->id]);
    }

    public function test_admin_can_crud_skills_certificates_experience_and_messages(): void
    {
        Storage::fake('public');

        $category = SkillCategory::firstOrFail();

        $this->actingAs($this->admin)->post('/admin/skills', [
            'skill_category_id' => $category->id,
            'name' => 'Redis',
            'icon' => 'Database',
            'description_id' => 'Cache in-memory.',
            'description_en' => 'In-memory cache.',
            'sort_order' => 99,
            'is_active' => true,
        ])->assertRedirect();

        $this->assertDatabaseHas('skills', ['name' => 'Redis']);

        $this->actingAs($this->admin)->post('/admin/certificates', [
            'title_id' => 'Sertifikasi PostgreSQL',
            'title_en' => 'PostgreSQL Certification',
            'issuer' => 'PostgreSQL Community',
            'category' => 'Database',
            'sort_order' => 5,
            'is_published' => true,
            'image_file' => UploadedFile::fake()->image('cert.jpg', 800, 600),
        ])->assertRedirect();

        $this->assertDatabaseHas('certificates', ['title_en' => 'PostgreSQL Certification']);

        $this->actingAs($this->admin)->post('/admin/experience', [
            'position_id' => 'Pengembang Backend',
            'position_en' => 'Junior Backend Developer',
            'organization' => 'Tim Engineering',
            'start_date' => '2026-01',
            'is_current' => true,
            'description_id' => 'Mengelola API.',
            'description_en' => 'Managing APIs.',
            'sort_order' => 5,
            'is_published' => true,
        ])->assertRedirect();

        $this->assertDatabaseHas('experiences', ['organization' => 'Tim Engineering']);

        $message = ContactMessage::create([
            'name' => 'Tester',
            'email' => 'tester@example.com',
            'subject' => 'Subject line',
            'message' => 'Hello message from test.',
            'status' => 'unread',
        ]);

        $this->actingAs($this->admin)
            ->patch("/admin/messages/{$message->id}/status", ['status' => 'read'])
            ->assertRedirect();

        $this->assertSame('read', $message->fresh()->status);

        $this->actingAs($this->admin)
            ->delete("/admin/messages/{$message->id}")
            ->assertRedirect();

        $this->assertSoftDeleted('contact_messages', ['id' => $message->id]);
    }

    public function test_create_admin_artisan_command_creates_admin_user(): void
    {
        $this->artisan('halodaffa:create-admin', [
            '--name' => 'CLI Admin',
            '--email' => 'cli@halodaffa.test',
            '--password' => 'CliSecret123!',
        ])->assertExitCode(0);

        $created = User::where('email', 'cli@halodaffa.test')->firstOrFail();
        $this->assertTrue($created->is_admin);
        $this->assertTrue(Hash::check('CliSecret123!', $created->password));
    }

    public function test_admin_settings_reject_unsafe_social_urls_and_flush_cache_on_update(): void
    {
        // Reject javascript: XSS URI scheme
        $this->actingAs($this->admin)->post('/admin/social-links', [
            'platform' => 'xss',
            'label' => 'Evil',
            'url' => 'javascript:alert(1)',
            'icon' => 'link',
        ])->assertSessionHasErrors('url');

        // Accept valid HTTPS social link & verify cache invalidation
        $this->get('/')->assertStatus(200);

        $this->actingAs($this->admin)->post('/admin/social-links', [
            'platform' => 'website',
            'label' => 'HaloDaffa Docs',
            'url' => 'https://halodaffa.example.com',
            'icon' => 'link',
            'sort_order' => 99,
            'is_active' => true,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->assertDatabaseHas('social_links', ['url' => 'https://halodaffa.example.com']);

        // Update Deva dialogue
        $dialogue = \App\Models\DevaDialogue::firstOrFail();
        $this->actingAs($this->admin)->put("/admin/deva-dialogues/{$dialogue->id}", [
            'text_id' => 'Halo dari test audit.',
            'text_en' => 'Hello from audit test.',
            'state' => 'greeting',
            'is_active' => true,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->get('/')
            ->assertInertia(fn (Assert $page) => $page
                ->where("site.devaDialogues.{$dialogue->key}.id", 'Halo dari test audit.')
            );
    }

    public function test_admin_login_is_rate_limited_and_logout_invalidates_session(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->post('/admin/login', [
                'email' => 'admin@halodaffa.test',
                'password' => 'wrong-password',
            ])->assertSessionHasErrors('email');
        }

        $this->post('/admin/login', [
            'email' => 'admin@halodaffa.test',
            'password' => 'wrong-password',
        ])->assertStatus(429);

        $this->actingAs($this->admin)
            ->post('/admin/logout')
            ->assertRedirect('/admin/login');

        $this->assertGuest();
    }

    public function test_admin_can_create_and_update_project_with_optional_objectives_features_and_auto_slug(): void
    {
        // Create minimal project with optional fields omitted (e.g. multipart FormData omitting empty arrays)
        $this->actingAs($this->admin)->post('/admin/projects', [
            'title_id' => 'Proyek Cepat',
            'title_en' => 'Quick Project',
            'slug' => '',
            'short_description_id' => 'Ringkas.',
            'short_description_en' => 'Brief.',
            'full_description_id' => 'Deskripsi lengkap.',
            'full_description_en' => 'Full description.',
            'category' => 'backend',
            'status_id' => 'Aktif',
            'status_en' => 'Active',
            'year' => '2026',
            'is_published' => true,
            'is_featured' => false,
            'sort_order' => 11,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $created = Project::where('slug', 'quick-project')->firstOrFail();
        $this->assertSame([], $created->objectives_id);
        $this->assertSame([], $created->features_id);
        $this->assertSame('', $created->problem_statement_id);

        // Creating a second project with the same title & blank slug generates a unique suffixed slug cleanly
        $this->actingAs($this->admin)->post('/admin/projects', [
            'title_id' => 'Proyek Cepat 2',
            'title_en' => 'Quick Project',
            'slug' => '',
            'short_description_id' => 'Ringkas 2.',
            'short_description_en' => 'Brief 2.',
            'full_description_id' => 'Deskripsi lengkap 2.',
            'full_description_en' => 'Full description 2.',
            'category' => 'backend',
            'status_id' => 'Aktif',
            'status_en' => 'Active',
            'year' => '2026',
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->assertDatabaseHas('projects', ['slug' => 'quick-project-2']);

        // Update with explicit objectives & features, then clear them when omitted from FormData
        $this->actingAs($this->admin)->post("/admin/projects/{$created->id}", [
            'title_id' => 'Proyek Cepat',
            'title_en' => 'Quick Project',
            'slug' => 'quick-project',
            'short_description_id' => 'Ringkas.',
            'short_description_en' => 'Brief.',
            'full_description_id' => 'Deskripsi lengkap.',
            'full_description_en' => 'Full description.',
            'objectives_id' => ['Tujuan 1', 'Tujuan 2'],
            'objectives_en' => ['Objective 1'],
            'features_id' => ['Fitur Utama 1'],
            'features_en' => ['Feature 1'],
            'category' => 'backend',
            'status_id' => 'Aktif',
            'status_en' => 'Active',
            'year' => '2026',
        ])->assertRedirect()->assertSessionHasNoErrors();

        $created->refresh();
        $this->assertSame(['Tujuan 1', 'Tujuan 2'], $created->objectives_id);
        $this->assertSame(['Fitur Utama 1'], $created->features_id);

        // Reject unsafe javascript: URL scheme in repository_url
        $this->actingAs($this->admin)->post("/admin/projects/{$created->id}", [
            'title_id' => 'Proyek Cepat',
            'title_en' => 'Quick Project',
            'slug' => 'quick-project',
            'short_description_id' => 'Ringkas.',
            'short_description_en' => 'Brief.',
            'full_description_id' => 'Deskripsi lengkap.',
            'full_description_en' => 'Full description.',
            'repository_url' => 'javascript:alert(1)',
            'category' => 'backend',
            'status_id' => 'Aktif',
            'status_en' => 'Active',
            'year' => '2026',
        ])->assertSessionHasErrors('repository_url');

        // Clear objectives & features back to empty
        $this->actingAs($this->admin)->post("/admin/projects/{$created->id}", [
            'title_id' => 'Proyek Cepat',
            'title_en' => 'Quick Project',
            'slug' => 'quick-project',
            'short_description_id' => 'Ringkas.',
            'short_description_en' => 'Brief.',
            'full_description_id' => 'Deskripsi lengkap.',
            'full_description_en' => 'Full description.',
            'category' => 'backend',
            'status_id' => 'Aktif',
            'status_en' => 'Active',
            'year' => '2026',
        ])->assertRedirect()->assertSessionHasNoErrors();

        $created->refresh();
        $this->assertSame([], $created->objectives_id);
        $this->assertSame([], $created->features_id);
    }

    public function test_admin_settings_update_flushes_cached_site_title(): void
    {
        $this->get('/')->assertStatus(200);

        $titleSetting = \App\Models\WebsiteSetting::where('key', 'site_title')->firstOrFail();
        $this->actingAs($this->admin)->put('/admin/settings', [
            'settings' => [
                [
                    'id' => $titleSetting->id,
                    'value_id' => 'HaloDaffa — Updated Title',
                    'value_en' => 'HaloDaffa — Updated Title EN',
                ],
            ],
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->get('/')
            ->assertInertia(fn (Assert $page) => $page
                ->where('site.settings.site_title.id', 'HaloDaffa — Updated Title')
            );
    }
}
