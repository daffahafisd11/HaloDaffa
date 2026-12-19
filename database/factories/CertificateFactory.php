<?php

namespace Database\Factories;

use App\Models\Certificate;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Certificate>
 */
class CertificateFactory extends Factory
{
    public function definition(): array
    {
        $title = $this->faker->sentence(3);

        return [
            'title_id' => $title,
            'title_en' => $title,
            'issuer' => $this->faker->company(),
            'issued_at' => '2025-06-01',
            'credential_id' => strtoupper($this->faker->bothify('CERT-####-????')),
            'category' => $this->faker->randomElement(['Backend', 'Cloud & Linux', 'Frontend']),
            'description_id' => $this->faker->sentence(),
            'description_en' => $this->faker->sentence(),
            'sort_order' => 10,
            'is_published' => true,
        ];
    }
}
