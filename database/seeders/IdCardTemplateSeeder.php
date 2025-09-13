<?php

namespace Database\Seeders;

use App\Models\IdCardTemplate;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class IdCardTemplateSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        IdCardTemplate::create([
            'name' => 'Classic Blue',
            'description' => 'Professional blue theme with modern layout',
            'layout_config' => [
                'front' => [
                    'background_color' => '#2563eb',
                    'text_color' => '#ffffff',
                    'name_position' => ['x' => 60, 'y' => 120],
                    'id_position' => ['x' => 60, 'y' => 150],
                    'logo_position' => ['x' => 30, 'y' => 30],
                    'photo_position' => ['x' => 200, 'y' => 80],
                ],
                'back' => [
                    'background_color' => '#f1f5f9',
                    'text_color' => '#1e293b',
                    'barcode_position' => ['x' => 60, 'y' => 100],
                    'quotes_position' => ['x' => 60, 'y' => 160],
                ],
            ],
            'is_active' => true,
        ]);

        IdCardTemplate::create([
            'name' => 'Elegant White',
            'description' => 'Clean white design with blue accents',
            'layout_config' => [
                'front' => [
                    'background_color' => '#ffffff',
                    'text_color' => '#1e293b',
                    'name_position' => ['x' => 70, 'y' => 130],
                    'id_position' => ['x' => 70, 'y' => 160],
                    'logo_position' => ['x' => 40, 'y' => 40],
                    'photo_position' => ['x' => 180, 'y' => 90],
                ],
                'back' => [
                    'background_color' => '#e2e8f0',
                    'text_color' => '#374151',
                    'barcode_position' => ['x' => 70, 'y' => 110],
                    'quotes_position' => ['x' => 70, 'y' => 170],
                ],
            ],
            'is_active' => true,
        ]);

        IdCardTemplate::create([
            'name' => 'Corporate Green',
            'description' => 'Professional green theme for corporate environment',
            'layout_config' => [
                'front' => [
                    'background_color' => '#16a34a',
                    'text_color' => '#ffffff',
                    'name_position' => ['x' => 55, 'y' => 125],
                    'id_position' => ['x' => 55, 'y' => 155],
                    'logo_position' => ['x' => 25, 'y' => 25],
                    'photo_position' => ['x' => 190, 'y' => 85],
                ],
                'back' => [
                    'background_color' => '#f0fdf4',
                    'text_color' => '#166534',
                    'barcode_position' => ['x' => 55, 'y' => 105],
                    'quotes_position' => ['x' => 55, 'y' => 165],
                ],
            ],
            'is_active' => true,
        ]);
    }
}