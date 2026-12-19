<?php

namespace Database\Factories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    public function definition(): array
    {
        $title = $this->faker->unique()->words(3, true);

        return [
            'slug' => Str::slug($title),
            'title_id' => $title,
            'title_en' => $title,
            'category' => $this->faker->randomElement(['backend', 'fullstack', 'tooling']),
            'status_id' => 'Aktif Dikembangkan',
            'status_en' => 'In Development',
            'short_description_id' => $this->faker->sentence(),
            'short_description_en' => $this->faker->sentence(),
            'full_description_id' => $this->faker->paragraph(),
            'full_description_en' => $this->faker->paragraph(),
            'problem_statement_id' => $this->faker->sentence(),
            'problem_statement_en' => $this->faker->sentence(),
            'objectives_id' => ['Membangun sistem terstruktur'],
            'objectives_en' => ['Build structured system'],
            'features_id' => ['REST API & Validasi'],
            'features_en' => ['REST API & Validation'],
            'architecture_overview_id' => $this->faker->paragraph(),
            'architecture_overview_en' => $this->faker->paragraph(),
            'tech_stack' => ['Laravel', 'PostgreSQL', 'TypeScript'],
            'year' => '2026',
            'is_featured' => false,
            'is_published' => true,
            'sort_order' => 10,
        ];
    }
}
