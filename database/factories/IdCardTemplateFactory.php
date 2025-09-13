<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\IdCardTemplate>
 */
class IdCardTemplateFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => 'Template ' . fake()->unique()->word(),
            'description' => fake()->sentence(),
            'layout_config' => [
                'front' => [
                    'background_color' => fake()->hexColor(),
                    'name_position' => ['x' => 50, 'y' => 100],
                    'id_position' => ['x' => 50, 'y' => 130],
                    'logo_position' => ['x' => 20, 'y' => 20],
                ],
                'back' => [
                    'background_color' => fake()->hexColor(),
                    'barcode_position' => ['x' => 50, 'y' => 80],
                    'quotes_position' => ['x' => 50, 'y' => 140],
                ],
            ],
            'is_active' => fake()->boolean(80),
        ];
    }

    /**
     * Indicate that the template is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => false,
        ]);
    }

    /**
     * Create a modern template design.
     */
    public function modern(): static
    {
        return $this->state(fn (array $attributes) => [
            'name' => 'Modern Design',
            'layout_config' => [
                'front' => [
                    'background_color' => '#ffffff',
                    'name_position' => ['x' => 60, 'y' => 120],
                    'id_position' => ['x' => 60, 'y' => 150],
                    'logo_position' => ['x' => 30, 'y' => 30],
                ],
                'back' => [
                    'background_color' => '#f8f9fa',
                    'barcode_position' => ['x' => 60, 'y' => 100],
                    'quotes_position' => ['x' => 60, 'y' => 160],
                ],
            ],
        ]);
    }
}