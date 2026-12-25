<?php

namespace App\Support;

use App\Enums\SubscriptionStatus;
use App\Enums\UserRole;
use App\Models\Subscription;
use App\Models\SubscriptionPlan;
use App\Models\User;

final class PlanCatalog
{
    public const FREE = 'gratuit';

    public const PREMIUM = 'premium';

    /**
     * @return array<string, array<string, mixed>>
     */
    public static function definitions(): array
    {
        return [
            self::FREE => [
                'name' => 'Gratuit',
                'slug' => self::FREE,
                'description' => 'Présence de base pour être visible et commencer à recevoir des demandes près de chez vous.',
                'price_amount' => '0.00',
                'currency' => 'XOF',
                'duration_days' => 365,
                'is_active' => true,
                'sort_order' => 1,
                'features' => self::freeFeatures(),
            ],
            self::PREMIUM => [
                'name' => 'Premium',
                'slug' => self::PREMIUM,
                'description' => 'Visibilité prioritaire, quotas étendus et avis clients certifiés — 2 900 FCFA au lieu de 5 900 FCFA.',
                'price_amount' => '2900.00',
                'currency' => 'XOF',
                'duration_days' => 30,
                'is_active' => true,
                'sort_order' => 2,
                'features' => self::premiumFeatures(),
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function freeFeatures(): array
    {
        return [
            'highlights' => [
                'Profil visible dans l’annuaire après vérification',
                'Jusqu’à 3 services proposés',
                '1 zone d’intervention',
                'Galerie jusqu’à 6 réalisations',
                'Jusqu’à 8 demandes clients par mois',
                'Avis clients visibles sur votre fiche',
            ],
            'max_services' => 3,
            'max_locations' => 1,
            'max_achievements' => 6,
            'max_requests_per_month' => 8,
            'priority_listing' => false,
            'verified_badge' => false,
            'permanent_visibility' => false,
            'certified_reviews' => false,
            'compare_at_amount' => null,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function premiumFeatures(): array
    {
        return [
            'highlights' => [
                'Profil vérifié & visible en permanence',
                'Services & zones d’intervention illimités',
                'Galerie jusqu’à 30 réalisations de chantiers HD',
                'Réception directe et illimitée des demandes',
                'Priorité de référencement (Cotonou, Calavi, Porto-Novo)',
                'Collecte & affichage certifié des avis clients vérifiés',
            ],
            'max_services' => null,
            'max_locations' => null,
            'max_achievements' => 30,
            'max_requests_per_month' => null,
            'priority_listing' => true,
            'verified_badge' => true,
            'permanent_visibility' => true,
            'certified_reviews' => true,
            'compare_at_amount' => 5900,
        ];
    }

    /**
     * @return array<string, string>
     */
    public static function legacySlugs(): array
    {
        return [
            'essentiel' => self::FREE,
            'pro' => self::PREMIUM,
        ];
    }

    public static function sync(): void
    {
        foreach (self::legacySlugs() as $oldSlug => $newSlug) {
            $old = SubscriptionPlan::query()->where('slug', $oldSlug)->first();
            $new = SubscriptionPlan::query()->where('slug', $newSlug)->first();

            if ($old && ! $new) {
                $old->update(['slug' => $newSlug]);
            } elseif ($old && $new && $old->id !== $new->id) {
                Subscription::query()
                    ->where('subscription_plan_id', $old->id)
                    ->update(['subscription_plan_id' => $new->id]);
                $old->delete();
            }
        }

        foreach (self::definitions() as $definition) {
            SubscriptionPlan::query()->updateOrCreate(
                ['slug' => $definition['slug']],
                $definition,
            );
        }

        SubscriptionPlan::query()
            ->whereNotIn('slug', [self::FREE, self::PREMIUM])
            ->update(['is_active' => false]);
    }

    public static function freePlan(): ?SubscriptionPlan
    {
        return SubscriptionPlan::query()
            ->where('slug', self::FREE)
            ->where('is_active', true)
            ->first();
    }

    public static function assignFreeToArtisansWithoutPlan(): int
    {
        $plan = self::freePlan();

        if (! $plan) {
            return 0;
        }

        $artisanIds = User::query()
            ->where('role', UserRole::Artisan)
            ->whereDoesntHave('subscriptions', function ($query): void {
                $query->whereIn('status', [
                    SubscriptionStatus::Active,
                    SubscriptionStatus::Pending,
                ]);
            })
            ->pluck('id');

        foreach ($artisanIds as $artisanId) {
            Subscription::query()->create([
                'artisan_id' => $artisanId,
                'subscription_plan_id' => $plan->id,
                'status' => SubscriptionStatus::Active,
                'starts_at' => now(),
                'ends_at' => null,
            ]);
        }

        return $artisanIds->count();
    }
}
