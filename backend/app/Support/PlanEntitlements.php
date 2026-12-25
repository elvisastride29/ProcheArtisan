<?php

namespace App\Support;

use App\Models\SubscriptionPlan;

final class PlanEntitlements
{
    /**
     * @param  list<string>  $highlights
     */
    public function __construct(
        public readonly ?int $maxServices,
        public readonly ?int $maxLocations,
        public readonly ?int $maxAchievements,
        public readonly ?int $maxRequestsPerMonth,
        public readonly bool $priorityListing,
        public readonly bool $verifiedBadge,
        public readonly bool $permanentVisibility,
        public readonly bool $certifiedReviews,
        public readonly array $highlights,
        public readonly ?float $compareAtAmount,
    ) {}

    public static function fromPlan(?SubscriptionPlan $plan): self
    {
        $features = is_array($plan?->features) ? $plan->features : [];

        if ($features === [] || ! array_key_exists('highlights', $features)) {
            $defaults = $plan?->slug === PlanCatalog::PREMIUM
                ? PlanCatalog::premiumFeatures()
                : PlanCatalog::freeFeatures();
            $features = array_merge($defaults, $features);
        }

        return new self(
            maxServices: self::nullableInt($features['max_services'] ?? null),
            maxLocations: self::nullableInt($features['max_locations'] ?? null),
            maxAchievements: self::nullableInt($features['max_achievements'] ?? null),
            maxRequestsPerMonth: self::nullableInt($features['max_requests_per_month'] ?? null),
            priorityListing: (bool) ($features['priority_listing'] ?? false),
            verifiedBadge: (bool) ($features['verified_badge'] ?? false),
            permanentVisibility: (bool) ($features['permanent_visibility'] ?? false),
            certifiedReviews: (bool) ($features['certified_reviews'] ?? false),
            highlights: array_values(array_filter(
                $features['highlights'] ?? [],
                fn (mixed $item): bool => is_string($item) && $item !== '',
            )),
            compareAtAmount: isset($features['compare_at_amount']) && is_numeric($features['compare_at_amount'])
                ? (float) $features['compare_at_amount']
                : null,
        );
    }

    public static function free(): self
    {
        return self::fromPlan(null);
    }

    /**
     * @return array<string, mixed>
     */
    public function toLimitsArray(): array
    {
        return [
            'max_services' => $this->maxServices,
            'max_locations' => $this->maxLocations,
            'max_achievements' => $this->maxAchievements,
            'max_requests_per_month' => $this->maxRequestsPerMonth,
            'priority_listing' => $this->priorityListing,
            'verified_badge' => $this->verifiedBadge,
            'permanent_visibility' => $this->permanentVisibility,
            'certified_reviews' => $this->certifiedReviews,
        ];
    }

    public function maxFor(string $resource): ?int
    {
        return match ($resource) {
            'services' => $this->maxServices,
            'locations' => $this->maxLocations,
            'achievements' => $this->maxAchievements,
            'requests' => $this->maxRequestsPerMonth,
            default => null,
        };
    }

    public function allows(string $resource, int $used): bool
    {
        $max = $this->maxFor($resource);

        return $max === null || $used < $max;
    }

    public function limitMessage(string $resource): string
    {
        $max = $this->maxFor($resource);

        return match ($resource) {
            'services' => "Votre formule gratuite autorise jusqu’à {$max} services. Passez en Premium pour des services illimités.",
            'locations' => "Votre formule gratuite autorise {$max} zone d’intervention. Passez en Premium pour des zones illimitées.",
            'achievements' => "Votre formule autorise jusqu’à {$max} réalisations. Passez en Premium pour une galerie de 30 chantiers HD.",
            'requests' => 'Cet artisan a atteint son quota de demandes ce mois-ci. Choisissez un artisan Premium ou réessayez le mois prochain.',
            default => 'Quota de votre formule atteint. Passez en Premium pour continuer.',
        };
    }

    private static function nullableInt(mixed $value): ?int
    {
        if ($value === null || $value === '' || $value === false) {
            return null;
        }

        return (int) $value;
    }
}
