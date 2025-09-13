<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Employee>
 */
class EmployeeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'employee_id' => 'EMP' . fake()->unique()->numerify('####'),
            'name' => fake()->name(),
            'phone' => fake()->phoneNumber(),
            'quotes' => fake()->sentence(6),
        ];
    }

    /**
     * Indicate that the employee has no quotes.
     */
    public function withoutQuotes(): static
    {
        return $this->state(fn (array $attributes) => [
            'quotes' => null,
        ]);
    }

    /**
     * Indicate that the employee has no phone.
     */
    public function withoutPhone(): static
    {
        return $this->state(fn (array $attributes) => [
            'phone' => null,
        ]);
    }
}