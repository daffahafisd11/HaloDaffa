<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_admin')->default(false)->after('password');
        });

        Schema::create('profiles', function (Blueprint $table) {
            $table->id();
            $table->string('brand_name', 80)->default('HaloDaffa');
            $table->string('owner_name', 120)->default('Daffa Hafisd Prabowo');
            $table->string('handle', 60)->default('daffa');
            $table->string('avatar_path')->nullable();
            $table->string('location', 120)->default('Indonesia');
            $table->string('role_id', 160);
            $table->string('role_en', 160);
            $table->string('headline_id', 220);
            $table->string('headline_en', 220);
            $table->text('summary_id');
            $table->text('summary_en');
            $table->text('bio_id');
            $table->text('bio_en');
            $table->text('backend_focus_id');
            $table->text('backend_focus_en');
            $table->text('fullstack_interest_id');
            $table->text('fullstack_interest_en');
            $table->text('thinking_style_id');
            $table->text('thinking_style_en');
            $table->jsonb('currently_learning')->default('[]');
            $table->text('career_goal_id');
            $table->text('career_goal_en');
            $table->jsonb('workstation_profile')->default('{}');
            $table->timestamps();
        });

        Schema::create('skill_categories', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 80)->unique();
            $table->string('name_id', 120);
            $table->string('name_en', 120);
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('skills', function (Blueprint $table) {
            $table->id();
            $table->foreignId('skill_category_id')->constrained('skill_categories')->cascadeOnDelete();
            $table->string('name', 120);
            $table->string('icon', 60)->default('code');
            $table->text('description_id');
            $table->text('description_en');
            $table->string('proficiency_label_id', 60)->nullable();
            $table->string('proficiency_label_en', 60)->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['skill_category_id', 'is_active', 'sort_order']);
        });

        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 120)->unique();
            $table->string('title_id', 160);
            $table->string('title_en', 160);
            $table->string('category', 60);
            $table->string('status_id', 80);
            $table->string('status_en', 80);
            $table->text('short_description_id');
            $table->text('short_description_en');
            $table->text('full_description_id');
            $table->text('full_description_en');
            $table->text('problem_statement_id');
            $table->text('problem_statement_en');
            $table->jsonb('objectives_id')->default('[]');
            $table->jsonb('objectives_en')->default('[]');
            $table->jsonb('features_id')->default('[]');
            $table->jsonb('features_en')->default('[]');
            $table->text('architecture_overview_id');
            $table->text('architecture_overview_en');
            $table->text('database_overview_id')->nullable();
            $table->text('database_overview_en')->nullable();
            $table->text('challenges_id')->nullable();
            $table->text('challenges_en')->nullable();
            $table->text('solutions_id')->nullable();
            $table->text('solutions_en')->nullable();
            $table->jsonb('tech_stack')->default('[]');
            $table->string('cover_image')->nullable();
            $table->string('repository_url')->nullable();
            $table->string('live_demo_url')->nullable();
            $table->string('year', 16)->default('2026');
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_published')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->softDeletes();

            $table->index(['is_published', 'is_featured', 'sort_order']);
        });

        Schema::create('project_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('projects')->cascadeOnDelete();
            $table->string('image_path');
            $table->string('caption_id', 180)->nullable();
            $table->string('caption_en', 180)->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('certificates', function (Blueprint $table) {
            $table->id();
            $table->string('title_id', 180);
            $table->string('title_en', 180);
            $table->string('issuer', 140);
            $table->date('issued_at')->nullable();
            $table->string('credential_id', 140)->nullable();
            $table->string('credential_url')->nullable();
            $table->string('image_path')->nullable();
            $table->string('category', 80)->default('Backend');
            $table->text('description_id')->nullable();
            $table->text('description_en')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
            $table->softDeletes();

            $table->index(['is_published', 'category', 'sort_order']);
        });

        Schema::create('experiences', function (Blueprint $table) {
            $table->id();
            $table->string('position_id', 160);
            $table->string('position_en', 160);
            $table->string('organization', 160);
            $table->string('start_date', 40);
            $table->string('end_date', 40)->nullable();
            $table->boolean('is_current')->default(false);
            $table->text('description_id');
            $table->text('description_en');
            $table->jsonb('responsibilities_id')->default('[]');
            $table->jsonb('responsibilities_en')->default('[]');
            $table->jsonb('technologies')->default('[]');
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('social_links', function (Blueprint $table) {
            $table->id();
            $table->string('platform', 60);
            $table->string('label', 120);
            $table->string('url', 255);
            $table->string('icon', 60)->default('link');
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('website_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key', 100)->unique();
            $table->text('value_id')->nullable();
            $table->text('value_en')->nullable();
            $table->string('group', 60)->default('general');
            $table->timestamps();
        });

        Schema::create('translations', function (Blueprint $table) {
            $table->id();
            $table->string('group', 60);
            $table->string('key', 100);
            $table->text('text_id');
            $table->text('text_en');
            $table->timestamps();

            $table->unique(['group', 'key']);
        });

        Schema::create('deva_dialogues', function (Blueprint $table) {
            $table->id();
            $table->string('key', 80)->unique();
            $table->string('context', 60)->default('general');
            $table->text('text_id');
            $table->text('text_en');
            $table->string('state', 30)->default('speaking');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('deva_dialogues');
        Schema::dropIfExists('translations');
        Schema::dropIfExists('website_settings');
        Schema::dropIfExists('social_links');
        Schema::dropIfExists('experiences');
        Schema::dropIfExists('certificates');
        Schema::dropIfExists('project_images');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('skills');
        Schema::dropIfExists('skill_categories');
        Schema::dropIfExists('profiles');
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('is_admin');
        });
    }
};
