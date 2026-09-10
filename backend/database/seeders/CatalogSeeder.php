<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        $catalog = [
            [
                'name' => 'Électricité',
                'slug' => 'electricite',
                'sort_order' => 1,
                'services' => [
                    ['name' => 'Installation électrique', 'slug' => 'installation-electrique'],
                    ['name' => 'Dépannage électrique', 'slug' => 'depannage-electrique'],
                    ['name' => 'Mise aux normes', 'slug' => 'mise-aux-normes'],
                ],
            ],
            [
                'name' => 'Plomberie',
                'slug' => 'plomberie',
                'sort_order' => 2,
                'services' => [
                    ['name' => 'Réparation de fuite', 'slug' => 'reparation-de-fuite'],
                    ['name' => 'Installation de robinet', 'slug' => 'installation-de-robinet'],
                    ['name' => 'Débouchage de canalisation', 'slug' => 'debouchage-de-canalisation'],
                ],
            ],
            [
                'name' => 'Climatisation',
                'slug' => 'climatisation',
                'sort_order' => 3,
                'services' => [
                    ['name' => 'Installation climatisation', 'slug' => 'installation-climatisation'],
                    ['name' => 'Entretien climatisation', 'slug' => 'entretien-climatisation'],
                    ['name' => 'Dépannage froid', 'slug' => 'depannage-froid'],
                ],
            ],
        ];

        foreach ($catalog as $item) {
            $category = Category::query()->updateOrCreate(
                ['slug' => $item['slug']],
                [
                    'name' => $item['name'],
                    'is_active' => true,
                    'sort_order' => $item['sort_order'],
                ]
            );

            foreach ($item['services'] as $index => $service) {
                $category->services()->updateOrCreate(
                    ['slug' => $service['slug']],
                    [
                        'name' => $service['name'],
                        'is_active' => true,
                        'sort_order' => $index + 1,
                    ]
                );
            }
        }
    }
}
