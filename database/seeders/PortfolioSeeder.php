<?php

namespace Database\Seeders;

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
use App\Models\User;
use App\Models\WebsiteSetting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedAdminFromEnv();
        $this->seedProfile();
        $this->seedSkills();
        $this->seedProjects();
        $this->seedCertificates();
        $this->seedExperiences();
        $this->seedSocialLinks();
        $this->seedSettings();
        $this->seedTranslations();
        $this->seedDevaDialogues();
    }

    private function seedAdminFromEnv(): void
    {
        $email = env('HALODAFFA_ADMIN_EMAIL');
        $password = env('HALODAFFA_ADMIN_PASSWORD');

        if (! $email || ! $password) {
            return;
        }

        User::updateOrCreate(
            ['email' => $email],
            [
                'name' => env('HALODAFFA_ADMIN_NAME', 'Daffa Hafisd Prabowo'),
                'password' => Hash::make($password),
                'is_admin' => true,
                'email_verified_at' => now(),
            ]
        );
    }

    private function seedProfile(): void
    {
        Profile::firstOrCreate(
            ['handle' => 'daffa'],
            [
                'brand_name' => 'HaloDaffa',
                'owner_name' => 'Daffa Hafisd Prabowo',
                'avatar_path' => '/images/profile-slot.svg',
                'location' => 'Indonesia',
                'role_id' => 'Backend & Full-Stack Web Developer',
                'role_en' => 'Backend & Full-Stack Web Developer',
                'headline_id' => 'Membangun sistem yang andal melalui rekayasa perangkat lunak yang terstruktur.',
                'headline_en' => 'Building reliable systems through thoughtful engineering.',
                'summary_id' => 'Saya Daffa Hafisd Prabowo, pengembang perangkat lunak yang berfokus pada arsitektur backend Laravel, basis data PostgreSQL, dan terus mengembangkan kemampuan full-stack menggunakan React dan TypeScript.',
                'summary_en' => 'I am Daffa Hafisd Prabowo, a software developer focused on Laravel backend architecture and PostgreSQL databases, continuously expanding full-stack engineering skills with React and TypeScript.',
                'bio_id' => 'HaloDaffa mendokumentasikan perjalanan teknis saya dalam merancang API, mengelola skema relasional PostgreSQL, serta membangun antarmuka web modern yang responsif dan teruji.',
                'bio_en' => 'HaloDaffa documents my technical journey designing APIs, modeling PostgreSQL relational schemas, and building responsive, well-tested modern web interfaces.',
                'backend_focus_id' => 'Berfokus pada validasi server-side, keamanan autentikasi, pemodelan Eloquent ORM, pemisahan service layer, dan integritas data di PostgreSQL.',
                'backend_focus_en' => 'Focused on server-side validation, authentication security, Eloquent ORM modeling, service separation, and PostgreSQL data integrity.',
                'fullstack_interest_id' => 'Menggabungkan kekuatan backend Laravel dengan Inertia.js, React, dan TypeScript agar alur data dari server ke UI tetap ringkas, aman tipe, dan nyaman digunakan.',
                'fullstack_interest_en' => 'Combining Laravel backend reliability with Inertia.js, React, and TypeScript so server-to-UI data flow remains cohesive, type-safe, and responsive.',
                'thinking_style_id' => 'Memulai dari masalah nyata pengguna, menyusun skema data yang jelas sebelum menulis endpoint, lalu menguji alur penting termasuk error dan edge case.',
                'thinking_style_en' => 'Starting from real user problems, defining clear data models before endpoints, and testing critical flows including error and edge cases.',
                'currently_learning' => [
                    'PostgreSQL Query Optimization & Indexing',
                    'Laravel Architecture & Testing Patterns',
                    'TypeScript + Inertia.js Full-Stack Workflows',
                    'Linux Server & Container Deployment',
                ],
                'career_goal_id' => 'Berkontribusi sebagai Backend / Full-Stack Engineer yang merancang sistem bersih, aman, dan berdampak nyata bagi pengguna.',
                'career_goal_en' => 'Contributing as a Backend / Full-Stack Engineer building clean, secure, and impactful production systems.',
                'workstation_profile' => [
                    'os' => 'Linux Workstation (Ubuntu / Arch)',
                    'backend' => 'PHP 8.4 / Laravel / PostgreSQL',
                    'frontend' => 'React / TypeScript / Inertia.js / Tailwind CSS',
                    'workflow' => 'Git, CLI, Automated Testing',
                ],
            ]
        );
    }

    private function seedSkills(): void
    {
        $categories = [
            ['slug' => 'backend', 'name_id' => 'Backend Development', 'name_en' => 'Backend Development', 'sort_order' => 1],
            ['slug' => 'frontend', 'name_id' => 'Frontend Development', 'name_en' => 'Frontend Development', 'sort_order' => 2],
            ['slug' => 'database', 'name_id' => 'Database', 'name_en' => 'Database', 'sort_order' => 3],
            ['slug' => 'tools', 'name_id' => 'Tools & Workflow', 'name_en' => 'Tools & Workflow', 'sort_order' => 4],
            ['slug' => 'other', 'name_id' => 'Teknologi Lainnya', 'name_en' => 'Other Technologies', 'sort_order' => 5],
        ];

        $catMap = [];
        foreach ($categories as $cat) {
            $model = SkillCategory::updateOrCreate(
                ['slug' => $cat['slug']],
                [
                    'name_id' => $cat['name_id'],
                    'name_en' => $cat['name_en'],
                    'sort_order' => $cat['sort_order'],
                    'is_active' => true,
                ]
            );
            $catMap[$cat['slug']] = $model->id;
        }

        $skills = [
            [
                'cat' => 'backend',
                'name' => 'PHP & Laravel',
                'icon' => 'server',
                'desc_id' => 'Membangun routing terstruktur, Form Request validation, Eloquent ORM, middleware keamanan, dan REST/Inertia controller.',
                'desc_en' => 'Building structured routing, Form Request validation, Eloquent ORM, security middleware, and REST/Inertia controllers.',
                'label_id' => 'Fokus Utama',
                'label_en' => 'Primary Focus',
                'sort' => 1,
            ],
            [
                'cat' => 'backend',
                'name' => 'Authentication & Security',
                'icon' => 'shield',
                'desc_id' => 'Penerapan session auth, CSRF protection, rate limiting, otorisasi admin, dan validasi upload berkas yang aman.',
                'desc_en' => 'Implementing session authentication, CSRF protection, rate limiting, admin authorization, and safe file upload validation.',
                'label_id' => 'Aktif Diterapkan',
                'label_en' => 'Applied',
                'sort' => 2,
            ],
            [
                'cat' => 'frontend',
                'name' => 'React & TypeScript',
                'icon' => 'code',
                'desc_id' => 'Menyusun komponen UI modular, custom hooks, dan state management yang type-safe bersama Inertia.js.',
                'desc_en' => 'Designing modular UI components, custom hooks, and type-safe state management paired with Inertia.js.',
                'label_id' => 'Aktif Dikembangkan',
                'label_en' => 'Growing',
                'sort' => 3,
            ],
            [
                'cat' => 'frontend',
                'name' => 'Tailwind CSS',
                'icon' => 'layout',
                'desc_id' => 'Perancangan antarmuka responsif mobile-first dengan sistem token warna dan tipografi yang konsisten.',
                'desc_en' => 'Mobile-first responsive interface design with consistent color and typography tokens.',
                'label_id' => 'Aktif Diterapkan',
                'label_en' => 'Applied',
                'sort' => 4,
            ],
            [
                'cat' => 'database',
                'name' => 'PostgreSQL',
                'icon' => 'database',
                'desc_id' => 'Perancangan skema relasional, foreign key, indexing, tipe JSONB untuk data terstruktur, serta migrasi bersih.',
                'desc_en' => 'Relational schema modeling, foreign keys, indexing, JSONB columns for structured data, and clean migrations.',
                'label_id' => 'Fokus Utama',
                'label_en' => 'Primary Focus',
                'sort' => 5,
            ],
            [
                'cat' => 'tools',
                'name' => 'Linux CLI & Git',
                'icon' => 'terminal',
                'desc_id' => 'Alur kerja berbasis terminal, manajemen branch Git, otomasi skrip shell, dan konfigurasi environment.',
                'desc_en' => 'Terminal-first workflow, Git branch management, shell scripting, and environment configuration.',
                'label_id' => 'Harian',
                'label_en' => 'Daily Driver',
                'sort' => 6,
            ],
            [
                'cat' => 'tools',
                'name' => 'PHPUnit & Vitest',
                'icon' => 'check-circle',
                'desc_id' => 'Pengujian otomatis endpoint Laravel, validasi database, serta komponen interaktif React.',
                'desc_en' => 'Automated testing for Laravel endpoints, database assertions, and interactive React components.',
                'label_id' => 'Aktif Diterapkan',
                'label_en' => 'Applied',
                'sort' => 7,
            ],
            [
                'cat' => 'other',
                'name' => 'REST API & Web Audio API',
                'icon' => 'cpu',
                'desc_id' => 'Integrasi kontrak JSON dan sintesis audio ringan berbasis browser tanpa ketergantungan berkas eksternal.',
                'desc_en' => 'JSON contract integration and lightweight browser audio synthesis without heavy external assets.',
                'label_id' => 'Eksplorasi',
                'label_en' => 'Exploration',
                'sort' => 8,
            ],
        ];

        foreach ($skills as $s) {
            Skill::updateOrCreate(
                ['skill_category_id' => $catMap[$s['cat']], 'name' => $s['name']],
                [
                    'icon' => $s['icon'],
                    'description_id' => $s['desc_id'],
                    'description_en' => $s['desc_en'],
                    'proficiency_label_id' => $s['label_id'],
                    'proficiency_label_en' => $s['label_en'],
                    'sort_order' => $s['sort'],
                    'is_active' => true,
                ]
            );
        }
    }

    private function seedProjects(): void
    {
        $projects = [
            [
                'slug' => 'ranusa',
                'title_id' => 'RANUSA',
                'title_en' => 'RANUSA',
                'category' => 'fullstack',
                'status_id' => 'Proyek Portofolio',
                'status_en' => 'Portfolio Project',
                'short_description_id' => 'Platform web RANUSA yang dikembangkan untuk kebutuhan manajemen konten, informasi layanan, dan alur kerja terstruktur berbasis Laravel.',
                'short_description_en' => 'RANUSA web platform developed for structured content management, service information, and Laravel-powered workflows.',
                'full_description_id' => 'RANUSA merupakan platform web yang dirancang untuk menghadirkan sistem informasi layanan yang rapi, terstruktur, dan mudah dikelola melalui panel admin terpusat dengan validasi data server-side serta penyimpanan relasional PostgreSQL.',
                'full_description_en' => 'RANUSA is a web engineering platform built to deliver a clean, structured service information system with centralized administration, server-side validation, and PostgreSQL relational persistence.',
                'problem_statement_id' => 'Kebutuhan akan platform web yang menyatukan penyajian informasi publik dengan pengelolaan data terstruktur di sisi backend.',
                'problem_statement_en' => 'The need for a web platform that unifies public information delivery with structured backend data management.',
                'objectives_id' => [
                    'Menyediakan antarmuka publik yang cepat dan responsif di desktop maupun perangkat seluler.',
                    'Membangun struktur backend dan basis data yang rapi agar mudah dipelihara.',
                ],
                'objectives_en' => [
                    'Deliver a fast, responsive public interface across desktop and mobile devices.',
                    'Build a clean backend and database structure for long-term maintainability.',
                ],
                'features_id' => [
                    'Pengelolaan konten terstruktur di sisi backend Laravel',
                    'Tampilan publik responsif untuk berbagai ukuran layar',
                    'Validasi data dan manajemen aset media yang aman',
                ],
                'features_en' => [
                    'Structured backend content management with Laravel',
                    'Responsive public views across viewports',
                    'Server-side validation and safe media handling',
                ],
                'architecture_overview_id' => 'Menggunakan arsitektur MVC Laravel dengan pemisahan kontroler publik, validasi request, dan lapisan model relasional.',
                'architecture_overview_en' => 'Built on Laravel MVC architecture separating public controllers, request validation, and relational model layers.',
                'database_overview_id' => 'Skema relasional menyimpan entitas konten utama beserta metadata publikasinya.',
                'database_overview_en' => 'Relational schema storing core content entities along with publication metadata.',
                'challenges_id' => 'Menjaga konsistensi struktur tampilan sekaligus fleksibilitas pembaruan konten.',
                'challenges_en' => 'Maintaining layout consistency while keeping content updates flexible.',
                'solutions_id' => 'Membuat pemodelan data terstandar dan komponen tampilan yang dapat digunakan ulang.',
                'solutions_en' => 'Implemented standardized data models and reusable UI components.',
                'tech_stack' => ['PHP', 'Laravel', 'PostgreSQL', 'Tailwind CSS'],
                'cover_image' => '/images/projects/project-slot-backend.svg',
                'repository_url' => null,
                'live_demo_url' => null,
                'year' => '2026',
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'slug' => 'kampung-trimulyo',
                'title_id' => 'Kampung Trimulyo',
                'title_en' => 'Kampung Trimulyo',
                'category' => 'fullstack',
                'status_id' => 'Proyek Portofolio',
                'status_en' => 'Portfolio Project',
                'short_description_id' => 'Sistem informasi dan portal web Kampung Trimulyo untuk penyajian profil wilayah, informasi kegiatan, serta pengelolaan data lokal.',
                'short_description_en' => 'Kampung Trimulyo web portal and information system for community profiles, local updates, and structured administration.',
                'full_description_id' => 'Kampung Trimulyo dirancang untuk membantu penyampaian informasi komunitas secara digital agar lebih mudah diakses warga maupun pengunjung luar melalui antarmuka web yang jelas.',
                'full_description_en' => 'Kampung Trimulyo was built to organize community information digitally so residents and visitors can browse updates through a clear web interface.',
                'problem_statement_id' => 'Informasi profil kampung dan dokumentasi kegiatan belum terpusat dalam satu portal digital yang mudah diakses dari ponsel.',
                'problem_statement_en' => 'Community profile information and activity records lacked a centralized, mobile-accessible digital portal.',
                'objectives_id' => [
                    'Memudahkan akses informasi publik Kampung Trimulyo melalui web responsif.',
                    'Menyediakan panel pengelolaan data agar pembaruan konten tidak memerlukan edit kode.',
                ],
                'objectives_en' => [
                    'Make Kampung Trimulyo public information accessible on mobile and desktop.',
                    'Provide data management tools so content updates do not require code edits.',
                ],
                'features_id' => [
                    'Portal informasi profil dan dokumentasi kegiatan wilayah',
                    'Pengelolaan konten dan galeri media',
                    'Tata letak ramah perangkat seluler',
                ],
                'features_en' => [
                    'Regional profile and activity documentation portal',
                    'Content and media gallery management',
                    'Mobile-friendly layout',
                ],
                'architecture_overview_id' => 'Aplikasi web berbasis Laravel dengan pemisahan rute publik dan area pengelolaan konten.',
                'architecture_overview_en' => 'Laravel web application separating public routes from content administration.',
                'database_overview_id' => 'Menyimpan data profil wilayah, artikel/kegiatan, dan lampiran gambar terindeks.',
                'database_overview_en' => 'Stores community profile records, activity posts, and indexed image attachments.',
                'challenges_id' => 'Memastikan navigasi tetap sederhana bagi pengguna umum yang mayoritas mengakses lewat HP.',
                'challenges_en' => 'Keeping navigation straightforward for general visitors primarily browsing from smartphones.',
                'solutions_id' => 'Menyusun hierarki menu ringkas dan ukuran teks serta tombol yang nyaman disentuh.',
                'solutions_en' => 'Structured concise menu hierarchy with comfortable typography and touch targets.',
                'tech_stack' => ['PHP', 'Laravel', 'Blade / React', 'PostgreSQL'],
                'cover_image' => '/images/projects/project-slot-linux.svg',
                'repository_url' => null,
                'live_demo_url' => null,
                'year' => '2026',
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'slug' => 'perpus-pintar',
                'title_id' => 'Perpus Pintar',
                'title_en' => 'Perpus Pintar',
                'category' => 'backend',
                'status_id' => 'Proyek Portofolio',
                'status_en' => 'Portfolio Project',
                'short_description_id' => 'Aplikasi manajemen perpustakaan Perpus Pintar untuk pencatatan katalog buku, keanggotaan, serta transaksi peminjaman dan pengembalian.',
                'short_description_en' => 'Perpus Pintar library management system handling book catalogs, member records, and borrowing/return transactions.',
                'full_description_id' => 'Perpus Pintar dikembangkan untuk mendigitalisasi alur operasional perpustakaan dari pendataan koleksi buku, pencarian katalog, hingga pelacakan status peminjaman.',
                'full_description_en' => 'Perpus Pintar was built to digitize library operations from book cataloging and search to borrowing status tracking.',
                'problem_statement_id' => 'Pencatatan peminjaman dan inventaris buku secara manual rawan selisih stok dan memperlambat pencarian koleksi.',
                'problem_statement_en' => 'Manual inventory and borrowing logs are prone to stock discrepancies and slow catalog lookups.',
                'objectives_id' => [
                    'Menjaga konsistensi stok buku saat terjadi peminjaman dan pengembalian.',
                    'Mempercepat pencarian judul, kategori, dan ketersediaan buku.',
                ],
                'objectives_en' => [
                    'Keep book inventory accurate across borrowing and return transactions.',
                    'Speed up searching by title, category, and availability.',
                ],
                'features_id' => [
                    'Manajemen katalog buku dan kategori',
                    'Pencatatan anggota serta riwayat peminjaman',
                    'Validasi status ketersediaan dan tenggat pengembalian',
                ],
                'features_en' => [
                    'Book catalog and category management',
                    'Member registration and borrowing history',
                    'Availability and due-date validation',
                ],
                'architecture_overview_id' => 'Backend Laravel mengelola transaksi peminjaman dengan validasi integritas stok di level layanan dan database.',
                'architecture_overview_en' => 'Laravel backend manages borrowing transactions with stock integrity checks at service and database layers.',
                'database_overview_id' => 'Relasi antara tabel buku, kategori, anggota, dan transaksi peminjaman dengan foreign key ketat.',
                'database_overview_en' => 'Strict foreign-key relationships across books, categories, members, and loan transactions.',
                'challenges_id' => 'Mencegah kondisi stok negatif atau duplikasi peminjaman buku yang sama secara bersamaan.',
                'challenges_en' => 'Preventing negative stock or concurrent duplicate borrowing of the same copy.',
                'solutions_id' => 'Menggunakan transaksi basis data dan validasi status sebelum mencatat peminjaman.',
                'solutions_en' => 'Applied database transactions and status checks prior to loan creation.',
                'tech_stack' => ['PHP', 'Laravel', 'PostgreSQL', 'Tailwind CSS'],
                'cover_image' => '/images/projects/project-slot-experiment.svg',
                'repository_url' => null,
                'live_demo_url' => null,
                'year' => '2025',
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 3,
            ],
            [
                'slug' => 'halodaffa',
                'title_id' => 'HaloDaffa Portfolio & Workspace',
                'title_en' => 'HaloDaffa Portfolio & Workspace',
                'category' => 'fullstack',
                'status_id' => 'Aktif Dikembangkan',
                'status_en' => 'Active Production',
                'short_description_id' => 'Portofolio web interaktif dan developer workspace milik Daffa Hafisd Prabowo dengan mode terminal aman, asisten Deva, audio Web Audio API, dan Admin CMS PostgreSQL.',
                'short_description_en' => 'Interactive developer portfolio and workspace built by Daffa Hafisd Prabowo featuring a safe terminal, Deva companion, Web Audio synthesis, and a PostgreSQL Admin CMS.',
                'full_description_id' => 'HaloDaffa dibangun menggunakan Laravel, Inertia.js, React, TypeScript, Tailwind CSS, dan PostgreSQL untuk menyatukan halaman portofolio editorial Soft Light dengan mode Workspace bergaya VS Code, konsol perintah aman, mini-games interaktif, dan panel admin bilingual.',
                'full_description_en' => 'HaloDaffa combines Laravel, Inertia.js, React, TypeScript, Tailwind CSS, and PostgreSQL to unify a Soft Light editorial portfolio with a VS Code-inspired Workspace mode, sandboxed terminal emulator, interactive mini-games, and a bilingual Admin CMS.',
                'problem_statement_id' => 'Portofolio statis sering kali hanya menampilkan daftar tautan tanpa memperlihatkan kualitas arsitektur backend, keamanan input, maupun alur kerja full-stack secara nyata.',
                'problem_statement_en' => 'Static portfolios often list links without demonstrating real backend architecture, input security, or end-to-end full-stack engineering workflows.',
                'objectives_id' => [
                    'Menyediakan etalase proyek dan kompetensi teknis dengan pengelolaan konten penuh melalui PostgreSQL.',
                    'Menghadirkan pengalaman interaktif (Terminal aman, Workspace IDE, Deva Assistant, dan Mini Games) yang tetap cepat dan teruji otomatis.',
                ],
                'objectives_en' => [
                    'Present technical projects and capabilities backed by structured PostgreSQL content management.',
                    'Deliver fast, well-tested interactive experiences including Safe Terminal, IDE Workspace, Deva Assistant, and Mini Games.',
                ],
                'features_id' => [
                    'Portofolio bilingual Indonesia / English dengan SEO dinamis',
                    'Mode Workspace bergaya IDE serta Terminal sandbox aman',
                    'Admin Dashboard terproteksi dengan CRUD, unggah media, dan manajemen pesan kontak',
                ],
                'features_en' => [
                    'Bilingual Indonesian / English portfolio with dynamic SEO metadata',
                    'IDE-inspired Workspace mode and sandboxed terminal console',
                    'Protected Admin Dashboard with CRUD, media uploads, and contact inbox management',
                ],
                'architecture_overview_id' => 'Backend Laravel 13 melayani Inertia.js SSR-free SPA dengan shared props terstruktur, Form Request validation, rate limiting, serta PostgreSQL sebagai penyimpanan utama.',
                'architecture_overview_en' => 'Laravel 13 backend powers an Inertia.js React + TypeScript application with structured shared props, Form Request validation, rate limiting, and PostgreSQL persistence.',
                'database_overview_id' => 'Mencakup tabel profile, projects, project_images, skill_categories, skills, certificates, experiences, social_links, contact_messages, website_settings, translations, dan deva_dialogues.',
                'database_overview_en' => 'Includes normalized tables for profile, projects, project_images, skill_categories, skills, certificates, experiences, social_links, contact_messages, website_settings, translations, and deva_dialogues.',
                'challenges_id' => 'Menjaga tampilan publik tetap ringan, nyaman dibaca, dan responsif sambil menyediakan fitur interaktif yang kaya tanpa membebani performa.',
                'challenges_en' => 'Keeping the public experience lightweight, legible, and responsive while shipping rich interactive tools without hurting performance.',
                'solutions_id' => 'Memisahkan chunk Vite per halaman, membatasi terminal hanya pada perintah sandbox aman, dan melengkapi cakupan pengujian PHPUnit + Vitest.',
                'solutions_en' => 'Configured route-level Vite chunking, strictly sandboxed terminal execution, and verified core flows with PHPUnit and Vitest suites.',
                'tech_stack' => ['PHP', 'Laravel', 'PostgreSQL', 'Inertia.js', 'React', 'TypeScript', 'Tailwind CSS'],
                'cover_image' => '/images/projects/halodaffa-preview.svg',
                'repository_url' => null,
                'live_demo_url' => null,
                'year' => '2026',
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 4,
            ],
        ];

        foreach ($projects as $data) {
            $project = Project::updateOrCreate(['slug' => $data['slug']], $data);

            $captionId = 'Pratinjau arsitektur & antarmuka ' . $data['title_id'];
            $captionEn = $data['title_en'] . ' architecture & interface preview';

            if ($project->images()->count() === 0 && $data['cover_image']) {
                ProjectImage::create([
                    'project_id' => $project->id,
                    'image_path' => $data['cover_image'],
                    'caption_id' => $captionId,
                    'caption_en' => $captionEn,
                    'sort_order' => 1,
                ]);
            }
        }
    }

    private function seedCertificates(): void
    {
        $certs = [
            [
                'title_id' => 'Backend Web Engineering & Laravel Architecture',
                'title_en' => 'Backend Web Engineering & Laravel Architecture',
                'issuer' => 'Kompetensi Rekayasa Backend — HaloDaffa Track',
                'issued_at' => '2025-01-15',
                'credential_id' => 'HD-BE-2025-01',
                'credential_url' => null,
                'image_path' => '/images/certificates/cert-slot-backend.svg',
                'category' => 'Backend',
                'description_id' => 'Rekam kompetensi perancangan REST & Inertia controller, Form Request validation, Eloquent ORM, autentikasi sesi aman, serta pengelolaan skema PostgreSQL.',
                'description_en' => 'Competency milestone covering REST and Inertia controllers, Form Request validation, Eloquent ORM modeling, secure session auth, and PostgreSQL schema design.',
                'sort_order' => 1,
                'is_published' => true,
            ],
            [
                'title_id' => 'Linux System Administration & Cloud Fundamentals',
                'title_en' => 'Linux System Administration & Cloud Fundamentals',
                'issuer' => 'Kompetensi Sistem & Infrastruktur — HaloDaffa Track',
                'issued_at' => '2025-02-20',
                'credential_id' => 'HD-SYS-2025-02',
                'credential_url' => null,
                'image_path' => '/images/certificates/cert-slot-linux.svg',
                'category' => 'Cloud & Linux',
                'description_id' => 'Rekam kompetensi administrasi sistem Linux, alur kerja CLI, manajemen proses dan layanan web, konfigurasi environment aman, serta dasar deployment.',
                'description_en' => 'Competency milestone covering Linux administration, CLI workflows, web service management, secure environment configuration, and deployment fundamentals.',
                'sort_order' => 2,
                'is_published' => true,
            ],
            [
                'title_id' => 'Modern Full-Stack Frontend: React, TypeScript & Inertia.js',
                'title_en' => 'Modern Full-Stack Frontend: React, TypeScript & Inertia.js',
                'issuer' => 'Kompetensi Antarmuka Full-Stack — HaloDaffa Track',
                'issued_at' => '2026-01-10',
                'credential_id' => 'HD-FE-2026-03',
                'credential_url' => null,
                'image_path' => '/images/certificates/cert-slot-frontend.svg',
                'category' => 'Frontend',
                'description_id' => 'Rekam kompetensi pengembangan antarmuka modular menggunakan React 19, TypeScript, Tailwind CSS, serta integrasi end-to-end dengan backend Laravel.',
                'description_en' => 'Competency milestone covering modular UI development with React 19, TypeScript, Tailwind CSS, and cohesive end-to-end integration with Laravel backends.',
                'sort_order' => 3,
                'is_published' => true,
            ],
        ];

        foreach ($certs as $c) {
            Certificate::updateOrCreate(
                ['credential_id' => $c['credential_id']],
                $c
            );
        }
    }

    private function seedExperiences(): void
    {
        $items = [
            [
                'position_id' => 'Pengembang Full-Stack & Pembuat HaloDaffa',
                'position_en' => 'Full-Stack Developer & HaloDaffa Creator',
                'organization' => 'HaloDaffa (Proyek Mandiri)',
                'start_date' => '2026',
                'end_date' => null,
                'is_current' => true,
                'description_id' => 'Merancang dan mengimplementasikan portofolio full-stack HaloDaffa menggunakan Laravel, Inertia.js, React, TypeScript, dan PostgreSQL lengkap dengan sistem bilingual, admin dashboard, mode terminal aman, dan asisten Deva.',
                'description_en' => 'Architected and built the HaloDaffa full-stack portfolio using Laravel, Inertia.js, React, TypeScript, and PostgreSQL with bilingual localization, admin dashboard, safe terminal mode, and Deva companion.',
                'responsibilities_id' => [
                    'Merancang skema PostgreSQL relasional dengan dukungan konten bilingual.',
                    'Membangun Admin Dashboard terproteksi untuk manajemen CRUD dan unggah media.',
                    'Menulis pengujian backend PHPUnit serta pengujian antarmuka Vitest.',
                ],
                'responsibilities_en' => [
                    'Designed relational PostgreSQL schemas supporting bilingual content.',
                    'Built a protected Admin Dashboard for full CRUD and media uploads.',
                    'Authored PHPUnit backend tests and Vitest frontend tests.',
                ],
                'technologies' => ['Laravel', 'PostgreSQL', 'Inertia.js', 'React', 'TypeScript'],
                'sort_order' => 1,
                'is_published' => true,
            ],
            [
                'position_id' => 'Pengembang Aplikasi Web Berbasis Proyek',
                'position_en' => 'Project-Based Web Application Developer',
                'organization' => 'RANUSA, Kampung Trimulyo & Perpus Pintar',
                'start_date' => '2025',
                'end_date' => '2026',
                'is_current' => false,
                'description_id' => 'Mengembangkan beberapa proyek sistem informasi berbasis Laravel termasuk RANUSA, portal Kampung Trimulyo, dan sistem manajemen perpustakaan Perpus Pintar.',
                'description_en' => 'Developed several Laravel-based information systems including RANUSA, the Kampung Trimulyo portal, and the Perpus Pintar library management system.',
                'responsibilities_id' => [
                    'Menyusun model data, validasi masukan, dan relasi tabel.',
                    'Membangun antarmuka pengguna yang dapat diakses di perangkat seluler dan desktop.',
                ],
                'responsibilities_en' => [
                    'Structured data models, input validation, and table relationships.',
                    'Built user interfaces accessible across mobile and desktop devices.',
                ],
                'technologies' => ['PHP', 'Laravel', 'SQL', 'Tailwind CSS'],
                'sort_order' => 2,
                'is_published' => true,
            ],
        ];

        foreach ($items as $exp) {
            Experience::updateOrCreate(
                ['organization' => $exp['organization'], 'start_date' => $exp['start_date']],
                $exp
            );
        }
    }

    private function seedSocialLinks(): void
    {
        $links = [
            [
                'platform' => 'github',
                'label' => 'GitHub (@halodaffa)',
                'url' => 'https://github.com/halodaffa',
                'icon' => 'github',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'platform' => 'linkedin',
                'label' => 'LinkedIn — Daffa Hafisd Prabowo',
                'url' => 'https://linkedin.com/in/daffa-hafisd-prabowo',
                'icon' => 'linkedin',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'platform' => 'email',
                'label' => 'Email Resmi',
                'url' => 'mailto:hello@halodaffa.dev',
                'icon' => 'mail',
                'sort_order' => 3,
                'is_active' => true,
            ],
        ];

        foreach ($links as $link) {
            SocialLink::updateOrCreate(['platform' => $link['platform']], $link);
        }
    }

    private function seedSettings(): void
    {
        $settings = [
            [
                'key' => 'site_title',
                'value_id' => 'HaloDaffa — Daffa Hafisd Prabowo | Developer Portfolio',
                'value_en' => 'HaloDaffa — Daffa Hafisd Prabowo | Developer Portfolio',
                'group' => 'seo',
            ],
            [
                'key' => 'meta_description',
                'value_id' => 'Portofolio pengembang pribadi milik Daffa Hafisd Prabowo dengan fokus backend Laravel, PostgreSQL, mode terminal aman, dan asisten Deva.',
                'value_en' => 'Personal developer portfolio of Daffa Hafisd Prabowo focused on Laravel backend, PostgreSQL, safe terminal mode, and Deva companion.',
                'group' => 'seo',
            ],
            [
                'key' => 'default_locale',
                'value_id' => 'id',
                'value_en' => 'id',
                'group' => 'general',
            ],
            [
                'key' => 'footer_tagline',
                'value_id' => 'Dirancang dan dibangun oleh Daffa Hafisd Prabowo.',
                'value_en' => 'Designed and engineered by Daffa Hafisd Prabowo.',
                'group' => 'general',
            ],
        ];

        foreach ($settings as $item) {
            WebsiteSetting::updateOrCreate(['key' => $item['key']], $item);
        }
    }

    private function seedTranslations(): void
    {
        $rows = [
            ['group' => 'hero', 'key' => 'badge', 'text_id' => 'Portofolio Pengembang', 'text_en' => 'Developer Portfolio'],
            ['group' => 'hero', 'key' => 'cta_projects', 'text_id' => 'Lihat Proyek', 'text_en' => 'Explore Projects'],
            ['group' => 'hero', 'key' => 'cta_contact', 'text_id' => 'Hubungi Saya', 'text_en' => 'Contact Me'],
            ['group' => 'contact', 'key' => 'intro', 'text_id' => 'Kirim pesan untuk diskusi proyek, kolaborasi backend, atau peluang kerja sama.', 'text_en' => 'Send a message for project inquiries, backend collaboration, or engineering opportunities.'],
        ];

        foreach ($rows as $row) {
            Translation::updateOrCreate(
                ['group' => $row['group'], 'key' => $row['key']],
                ['text_id' => $row['text_id'], 'text_en' => $row['text_en']]
            );
        }
    }

    private function seedDevaDialogues(): void
    {
        $dialogues = [
            [
                'key' => 'greeting_home',
                'context' => 'home',
                'text_id' => 'Halo! Selamat datang di HaloDaffa. Aku Deva, mau mencari proyek Daffa?',
                'text_en' => 'Hello! Welcome to HaloDaffa. I\'m Deva. Would you like to explore Daffa\'s projects?',
                'state' => 'greeting',
            ],
            [
                'key' => 'context_about',
                'context' => 'about',
                'text_id' => 'Di halaman ini kamu bisa membaca profil, cara berpikir, dan ringkasan JSON milik Daffa.',
                'text_en' => 'Here you can read Daffa\'s profile, engineering mindset, and structured JSON summary.',
                'state' => 'speaking',
            ],
            [
                'key' => 'context_skills',
                'context' => 'skills',
                'text_id' => 'Ini peta keahlian Daffa dari backend Laravel dan PostgreSQL hingga frontend TypeScript.',
                'text_en' => 'This is Daffa\'s technical stack from Laravel and PostgreSQL to TypeScript frontends.',
                'state' => 'speaking',
            ],
            [
                'key' => 'context_projects',
                'context' => 'projects',
                'text_id' => 'Sepertinya kamu sedang melihat bagian Proyek. Pilih proyek seperti RANUSA, Kampung Trimulyo, atau Perpus Pintar!',
                'text_en' => 'Looks like you are exploring Projects. Check out RANUSA, Kampung Trimulyo, or Perpus Pintar!',
                'state' => 'speaking',
            ],
            [
                'key' => 'context_certificates',
                'context' => 'certificates',
                'text_id' => 'Semua sertifikat ada di sini. Klik gambar untuk melihat pratinjau ukuran penuh.',
                'text_en' => 'All certificates are listed here. Click any image to inspect a full-size preview.',
                'state' => 'speaking',
            ],
            [
                'key' => 'context_experience',
                'context' => 'experience',
                'text_id' => 'Bagian ini menampilkan lini masa pengalaman dan proyek nyata Daffa.',
                'text_en' => 'This timeline highlights Daffa\'s engineering experience and real-world projects.',
                'state' => 'speaking',
            ],
            [
                'key' => 'context_contact',
                'context' => 'contact',
                'text_id' => 'Isi formulir ini untuk mengirim pesan langsung ke Daffa melalui sistem PostgreSQL HaloDaffa.',
                'text_en' => 'Fill out this form to send a message directly to Daffa via HaloDaffa.',
                'state' => 'speaking',
            ],
            [
                'key' => 'context_terminal',
                'context' => 'terminal',
                'text_id' => 'Mode Terminal aktif. Ketik help atau deva guide untuk melihat daftar perintah aman.',
                'text_en' => 'Terminal Mode is active. Type help or deva guide to inspect safe commands.',
                'state' => 'speaking',
            ],
            [
                'key' => 'context_games',
                'context' => 'games',
                'text_id' => 'Selamat datang di Mini Games! Coba Snake, Code Typing Challenge, Terminal Puzzle, atau Memory Match.',
                'text_en' => 'Welcome to Mini Games! Try Snake, Code Typing Challenge, Terminal Puzzle, or Memory Match.',
                'state' => 'greeting',
            ],
            [
                'key' => 'context_workspace',
                'context' => 'workspace',
                'text_id' => 'Mode Workspace IDE aktif. Jelajahi berkas proyek dan terminal terintegrasi langsung dari sidebar.',
                'text_en' => 'Workspace IDE mode is active. Browse project files and the integrated terminal right from the sidebar.',
                'state' => 'speaking',
            ],
            [
                'key' => 'context_project_detail',
                'context' => 'projectDetail',
                'text_id' => 'Kamu sedang melihat arsitektur detail proyek. Klik gambar untuk memperbesar pratinjau.',
                'text_en' => 'You are inspecting detailed project architecture. Click any screenshot to zoom in.',
                'state' => 'speaking',
            ],
        ];

        foreach ($dialogues as $d) {
            DevaDialogue::updateOrCreate(
                ['key' => $d['key']],
                [
                    'context' => $d['context'],
                    'text_id' => $d['text_id'],
                    'text_en' => $d['text_en'],
                    'state' => $d['state'],
                    'is_active' => true,
                ]
            );
        }
    }
}
