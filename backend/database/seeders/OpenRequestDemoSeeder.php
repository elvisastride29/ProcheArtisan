<?php

namespace Database\Seeders;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\RequestEventType;
use App\Enums\RequestModerationStatus;
use App\Enums\ServiceRequestStatus;
use App\Enums\SubscriptionStatus;
use App\Enums\UserRole;
use App\Models\ArtisanProfile;
use App\Models\ArtisanService;
use App\Models\Category;
use App\Models\Location;
use App\Models\RequestEvent;
use App\Models\Service;
use App\Models\ServiceRequest;
use App\Models\Subscription;
use App\Models\SubscriptionPlan;
use App\Models\User;
use App\Support\PlanCatalog;
use Illuminate\Database\Seeder;
use Illuminate\Support\Collection;

class OpenRequestDemoSeeder extends Seeder
{
    private const REQUEST_COUNT = 180;

    public function run(): void
    {
        $this->call([
            CatalogSeeder::class,
            SubscriptionPlanSeeder::class,
            SettingsSeeder::class,
        ]);

        $clients = User::query()
            ->where('role', UserRole::Client)
            ->where('account_status', AccountStatus::Active)
            ->orderBy('id')
            ->get();

        if ($clients->isEmpty()) {
            $this->command?->warn('Aucun client de démo : exécutez d’abord DemoDataSeeder.');

            return;
        }

        $admin = User::query()->where('email', 'admin@procheartisan.test')->first();
        $this->seedPriorityArtisans();
        $this->seedOpenRequests($clients->all(), $admin);
    }

    private function seedPriorityArtisans(): void
    {
        $premium = SubscriptionPlan::query()->where('slug', PlanCatalog::PREMIUM)->firstOrFail();
        $free = SubscriptionPlan::query()->where('slug', PlanCatalog::FREE)->firstOrFail();
        $plumbing = Category::query()->where('slug', 'plomberie')->with('services')->firstOrFail();
        $electricity = Category::query()->where('slug', 'electricite')->with('services')->firstOrFail();

        $artisans = [
            [
                'email' => 'plombier.premium.a@procheartisan.test',
                'first' => 'Koffi',
                'last' => 'Agossou',
                'display' => 'Plomberie Premium Agossou',
                'category' => $plumbing,
                'plan' => $premium,
                'status' => SubscriptionStatus::Active,
                'ends_at' => now()->addDays(20),
            ],
            [
                'email' => 'plombier.premium.b@procheartisan.test',
                'first' => 'Aïcha',
                'last' => 'Dossou',
                'display' => 'Plomberie Premium Dossou',
                'category' => $plumbing,
                'plan' => $premium,
                'status' => SubscriptionStatus::Active,
                'ends_at' => now()->addDays(12),
            ],
            [
                'email' => 'plombier.gratuit@procheartisan.test',
                'first' => 'Serge',
                'last' => 'Hounsou',
                'display' => 'Plomberie Hounsou',
                'category' => $plumbing,
                'plan' => $free,
                'status' => SubscriptionStatus::Active,
                'ends_at' => null,
            ],
            [
                'email' => 'plombier.expire@procheartisan.test',
                'first' => 'Mariam',
                'last' => 'Zinsou',
                'display' => 'Plomberie Zinsou (expiré)',
                'category' => $plumbing,
                'plan' => $premium,
                'status' => SubscriptionStatus::Expired,
                'ends_at' => now()->subDays(8),
            ],
            [
                'email' => 'electricien.premium@procheartisan.test',
                'first' => 'Jean',
                'last' => 'Tchibozo',
                'display' => 'Électricité Premium Tchibozo',
                'category' => $electricity,
                'plan' => $premium,
                'status' => SubscriptionStatus::Active,
                'ends_at' => now()->addDays(18),
            ],
        ];

        foreach ($artisans as $index => $row) {
            $user = User::query()->updateOrCreate(
                ['email' => $row['email']],
                [
                    'role' => UserRole::Artisan,
                    'account_status' => AccountStatus::Active,
                    'first_name' => $row['first'],
                    'last_name' => $row['last'],
                    'password' => 'password',
                    'phone' => sprintf('+229 91 00 00 %02d', $index + 1),
                    'email_verified_at' => now()->subDays(10),
                ]
            );

            $profile = ArtisanProfile::query()->updateOrCreate(
                ['user_id' => $user->id],
                [
                    'category_id' => $row['category']->id,
                    'display_name' => $row['display'],
                    'description' => 'Artisan de test pour la diffusion Premium des demandes ouvertes.',
                    'years_of_experience' => 6 + $index,
                    'specialties' => $row['category']->services->pluck('name')->take(2)->all(),
                    'contact_phone' => $user->phone,
                    'verification_status' => ArtisanVerificationStatus::Verified,
                    'verified_at' => now()->subDays(6),
                ]
            );

            Location::query()->updateOrCreate(
                [
                    'artisan_profile_id' => $profile->id,
                    'city' => 'Abomey-Calavi',
                    'district' => 'Togba',
                ],
                ['is_primary' => true]
            );

            foreach ($row['category']->services->where('is_active', true)->take(2) as $service) {
                ArtisanService::query()->updateOrCreate(
                    [
                        'artisan_profile_id' => $profile->id,
                        'service_id' => $service->id,
                    ],
                    ['is_active' => true]
                );
            }

            Subscription::query()->updateOrCreate(
                [
                    'artisan_id' => $user->id,
                    'subscription_plan_id' => $row['plan']->id,
                    'status' => $row['status'],
                ],
                [
                    'starts_at' => now()->subDays(20),
                    'ends_at' => $row['ends_at'],
                    'cancelled_at' => null,
                ]
            );

            if ($row['status'] === SubscriptionStatus::Expired) {
                PlanCatalog::assignFreeToArtisansWithoutPlan();
            }
        }
    }

    /**
     * @param  list<User>  $clients
     */
    private function seedOpenRequests(array $clients, ?User $admin): void
    {
        $services = Service::query()
            ->where('is_active', true)
            ->whereHas('category', fn ($category) => $category->where('is_active', true))
            ->with('category')
            ->orderBy('id')
            ->get();

        if ($services->isEmpty()) {
            return;
        }

        $scenarios = $this->scenarios();

        for ($n = 1; $n <= self::REQUEST_COUNT; $n++) {
            $scenario = $scenarios[($n - 1) % count($scenarios)];
            $client = $clients[($n - 1) % count($clients)];
            $service = $this->serviceForScenario($services, $scenario['category_slug'], $n);
            $place = $this->places()[($n - 1) % count($this->places())];
            $createdAt = now()->subDays(self::REQUEST_COUNT - $n)->setTime(8 + ($n % 10), ($n * 11) % 60);
            $title = sprintf('OPEN-%03d · %s', $n, $n <= count($scenarios) ? $scenario['title'] : $scenario['title'].' #'.$n);

            $payload = [
                'client_id' => $client->id,
                'artisan_id' => null,
                'service_id' => $service->id,
                'visibility' => 'open',
                'description' => $scenario['description'],
                'city' => $place['city'],
                'district' => $place['district'],
                'preferred_date' => $createdAt->copy()->addDays(2 + ($n % 5))->toDateString(),
                'preferred_time' => sprintf('%02d:00:00', 8 + ($n % 8)),
                'client_name_snapshot' => trim($client->first_name.' '.$client->last_name),
                'client_phone_snapshot' => $client->phone,
                'client_email_snapshot' => $client->email,
                'status' => ServiceRequestStatus::Pending,
                'moderation_status' => $scenario['moderation'],
                'moderation_rejection_reason' => $scenario['moderation'] === RequestModerationStatus::Rejected
                    ? 'Informations insuffisantes : merci de préciser le quartier et le type d’intervention.'
                    : null,
                'moderated_at' => $scenario['moderation'] === RequestModerationStatus::Pending
                    ? null
                    : $createdAt->copy()->addHours(3),
                'moderated_by' => $scenario['moderation'] === RequestModerationStatus::Pending ? null : $admin?->id,
                'premium_exclusive_until' => $scenario['moderation'] === RequestModerationStatus::Approved
                    ? ($scenario['exclusive'] ? now()->addHours(12) : now()->subHours(2))
                    : null,
                'general_notified_at' => $scenario['moderation'] === RequestModerationStatus::Approved && ! $scenario['exclusive']
                    ? now()->subHour()
                    : null,
                'created_at' => $createdAt,
                'updated_at' => $createdAt->copy()->addHours(1),
            ];

            $request = ServiceRequest::query()->updateOrCreate(
                ['title' => $title],
                $payload
            );

            RequestEvent::query()->firstOrCreate(
                [
                    'service_request_id' => $request->id,
                    'event_type' => RequestEventType::Created,
                ],
                [
                    'actor_user_id' => $client->id,
                    'comment' => 'Demande ouverte publiée par le client.',
                    'created_at' => $createdAt,
                ]
            );

            if ($scenario['moderation'] === RequestModerationStatus::Approved && $admin) {
                RequestEvent::query()->firstOrCreate(
                    [
                        'service_request_id' => $request->id,
                        'event_type' => RequestEventType::ModerationApproved,
                    ],
                    [
                        'actor_user_id' => $admin->id,
                        'comment' => 'Demande validée par l’administrateur.',
                        'created_at' => $createdAt->copy()->addHours(3),
                    ]
                );
            }

            if ($scenario['moderation'] === RequestModerationStatus::Rejected && $admin) {
                RequestEvent::query()->firstOrCreate(
                    [
                        'service_request_id' => $request->id,
                        'event_type' => RequestEventType::ModerationRejected,
                    ],
                    [
                        'actor_user_id' => $admin->id,
                        'comment' => $payload['moderation_rejection_reason'],
                        'created_at' => $createdAt->copy()->addHours(3),
                    ]
                );
            }
        }
    }

    /**
     * @return list<array{title: string, description: string, category_slug: string, moderation: RequestModerationStatus, exclusive: bool}>
     */
    private function scenarios(): array
    {
        $rows = [
            ['Fuite sous l’évier de cuisine', 'L’eau s’écoule sous l’évier dès que le robinet tourne. J’ai fermé la vanne mais j’ai besoin d’un plombier rapidement.', 'plomberie', 'approved', true],
            ['Robinet de salle de bain qui fuit', 'Le mitigeur goutte en continu depuis deux jours. Merci de prévoir joints ou remplacement.', 'plomberie', 'approved', false],
            ['Tableau électrique qui saute', 'Le disjoncteur saute dès que le four démarre. Installation récente, besoin d’un diagnostic.', 'electricite', 'approved', true],
            ['Installation de deux prises salon', 'Ajouter deux prises murales derrière le meuble TV, câblage apparent à cacher.', 'electricite', 'pending', false],
            ['Climatiseur split qui ne refroidit plus', 'Unité 12000 BTU installée il y a 3 ans, souffle de l’air tiède.', 'climatisation', 'approved', true],
            ['Entretien climatisation bureau', 'Nettoyage et recharge éventuelle de deux splits dans un petit bureau à Godomey.', 'climatisation', 'approved', false],
            ['Fabrication d’une bibliothèque', 'Bibliothèque murale 2,40 m, bois local, 4 tablettes. Devis et délai souhaités.', 'menuiserie', 'approved', true],
            ['Porte d’entrée qui frotte', 'La porte bois accroche au bas depuis l’humidité. Réglage ou rabotage.', 'menuiserie', 'pending', false],
            ['Peinture salon et couloir', 'Deux pièces, murs déjà lessivés. Teinte claire, finition soignée.', 'peinture', 'approved', false],
            ['Peinture façade entrée', 'Rafraîchir la façade côté rue, environ 18 m². Échafaudage possible.', 'peinture', 'rejected', false],
            ['Mur de clôture fissuré', 'Fissure verticale sur 1,20 m. Contrôle et reprise du crépi.', 'maconnerie', 'approved', true],
            ['Petite dalle pour abri moto', 'Dalle 3 x 2 m derrière la maison, évacuation d’eau à prévoir.', 'maconnerie', 'approved', false],
            ['Pose carrelage cuisine', 'Cuisine 8 m², carreaux déjà achetés 40x40. Joints gris.', 'carrelage', 'approved', true],
            ['Faïence douche qui se décolle', 'Trois carreaux se sont décollés autour du mitigeur.', 'carrelage', 'pending', false],
            ['Grille de fenêtre à souder', 'Fenêtre salon 1,20 x 1,00, motif simple, peinture antirouille.', 'soudure', 'approved', false],
            ['Portail battant voilé', 'Un vantail frotte au sol. Redressage et graissage des gonds.', 'soudure', 'approved', true],
            ['Porte claquée, clés à l’intérieur', 'Besoin d’une ouverture sans casse si possible, appartement R+1.', 'serrurerie', 'approved', true],
            ['Changement de serrure portail', 'Serrure cylindre usée, fournir et poser un modèle plus solide.', 'serrurerie', 'pending', false],
            ['Fuite de toiture après pluie', 'Tache d’humidité au plafond chambre. Contrôle des tôles et faîtage.', 'toiture', 'approved', false],
            ['Gouttière débordée', 'L’eau déborde côté cour. Nettoyage et raccord manquant.', 'toiture', 'rejected', false],
            ['Tonte et débroussaillage cour', 'Terrain 400 m², herbes hautes, évacuation des déchets.', 'jardinage', 'approved', true],
            ['Taille de haie hibiscus', 'Haie 12 m le long de la clôture, hauteur à 1,50 m.', 'jardinage', 'approved', false],
            ['Ménage après travaux', 'Nettoyage fin de chantier 3 pièces, poussière de carrelage.', 'nettoyage', 'approved', true],
            ['Ménage hebdomadaire 3h', 'Appartement T3, une fois par semaine le samedi matin.', 'nettoyage', 'pending', false],
            ['Vidange et filtres voiture', 'Toyota Corolla 2014, vidange + filtres, pneus à contrôler.', 'mecanique-auto', 'approved', false],
            ['Voiture qui ne démarre plus', 'Cliquetis au démarrage, batterie récente. Diagnostic souhaité sur place.', 'mecanique-auto', 'approved', true],
            ['Tresses enfant pour une cérémonie', 'Fille 9 ans, tresses collées, rendez-vous samedi matin.', 'coiffure', 'approved', true],
            ['Coupe homme à domicile', 'Coupe simple + barbe, quartier Godomey, créneau en soirée.', 'coiffure', 'approved', false],
            ['Retouche ourlets pantalons', 'Quatre pantalons à raccourcir, tissu costume.', 'couture', 'approved', false],
            ['Confection boubou cérémonie', 'Tissu déjà acheté, mensurations à prendre à domicile.', 'couture', 'pending', false],
            ['PC portable qui surchauffe', 'HP 15, s’éteint après 20 minutes. Nettoyage et pâte thermique.', 'reparation-informatique', 'approved', true],
            ['Wi-Fi instable dans le salon', 'Box OK, signal faible à 8 m. Répéteur ou câblage.', 'reparation-informatique', 'approved', false],
            ['Réfrigérateur qui ne refroidit plus', 'Samsung 2 portes, moteur tourne mais bac à légumes tiède.', 'reparation-electromenager', 'approved', true],
            ['Machine à laver qui fuit', 'Fuite sous le hublot au rinçage, joint à contrôler.', 'reparation-electromenager', 'rejected', false],
            ['Chauffe-eau qui ne chauffe plus', 'Ballon 50 L, voyant allumé mais eau froide.', 'plomberie', 'approved', false],
            ['Canalisation salle de bain bouchée', 'L’eau stagne dans le bac, odeur. Débouchage urgent.', 'plomberie', 'pending', false],
            ['Éclairage extérieur allée', 'Pose de 4 spots sol, arrivée électrique déjà en place.', 'electricite', 'approved', false],
            ['Mise aux normes tableau locatif', 'Location à Cotonou, propriétaire demande un contrôle avant entrée.', 'electricite', 'rejected', false],
            ['Recharge gaz climatiseur chambre', 'Split 9000 BTU, refroidissement faible depuis 2 semaines.', 'climatisation', 'pending', false],
            ['Placard cuisine sur mesure', 'Deux colonnes 2,10 m, mélaminé blanc, charnières soft-close.', 'menuiserie', 'approved', false],
            ['Enduit intérieur chambre', 'Reprise d’enduit + peinture, 12 m², traces d’humidité traitées.', 'peinture', 'approved', true],
            ['Crépis mur clôture rue', 'Linéaire 8 m, finition grattée, teinte sable.', 'maconnerie', 'pending', false],
            ['Joints carrelage noircis', 'Salle de bain, joints à refaire, moisissure sur 4 m².', 'carrelage', 'approved', false],
            ['Garde-corps balcon', 'Balcon 3 m, fer plat, hauteur 1 m, peinture noire.', 'soudure', 'pending', false],
            ['Blindage porte appartement', 'Porte bois existante, renforcement et serrure 3 points.', 'serrurerie', 'approved', false],
            ['Pose de tôle hangar', 'Hangar 6 x 4, charpente OK, 12 tôles à poser.', 'toiture', 'approved', true],
            ['Aménagement petit potager', 'Carrés potagers 4 m² + terre végétale, Calavi.', 'jardinage', 'rejected', false],
            ['Vitres vitrine boutique', 'Nettoyage vitrine 6 m, traces de peinture après travaux.', 'nettoyage', 'approved', false],
            ['Freins qui grincent', 'Citadine, grincement avant à droite. Contrôle plaquettes.', 'mecanique-auto', 'pending', false],
            ['Tresses + soin cuir chevelu', 'Tresses moyennes, soin hydratant, à domicile Porto-Novo.', 'coiffure', 'rejected', false],
            ['Tenue de cérémonie couple', 'Deux tenues assorties, tissu wax fourni, essayage à prévoir.', 'couture', 'approved', true],
            ['Installation Windows et sauvegarde', 'PC de bureau, réinstallation + transfert photos.', 'reparation-informatique', 'pending', false],
            ['Four qui ne chauffe plus', 'Four encastré, résistance suspecte, voyant allumé.', 'reparation-electromenager', 'approved', false],
            ['Installation robinet jardin', 'Arrivée déjà en attente, besoin robinet + raccord tuyau.', 'plomberie', 'approved', true],
            ['Dépannage prise cuisine qui étincelle', 'Prise four qui crépite. Coupure du circuit, intervention urgente.', 'electricite', 'approved', true],
        ];

        return array_map(function (array $row): array {
            return [
                'title' => $row[0],
                'description' => $row[1],
                'category_slug' => $row[2],
                'moderation' => match ($row[3]) {
                    'pending' => RequestModerationStatus::Pending,
                    'rejected' => RequestModerationStatus::Rejected,
                    default => RequestModerationStatus::Approved,
                },
                'exclusive' => (bool) $row[4],
            ];
        }, $rows);
    }

    /**
     * @param  Collection<int, Service>  $services
     */
    private function serviceForScenario($services, string $categorySlug, int $n): Service
    {
        $inCategory = $services->filter(fn (Service $service) => $service->category?->slug === $categorySlug)->values();

        if ($inCategory->isEmpty()) {
            return $services[($n - 1) % $services->count()];
        }

        return $inCategory[($n - 1) % $inCategory->count()];
    }

    /**
     * @return list<array{city: string, district: string}>
     */
    private function places(): array
    {
        return [
            ['city' => 'Cotonou', 'district' => 'Akpakpa'],
            ['city' => 'Cotonou', 'district' => 'Fidjrossè'],
            ['city' => 'Abomey-Calavi', 'district' => 'Togba'],
            ['city' => 'Abomey-Calavi', 'district' => 'Godomey'],
            ['city' => 'Porto-Novo', 'district' => 'Ouando'],
            ['city' => 'Parakou', 'district' => 'Zongo'],
            ['city' => 'Ouidah', 'district' => 'Pahou'],
            ['city' => 'Bohicon', 'district' => 'Centre'],
        ];
    }
}
