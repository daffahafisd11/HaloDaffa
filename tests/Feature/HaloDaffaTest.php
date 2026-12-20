<?php

namespace Tests\Feature;

use Database\Seeders\PortfolioSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class HaloDaffaTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(PortfolioSeeder::class);
    }

    public function test_all_public_inertia_routes_return_ok_with_halodaffa_branding(): void
    {
        $routes = [
            '/' => 'Public/Home',
            '/about' => 'Public/About',
            '/skills' => 'Public/Skills',
            '/projects' => 'Public/Projects',
            '/projects/ranusa' => 'Public/ProjectDetail',
            '/projects/kampung-trimulyo' => 'Public/ProjectDetail',
            '/projects/perpus-pintar' => 'Public/ProjectDetail',
            '/certificates' => 'Public/Certificates',
            '/experience' => 'Public/Experience',
            '/contact' => 'Public/Contact',
            '/terminal' => 'Public/Terminal',
            '/games' => 'Public/Games',
            '/workspace' => 'Public/Workspace',
        ];

        foreach ($routes as $url => $component) {
            $response = $this->get($url);
            $response->assertStatus(200);
            $response->assertSee('HaloDaffa', false);
            $response->assertInertia(fn (Assert $page) => $page
                ->component($component)
                ->where('locale', 'id')
                ->has('seo.title')
                ->has('site.socialLinks')
                ->has('site.workspaceProjects')
                ->has('site.terminalSnapshot')
            );
        }
    }

    public function test_playground_redirects_to_games(): void
    {
        $this->get('/playground')->assertRedirect('/games');
    }

    public function test_unknown_route_returns_404_error_page(): void
    {
        $response = $this->get('/halaman-tidak-terdaftar');
        $response->assertStatus(404);
    }

    public function test_locale_switcher_persists_english_and_indonesian_preferences(): void
    {
        $this->post('/locale', ['locale' => 'en'])
            ->assertRedirect();

        $this->get('/')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Home')
                ->where('locale', 'en')
            );

        $this->post('/locale', ['locale' => 'id'])
            ->assertRedirect();

        $this->get('/')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->where('locale', 'id')
            );
    }

    public function test_sitemap_and_robots_are_served(): void
    {
        $sitemap = $this->get('/sitemap.xml');
        $sitemap->assertStatus(200)
            ->assertSee('/projects/ranusa', false);
        $this->assertStringContainsString('application/xml', (string) $sitemap->headers->get('Content-Type'));

        $this->get('/robots.txt')
            ->assertStatus(200)
            ->assertSee('Disallow: /admin', false);
    }

    public function test_health_endpoint_returns_postgresql_metadata(): void
    {
        $this->getJson('/api/health')
            ->assertStatus(200)
            ->assertJson([
                'status' => 'ok',
                'app' => 'HaloDaffa',
                'owner' => 'Daffa Hafisd Prabowo',
                'assistant' => 'Deva',
                'database' => 'pgsql',
            ]);
    }

    public function test_contact_endpoint_validates_honeypot_and_persists_message(): void
    {
        $invalid = $this->postJson('/api/contact', [
            'name' => '',
            'email' => 'not-an-email',
            'subject' => 'Hi',
            'message' => 'short',
        ]);

        $invalid->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email', 'subject', 'message']);

        // Honeypot filled rejects cleanly
        $spam = $this->postJson('/api/contact', [
            'name' => 'Bot',
            'email' => 'bot@example.com',
            'subject' => 'Spam subject',
            'message' => 'Spam message body long enough.',
            'website' => 'https://spam.example',
        ]);
        $spam->assertStatus(422);

        $valid = $this->postJson('/api/contact', [
            'name' => 'Pengunjung HaloDaffa',
            'email' => 'visitor@example.com',
            'subject' => 'Kolaborasi Backend',
            'message' => 'Halo Daffa, saya ingin berdiskusi mengenai arsitektur Laravel & PostgreSQL.',
            'website' => '',
        ]);

        $valid->assertStatus(201)
            ->assertJson([
                'status' => 'ok',
            ]);

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'visitor@example.com',
            'subject' => 'Kolaborasi Backend',
            'status' => 'unread',
        ]);
    }

    public function test_portfolio_seeder_is_idempotent(): void
    {
        $beforeProjects = \App\Models\Project::count();
        $beforeSkills = \App\Models\Skill::count();

        $this->seed(PortfolioSeeder::class);

        $this->assertSame($beforeProjects, \App\Models\Project::count());
        $this->assertSame($beforeSkills, \App\Models\Skill::count());
    }

    public function test_security_headers_are_attached_to_public_responses(): void
    {
        $response = $this->get('/');

        $response->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
            ->assertHeader('X-LiteSpeed-Cache-Control', 'no-cache');
    }

    public function test_trusted_proxy_generates_https_canonical_and_hsts_header(): void
    {
        $response = $this->withHeaders([
            'X-Forwarded-Proto' => 'https',
            'X-Forwarded-Host' => 'halodaffa.my.id',
            'X-Forwarded-Port' => '443',
        ])->get('https://halodaffa.my.id/projects');

        $response->assertStatus(200)
            ->assertHeader('Strict-Transport-Security')
            ->assertInertia(fn (Assert $page) => $page
                ->where('seo.canonical', 'https://halodaffa.my.id/projects')
            );
    }
}
