<?php

namespace Database\Seeders;

use App\Enums\AccountStatus;
use App\Enums\ArtisanVerificationStatus;
use App\Enums\RequestEventType;
use App\Enums\ReviewModerationStatus;
use App\Enums\ServiceRequestStatus;
use App\Enums\SubscriptionStatus;
use App\Enums\UserRole;
use App\Models\ArtisanProfile;
use App\Models\ArtisanService;
use App\Models\Category;
use App\Models\Location;
use App\Models\Notification;
use App\Models\RequestEvent;
use App\Models\Review;
use App\Models\Service;
use App\Models\ServiceRequest;
use App\Models\Subscription;
use App\Models\SubscriptionPlan;
use App\Models\User;
use App\Services\NotificationService;
use App\Support\PlanCatalog;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class DemoDataSeeder extends Seeder
{
    private const CLIENT_COUNT = 220;

    private const ARTISAN_COUNT = 180;

    private const REQUEST_COUNT = 420;

    public function run(): void
    {
        $this->call([
            AdminUserSeeder::class,
            CatalogSeeder::class,
            SubscriptionPlanSeeder::class,
        ]);

        DB::transaction(function (): void {
            $clients = $this->seedClients();
            $artisans = $this->seedArtisans();
            $this->seedRequestsAndReviews($clients, $artisans);
            $this->seedNotifications($clients, $artisans);
            $this->recalculateArtisanRatings();
        });
    }

    /**
     * @return list<User>
     */
    private function seedClients(): array
    {
        $clients = [];

        for ($i = 1; $i <= self::CLIENT_COUNT; $i++) {
            $name = $this->person($i);
            $clients[] = User::query()->updateOrCreate(
                ['email' => "client{$i}@procheartisan.test"],
                [
                    'role' => UserRole::Client,
                    'account_status' => $i > self::CLIENT_COUNT - 12 ? AccountStatus::Suspended : AccountStatus::Active,
                    'first_name' => $name['first'],
                    'last_name' => $name['last'],
                    'password' => 'password',
                    'phone' => sprintf('+229 61 %05d', $i),
                    'email_verified_at' => now()->subDays(self::CLIENT_COUNT - $i + 2),
                ]
            );
        }

        return $clients;
    }

    /**
     * @return list<User>
     */
    private function seedArtisans(): array
    {
        $categories = Category::query()
            ->where('is_active', true)
            ->with(['services' => fn ($query) => $query->where('is_active', true)->orderBy('sort_order')])
            ->orderBy('sort_order')
            ->get();

        $proPlan = SubscriptionPlan::query()->where('slug', 'premium')->firstOrFail();
        $essentielPlan = SubscriptionPlan::query()->where('slug', 'gratuit')->firstOrFail();
        $places = $this->places();
        $artisans = [];

        for ($i = 1; $i <= self::ARTISAN_COUNT; $i++) {
            $name = $this->person($i + 20);
            $category = $categories[($i - 1) % $categories->count()];
            $verification = $this->verificationFor($i);
            $place = $places[($i - 1) % count($places)];
            $incomplete = $i > self::ARTISAN_COUNT - 14;
            $activeServices = $category->services->take(2 + ($i % 2))->values();

            $user = User::query()->updateOrCreate(
                ['email' => "artisan{$i}@procheartisan.test"],
                [
                    'role' => UserRole::Artisan,
                    'account_status' => $i > self::ARTISAN_COUNT - 8 ? AccountStatus::Suspended : AccountStatus::Active,
                    'first_name' => $name['first'],
                    'last_name' => $name['last'],
                    'password' => 'password',
                    'phone' => sprintf('+229 97 %05d', $i),
                    'email_verified_at' => now()->subDays(self::ARTISAN_COUNT - $i + 5),
                    'last_seen_at' => $this->lastSeenFor($i),
                ]
            );

            $profile = ArtisanProfile::query()->updateOrCreate(
                ['user_id' => $user->id],
                [
                    'category_id' => $category->id,
                    'display_name' => $this->displayName($name, $category->name, $i),
                    'description' => $incomplete
                        ? null
                        : "Artisan {$category->name} basé à {$place['city']}. Interventions à domicile, devis clair et suivi jusqu’à la fin des travaux.",
                    'years_of_experience' => $incomplete ? null : 2 + ($i % 18),
                    'specialties' => $incomplete ? null : $activeServices->pluck('name')->values()->all(),
                    'contact_phone' => $user->phone,
                    'photo_path' => $incomplete ? null : $this->dummyIdentityPhoto("artisans/photos/demo-{$i}.jpg", 'public'),
                    'cip_photo_path' => $incomplete ? null : $this->dummyIdentityPhoto("artisans/cip/demo-{$i}.jpg", 'local'),
                    'verification_status' => $verification['status'],
                    'rejection_reason' => $verification['rejection_reason'],
                    'verified_at' => $verification['verified_at'],
                    'rating_average' => 0,
                    'reviews_count' => 0,
                ]
            );

            if (! $incomplete) {
                Location::query()->updateOrCreate(
                    [
                        'artisan_profile_id' => $profile->id,
                        'city' => $place['city'],
                        'district' => $place['district'],
                    ],
                    ['is_primary' => true]
                );

                if ($i % 4 === 0) {
                    $second = $places[$i % count($places)];
                    if ($second['city'] !== $place['city'] || $second['district'] !== $place['district']) {
                        Location::query()->firstOrCreate(
                            [
                                'artisan_profile_id' => $profile->id,
                                'city' => $second['city'],
                                'district' => $second['district'],
                            ],
                            ['is_primary' => false]
                        );
                    }
                }

                foreach ($activeServices as $offset => $service) {
                    ArtisanService::query()->updateOrCreate(
                        [
                            'artisan_profile_id' => $profile->id,
                            'service_id' => $service->id,
                        ],
                        ['is_active' => $offset === 0 || $i % 5 !== 0]
                    );
                }
            }

            $this->seedSubscription($user, $i, $proPlan, $essentielPlan);
            $artisans[] = $user->load('artisanProfile.artisanServices');
        }

        PlanCatalog::assignFreeToArtisansWithoutPlan();

        return $artisans;
    }

    private function seedSubscription(User $user, int $index, SubscriptionPlan $pro, SubscriptionPlan $essentiel): void
    {
        $bucket = $index % 10;
        $now = now();

        $payload = match (true) {
            $bucket <= 3 => [
                'subscription_plan_id' => $pro->id,
                'status' => SubscriptionStatus::Active,
                'starts_at' => $now->copy()->subDays(10 + ($index % 40)),
                'ends_at' => $now->copy()->addDays(20 - ($index % 10)),
                'cancelled_at' => null,
            ],
            $bucket <= 6 => [
                'subscription_plan_id' => $essentiel->id,
                'status' => SubscriptionStatus::Active,
                'starts_at' => $now->copy()->subDays(5 + ($index % 20)),
                'ends_at' => $now->copy()->addDays(25),
                'cancelled_at' => null,
            ],
            $bucket === 7 => [
                'subscription_plan_id' => $pro->id,
                'status' => SubscriptionStatus::Expired,
                'starts_at' => $now->copy()->subDays(60),
                'ends_at' => $now->copy()->subDays(max(1, $index % 25)),
                'cancelled_at' => null,
            ],
            $bucket === 8 => [
                'subscription_plan_id' => $pro->id,
                'status' => SubscriptionStatus::Cancelled,
                'starts_at' => $now->copy()->subDays(40),
                'ends_at' => $now->copy()->addDays(5),
                'cancelled_at' => $now->copy()->subDays(3),
            ],
            default => [
                'subscription_plan_id' => $pro->id,
                'status' => SubscriptionStatus::Pending,
                'starts_at' => null,
                'ends_at' => null,
                'cancelled_at' => null,
            ],
        };

        $existing = Subscription::query()
            ->where('artisan_id', $user->id)
            ->where('status', $payload['status'])
            ->first();

        if ($existing) {
            $existing->update($payload);

            return;
        }

        Subscription::query()->create([
            'artisan_id' => $user->id,
            ...$payload,
        ]);
    }

    /**
     * @param  list<User>  $clients
     * @param  list<User>  $artisans
     */
    private function seedRequestsAndReviews(array $clients, array $artisans): void
    {
        $eligibleArtisans = array_values(array_filter(
            $artisans,
            fn (User $artisan): bool => ($artisan->artisanProfile?->artisanServices?->isNotEmpty() ?? false)
        ));

        if ($eligibleArtisans === [] || $clients === []) {
            return;
        }

        $admin = User::query()->where('email', 'admin@procheartisan.test')->first();
        $comments = $this->reviewComments();

        for ($i = 1; $i <= self::REQUEST_COUNT; $i++) {
            $client = $clients[($i - 1) % count($clients)];
            $artisan = $eligibleArtisans[($i - 1) % count($eligibleArtisans)];
            $service = $this->serviceForArtisan($artisan, $i);
            $place = $this->places()[($i - 1) % count($this->places())];
            $status = $this->requestStatusFor($i);
            $createdAt = now()->subDays(self::REQUEST_COUNT - $i + 1)->setTime(8 + ($i % 10), ($i * 7) % 60);
            $title = sprintf('DEMO-%03d · %s', $i, $this->requestTitle($service->name, $place['city']));

            $request = ServiceRequest::query()->updateOrCreate(
                ['title' => $title],
                [
                    'client_id' => $client->id,
                    'artisan_id' => $artisan->id,
                    'service_id' => $service->id,
                    'description' => "Besoin de {$service->name} à {$place['district']}, {$place['city']}. Merci de proposer un créneau et un devis.",
                    'city' => $place['city'],
                    'district' => $place['district'],
                    'preferred_date' => $createdAt->copy()->addDays(2 + ($i % 6))->toDateString(),
                    'preferred_time' => sprintf('%02d:00:00', 8 + ($i % 9)),
                    'client_name_snapshot' => trim($client->first_name.' '.$client->last_name),
                    'client_phone_snapshot' => $client->phone,
                    'client_email_snapshot' => $client->email,
                    'status' => $status,
                    'cancellation_reason' => $status === ServiceRequestStatus::Cancelled ? 'Le client a reporté l’intervention.' : null,
                    'rejection_reason' => $status === ServiceRequestStatus::Rejected ? 'Indisponible sur la période demandée.' : null,
                    'accepted_at' => in_array($status, [ServiceRequestStatus::Accepted, ServiceRequestStatus::Completed], true)
                        ? $createdAt->copy()->addHours(6)
                        : null,
                    'rejected_at' => $status === ServiceRequestStatus::Rejected ? $createdAt->copy()->addHours(4) : null,
                    'completed_at' => $status === ServiceRequestStatus::Completed ? $createdAt->copy()->addDays(3) : null,
                    'cancelled_at' => $status === ServiceRequestStatus::Cancelled ? $createdAt->copy()->addHours(8) : null,
                    'created_at' => $createdAt,
                    'updated_at' => $createdAt->copy()->addHours(2),
                ]
            );

            $this->seedRequestEvents($request, $client, $artisan, $createdAt);

            if ($status !== ServiceRequestStatus::Completed || $i % 5 === 0) {
                continue;
            }

            $hidden = $i % 11 === 0;
            Review::query()->updateOrCreate(
                ['service_request_id' => $request->id],
                [
                    'client_id' => $client->id,
                    'artisan_id' => $artisan->id,
                    'rating' => 3 + ($i % 3),
                    'comment' => $comments[$i % count($comments)],
                    'moderation_status' => $hidden ? ReviewModerationStatus::Hidden : ReviewModerationStatus::Published,
                    'moderated_at' => $hidden ? $createdAt->copy()->addDays(4) : null,
                    'moderated_by' => $hidden ? $admin?->id : null,
                    'created_at' => $createdAt->copy()->addDays(4),
                    'updated_at' => $createdAt->copy()->addDays(4),
                ]
            );
        }
    }

    private function seedRequestEvents(ServiceRequest $request, User $client, User $artisan, Carbon $createdAt): void
    {
        $timeline = [
            [RequestEventType::Created, $client->id, $createdAt, 'Demande créée par le client.'],
        ];

        if (in_array($request->status, [ServiceRequestStatus::Accepted, ServiceRequestStatus::Completed], true)) {
            $timeline[] = [RequestEventType::Accepted, $artisan->id, $createdAt->copy()->addHours(6), 'Demande acceptée par l’artisan.'];
        }

        if ($request->status === ServiceRequestStatus::Rejected) {
            $timeline[] = [RequestEventType::Rejected, $artisan->id, $createdAt->copy()->addHours(4), $request->rejection_reason];
        }

        if ($request->status === ServiceRequestStatus::Cancelled) {
            $timeline[] = [RequestEventType::Cancelled, $client->id, $createdAt->copy()->addHours(8), $request->cancellation_reason];
        }

        if ($request->status === ServiceRequestStatus::Completed) {
            $timeline[] = [RequestEventType::Completed, $artisan->id, $createdAt->copy()->addDays(3), 'Prestation marquée comme terminée.'];
        }

        foreach ($timeline as [$type, $actorId, $at, $comment]) {
            RequestEvent::query()->firstOrCreate(
                [
                    'service_request_id' => $request->id,
                    'event_type' => $type,
                ],
                [
                    'actor_user_id' => $actorId,
                    'comment' => $comment,
                    'created_at' => $at,
                ]
            );
        }
    }

    /**
     * @param  list<User>  $clients
     * @param  list<User>  $artisans
     */
    private function seedNotifications(array $clients, array $artisans): void
    {
        $admin = User::query()->where('email', 'admin@procheartisan.test')->first();

        if ($admin === null) {
            return;
        }

        $pendingArtisans = array_values(array_filter(
            $artisans,
            fn (User $artisan): bool => $artisan->artisanProfile?->verification_status === ArtisanVerificationStatus::Pending
        ));

        foreach (array_slice($pendingArtisans, 0, 40) as $index => $artisan) {
            Notification::query()->firstOrCreate(
                [
                    'user_id' => $admin->id,
                    'type' => NotificationService::ARTISAN_PENDING,
                    'title' => 'Nouveau dossier artisan',
                    'body' => $artisan->artisanProfile?->display_name.' vient de soumettre un dossier.',
                ],
                [
                    'data' => ['artisan_id' => $artisan->id],
                    'read_at' => $index % 3 === 0 ? now()->subHours($index + 1) : null,
                    'created_at' => now()->subHours(20 - $index),
                ]
            );
        }

        foreach (array_slice($clients, 0, 80) as $index => $client) {
            Notification::query()->firstOrCreate(
                [
                    'user_id' => $client->id,
                    'type' => NotificationService::REQUEST_CREATED,
                    'title' => 'Demande enregistrée',
                    'body' => 'Votre demande de service a bien été transmise à l’artisan.',
                ],
                [
                    'data' => null,
                    'read_at' => $index % 2 === 0 ? now()->subDays(1) : null,
                    'created_at' => now()->subDays(18 - $index),
                ]
            );
        }

        foreach (array_slice($artisans, 0, 90) as $index => $artisan) {
            Notification::query()->firstOrCreate(
                [
                    'user_id' => $artisan->id,
                    'type' => $index % 2 === 0 ? NotificationService::REQUEST_CREATED : NotificationService::REVIEW_CREATED,
                    'title' => $index % 2 === 0 ? 'Nouvelle demande' : 'Nouvel avis',
                    'body' => $index % 2 === 0
                        ? 'Un client vous a envoyé une demande de service.'
                        : 'Un client a laissé un avis sur une prestation.',
                ],
                [
                    'data' => null,
                    'read_at' => $index % 4 === 0 ? now()->subHours(3) : null,
                    'created_at' => now()->subHours(40 - $index),
                ]
            );
        }
    }

    private function recalculateArtisanRatings(): void
    {
        $stats = Review::query()
            ->where('moderation_status', ReviewModerationStatus::Published)
            ->selectRaw('artisan_id, COUNT(*) as reviews_count, COALESCE(AVG(rating), 0) as rating_average')
            ->groupBy('artisan_id')
            ->get();

        foreach ($stats as $row) {
            ArtisanProfile::query()
                ->where('user_id', $row->artisan_id)
                ->update([
                    'reviews_count' => (int) $row->reviews_count,
                    'rating_average' => round((float) $row->rating_average, 2),
                ]);
        }
    }

    /**
     * @return array{status: ArtisanVerificationStatus, rejection_reason: ?string, verified_at: ?Carbon}
     */
    private function verificationFor(int $index): array
    {
        $ratio = $index / max(1, self::ARTISAN_COUNT);

        return match (true) {
            $ratio <= 0.62 => [
                'status' => ArtisanVerificationStatus::Verified,
                'rejection_reason' => null,
                'verified_at' => now()->subDays(40 - ($index % 30)),
            ],
            $ratio <= 0.78 => [
                'status' => ArtisanVerificationStatus::Pending,
                'rejection_reason' => null,
                'verified_at' => null,
            ],
            $ratio <= 0.90 => [
                'status' => ArtisanVerificationStatus::Rejected,
                'rejection_reason' => 'Pièces d’identité illisibles. Merci de renvoyer un dossier complet.',
                'verified_at' => null,
            ],
            default => [
                'status' => ArtisanVerificationStatus::Suspended,
                'rejection_reason' => 'Compte suspendu après signalements répétés.',
                'verified_at' => now()->subDays(80),
            ],
        };
    }

    private function lastSeenFor(int $index): Carbon
    {
        return match (true) {
            $index <= 5 => now()->subSeconds(40),
            $index <= 10 => now()->subMinutes(10),
            $index <= 15 => now()->subMinutes(30),
            default => now()->subHours(($index % 20) + 1),
        };
    }

    private function dummyIdentityPhoto(string $path, string $disk = 'public'): string
    {
        $jpeg = base64_decode(
            '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAGf/9k='
        );

        Storage::disk($disk)->put($path, $jpeg ?: 'demo');

        return $path;
    }

    private function requestStatusFor(int $index): ServiceRequestStatus
    {
        return match ($index % 10) {
            0, 1, 2 => ServiceRequestStatus::Pending,
            3, 4 => ServiceRequestStatus::Accepted,
            5 => ServiceRequestStatus::Rejected,
            6, 7, 8 => ServiceRequestStatus::Completed,
            default => ServiceRequestStatus::Cancelled,
        };
    }

    private function serviceForArtisan(User $artisan, int $index): Service
    {
        $services = $artisan->artisanProfile?->artisanServices
            ?->pluck('service_id')
            ->filter()
            ->values();

        if ($services === null || $services->isEmpty()) {
            return Service::query()->where('is_active', true)->firstOrFail();
        }

        $serviceId = $services[($index - 1) % $services->count()];

        return Service::query()->findOrFail($serviceId);
    }

    private function requestTitle(string $serviceName, string $city): string
    {
        return "{$serviceName} à {$city}";
    }

    /**
     * @return array{first: string, last: string}
     */
    private function person(int $index): array
    {
        $firstNames = [
            'Amina', 'Fatou', 'Ibrahim', 'Mariama', 'Chantal', 'Jean', 'Pierre', 'Aïcha', 'Moussa', 'Adjo',
            'Yao', 'Akossiwa', 'Bienvenu', 'Grâce', 'Honoré', 'Léa', 'Serge', 'Nadège', 'Octave', 'Pélagie',
            'Quentin', 'Rosine', 'Sèna', 'Tania', 'Ulrich', 'Victoire', 'Wilfried', 'Yvette', 'Zinsou', 'Comlan',
            'Dossou', 'Hounsou', 'Agossou', 'Fifamè', 'Ayaba', 'Enagnon', 'Gbenoukpo', 'Hélène', 'Inès', 'Josué',
            'Kévin', 'Lucie', 'Marc', 'Nicole', 'Olivier', 'Pauline', 'Raïssa', 'Sonia', 'Thierry', 'Valérie',
            'Wassi', 'Xavier', 'Yolande', 'Zita', 'Kofi', 'Espérance', 'Célestine', 'Félicien', 'Ghislain', 'Hortense',
            'Ismaël', 'Justine', 'Kodjo', 'Lydie', 'Mathieu', 'Noëlle', 'Oswald', 'Prisca', 'Rodrigue', 'Solange',
            'Toussaint', 'Ursule', 'Véronique', 'William', 'Yolande',
        ];

        $lastNames = [
            'Adjo', 'Agossou', 'Akakpo', 'Amoussou', 'Dossou', 'Gbedo', 'Hounsou', 'Kpohomou', 'Mensah', 'Sodji',
            'Togbe', 'Zinsou', 'Adjovi', 'Bio', 'Chabi', 'Dagnon', 'Edoh', 'Fassinou', 'Gounou', 'Hounkpe',
            'Idrissou', 'Kiki', 'Lokossou', 'Montcho', 'Nouatin', 'Oke', 'Padonou', 'Quenum', 'Soglo', 'Toffa',
            'Vignikin', 'Worou', 'Yaya', 'Zannou', 'Adanhou', 'Boko', 'Codjo', 'Dossou-Yovo', 'Elegbede', 'Fagbohoun',
            'Gbedjinou', 'Hounkanrin', 'Igue', 'Kindji', 'Loko', 'Migan', 'Nago', 'Oussou', 'Pognon', 'Sossou',
            'Tchiakpe', 'Videgla', 'Wotto', 'Yemadje', 'Zohoun', 'Adjai', 'Boco', 'Dossavi', 'Guede', 'Hounkpatin',
            'Kassa', 'Laleye', 'Mevognon', 'Noumon', 'Ogou', 'Pogbe', 'Saka', 'Togbe-Ahoussi', 'Zomahoun',
        ];

        return [
            'first' => $firstNames[($index - 1) % count($firstNames)],
            'last' => $lastNames[($index - 1) % count($lastNames)],
        ];
    }

    /**
     * @param  array{first: string, last: string}  $name
     */
    private function displayName(array $name, string $categoryName, int $index): string
    {
        return match ($index % 3) {
            0 => "Atelier {$name['last']}",
            1 => "{$name['last']} {$categoryName}",
            default => trim($name['first'].' '.$name['last']),
        };
    }

    /**
     * @return list<array{city: string, district: string}>
     */
    private function places(): array
    {
        return [
            ['city' => 'Cotonou', 'district' => 'Akpakpa'],
            ['city' => 'Cotonou', 'district' => 'Fidjrossè'],
            ['city' => 'Cotonou', 'district' => 'Cadjèhoun'],
            ['city' => 'Cotonou', 'district' => 'Zogbo'],
            ['city' => 'Cotonou', 'district' => 'Agla'],
            ['city' => 'Abomey-Calavi', 'district' => 'Togba'],
            ['city' => 'Abomey-Calavi', 'district' => 'Godomey'],
            ['city' => 'Abomey-Calavi', 'district' => 'Kpota'],
            ['city' => 'Porto-Novo', 'district' => 'Ouando'],
            ['city' => 'Porto-Novo', 'district' => 'Djègan'],
            ['city' => 'Parakou', 'district' => 'Zongo'],
            ['city' => 'Parakou', 'district' => 'Albarika'],
            ['city' => 'Ouidah', 'district' => 'Pahou'],
            ['city' => 'Bohicon', 'district' => 'Centre'],
            ['city' => 'Natitingou', 'district' => 'Centre'],
            ['city' => 'Lokossa', 'district' => 'Centre'],
            ['city' => 'Abomey', 'district' => 'Centre'],
            ['city' => 'Cotonou', 'district' => 'Gbedjromédé'],
            ['city' => 'Cotonou', 'district' => 'Houéyiho'],
            ['city' => 'Abomey-Calavi', 'district' => 'Hêvié'],
            ['city' => 'Porto-Novo', 'district' => 'Houinmè'],
            ['city' => 'Parakou', 'district' => 'Titirou'],
            ['city' => 'Djougou', 'district' => 'Centre'],
            ['city' => 'Kandi', 'district' => 'Centre'],
            ['city' => 'Allada', 'district' => 'Centre'],
        ];
    }

    /**
     * @return list<string>
     */
    private function reviewComments(): array
    {
        return [
            'Travail soigné, ponctuel et de bon conseil. Je recommande.',
            'Bonne prestation dans l’ensemble, un peu de retard sur le créneau.',
            'Artisan sérieux, chantier propre et tarif annoncé respecté.',
            'Très satisfait du résultat, je ferai de nouveau appel à cet atelier.',
            'Intervention rapide après une fuite, merci pour la réactivité.',
            'Qualité correcte mais le devis aurait pu être plus détaillé.',
            'Excellent contact, explications claires et finitions nickel.',
            'Prestation honnête, rien à redire sur le professionnalisme.',
        ];
    }
}
