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
                'description' => 'Installations, dépannages et mises aux normes électriques.',
                'sort_order' => 1,
                'services' => [
                    ['name' => 'Installation électrique', 'slug' => 'installation-electrique'],
                    ['name' => 'Dépannage électrique', 'slug' => 'depannage-electrique'],
                    ['name' => 'Mise aux normes', 'slug' => 'mise-aux-normes'],
                    ['name' => 'Éclairage intérieur et extérieur', 'slug' => 'eclairage'],
                ],
            ],
            [
                'name' => 'Plomberie',
                'slug' => 'plomberie',
                'description' => 'Fuites, sanitaires, canalisations et chauffe-eau.',
                'sort_order' => 2,
                'services' => [
                    ['name' => 'Réparation de fuite', 'slug' => 'reparation-de-fuite'],
                    ['name' => 'Installation de robinet', 'slug' => 'installation-de-robinet'],
                    ['name' => 'Débouchage de canalisation', 'slug' => 'debouchage-de-canalisation'],
                    ['name' => 'Installation chauffe-eau', 'slug' => 'installation-chauffe-eau'],
                ],
            ],
            [
                'name' => 'Climatisation',
                'slug' => 'climatisation',
                'description' => 'Pose, entretien et dépannage des systèmes de froid.',
                'sort_order' => 3,
                'services' => [
                    ['name' => 'Installation climatisation', 'slug' => 'installation-climatisation'],
                    ['name' => 'Entretien climatisation', 'slug' => 'entretien-climatisation'],
                    ['name' => 'Dépannage froid', 'slug' => 'depannage-froid'],
                    ['name' => 'Recharge de gaz', 'slug' => 'recharge-gaz'],
                ],
            ],
            [
                'name' => 'Menuiserie',
                'slug' => 'menuiserie',
                'description' => 'Bois, portes, fenêtres, placards et meubles sur mesure.',
                'sort_order' => 4,
                'services' => [
                    ['name' => 'Fabrication de meubles', 'slug' => 'fabrication-meubles'],
                    ['name' => 'Pose de portes et fenêtres', 'slug' => 'pose-portes-fenetres'],
                    ['name' => 'Placards et dressings', 'slug' => 'placards-dressings'],
                    ['name' => 'Réparation bois', 'slug' => 'reparation-bois'],
                ],
            ],
            [
                'name' => 'Maçonnerie',
                'slug' => 'maconnerie',
                'description' => 'Gros œuvre, enduits, dalles et petites constructions.',
                'sort_order' => 5,
                'services' => [
                    ['name' => 'Construction de mur', 'slug' => 'construction-mur'],
                    ['name' => 'Enduit et crépis', 'slug' => 'enduit-crepis'],
                    ['name' => 'Dalle et chape', 'slug' => 'dalle-chape'],
                    ['name' => 'Réparation fissure', 'slug' => 'reparation-fissure'],
                ],
            ],
            [
                'name' => 'Peinture',
                'slug' => 'peinture',
                'description' => 'Peinture intérieure, extérieure et finitions murales.',
                'sort_order' => 6,
                'services' => [
                    ['name' => 'Peinture intérieure', 'slug' => 'peinture-interieure'],
                    ['name' => 'Peinture extérieure', 'slug' => 'peinture-exterieure'],
                    ['name' => 'Enduit décoratif', 'slug' => 'enduit-decoratif', 'is_active' => false],
                    ['name' => 'Ponçage et préparation', 'slug' => 'poncage-preparation'],
                ],
            ],
            [
                'name' => 'Carrelage',
                'slug' => 'carrelage',
                'description' => 'Pose de carrelage, faïence et sols.',
                'sort_order' => 7,
                'services' => [
                    ['name' => 'Pose de carrelage sol', 'slug' => 'pose-carrelage-sol'],
                    ['name' => 'Faïence salle de bain', 'slug' => 'faience-salle-de-bain'],
                    ['name' => 'Joints et rénovation', 'slug' => 'joints-renovation'],
                ],
            ],
            [
                'name' => 'Soudure',
                'slug' => 'soudure',
                'description' => 'Ferronnerie, grilles, portails et structures métalliques.',
                'sort_order' => 8,
                'services' => [
                    ['name' => 'Grille et portail', 'slug' => 'grille-portail'],
                    ['name' => 'Soudure fer', 'slug' => 'soudure-fer'],
                    ['name' => 'Garde-corps', 'slug' => 'garde-corps'],
                ],
            ],
            [
                'name' => 'Serrurerie',
                'slug' => 'serrurerie',
                'description' => 'Ouverture de porte, changement de serrure et blindage.',
                'sort_order' => 9,
                'services' => [
                    ['name' => 'Ouverture de porte', 'slug' => 'ouverture-porte'],
                    ['name' => 'Changement de serrure', 'slug' => 'changement-serrure'],
                    ['name' => 'Blindage de porte', 'slug' => 'blindage-porte'],
                ],
            ],
            [
                'name' => 'Toiture',
                'slug' => 'toiture',
                'description' => 'Couverture, gouttières et étanchéité.',
                'sort_order' => 10,
                'services' => [
                    ['name' => 'Réparation de toiture', 'slug' => 'reparation-toiture'],
                    ['name' => 'Pose de tôle', 'slug' => 'pose-tole'],
                    ['name' => 'Gouttières', 'slug' => 'gouttieres'],
                ],
            ],
            [
                'name' => 'Jardinage',
                'slug' => 'jardinage',
                'description' => 'Entretien d’espaces verts, haies et petits aménagements.',
                'sort_order' => 11,
                'services' => [
                    ['name' => 'Tonte et débroussaillage', 'slug' => 'tonte-debroussaillage'],
                    ['name' => 'Taille de haies', 'slug' => 'taille-haies'],
                    ['name' => 'Aménagement de jardin', 'slug' => 'amenagement-jardin'],
                ],
            ],
            [
                'name' => 'Nettoyage',
                'slug' => 'nettoyage',
                'description' => 'Ménage, fin de chantier et entretien de locaux.',
                'sort_order' => 12,
                'services' => [
                    ['name' => 'Ménage à domicile', 'slug' => 'menage-domicile'],
                    ['name' => 'Nettoyage fin de chantier', 'slug' => 'nettoyage-fin-chantier'],
                    ['name' => 'Vitres et façades', 'slug' => 'vitres-facades'],
                ],
            ],
            [
                'name' => 'Mécanique auto',
                'slug' => 'mecanique-auto',
                'description' => 'Entretien et dépannage de véhicules légers.',
                'sort_order' => 13,
                'services' => [
                    ['name' => 'Vidange et entretien', 'slug' => 'vidange-entretien'],
                    ['name' => 'Diagnostic panne', 'slug' => 'diagnostic-panne'],
                    ['name' => 'Freins et pneus', 'slug' => 'freins-pneus'],
                ],
            ],
            [
                'name' => 'Coiffure',
                'slug' => 'coiffure',
                'description' => 'Coupe, tresses, soins et coiffure à domicile.',
                'sort_order' => 14,
                'services' => [
                    ['name' => 'Coupe femme', 'slug' => 'coupe-femme'],
                    ['name' => 'Coupe homme', 'slug' => 'coupe-homme'],
                    ['name' => 'Tresses et nattes', 'slug' => 'tresses-nattes'],
                ],
            ],
            [
                'name' => 'Couture',
                'slug' => 'couture',
                'description' => 'Retouches, confection et tenues sur mesure.',
                'sort_order' => 15,
                'services' => [
                    ['name' => 'Retouche vêtement', 'slug' => 'retouche-vetement'],
                    ['name' => 'Confection sur mesure', 'slug' => 'confection-sur-mesure'],
                    ['name' => 'Tenue de cérémonie', 'slug' => 'tenue-ceremonie'],
                ],
            ],
            [
                'name' => 'Réparation informatique',
                'slug' => 'reparation-informatique',
                'description' => 'Dépannage ordinateurs, réseaux et logiciels.',
                'sort_order' => 16,
                'services' => [
                    ['name' => 'Dépannage ordinateur', 'slug' => 'depannage-ordinateur'],
                    ['name' => 'Installation logiciel', 'slug' => 'installation-logiciel'],
                    ['name' => 'Réseau et Wi-Fi', 'slug' => 'reseau-wifi'],
                ],
            ],
            [
                'name' => 'Réparation électroménager',
                'slug' => 'reparation-electromenager',
                'description' => 'Réparation de réfrigérateurs, machines à laver et cuisinières.',
                'sort_order' => 17,
                'services' => [
                    ['name' => 'Réfrigérateur', 'slug' => 'refrigerateur'],
                    ['name' => 'Machine à laver', 'slug' => 'machine-a-laver'],
                    ['name' => 'Cuisinière et four', 'slug' => 'cuisiniere-four'],
                ],
            ],
            [
                'name' => 'Tapisserie',
                'slug' => 'tapisserie',
                'description' => 'Catégorie désactivée pour les tests de filtres catalogue.',
                'sort_order' => 18,
                'is_active' => false,
                'services' => [
                    ['name' => 'Réfection de siège', 'slug' => 'refection-siege', 'is_active' => false],
                    ['name' => 'Pose de tissu mural', 'slug' => 'pose-tissu-mural', 'is_active' => false],
                ],
            ],
        ];

        foreach ($catalog as $item) {
            $category = Category::query()->updateOrCreate(
                ['slug' => $item['slug']],
                [
                    'name' => $item['name'],
                    'description' => $item['description'] ?? null,
                    'is_active' => $item['is_active'] ?? true,
                    'sort_order' => $item['sort_order'],
                ]
            );

            foreach ($item['services'] as $index => $service) {
                $category->services()->updateOrCreate(
                    ['slug' => $service['slug']],
                    [
                        'name' => $service['name'],
                        'description' => $service['description'] ?? null,
                        'is_active' => $service['is_active'] ?? true,
                        'sort_order' => $index + 1,
                    ]
                );
            }
        }
    }
}
