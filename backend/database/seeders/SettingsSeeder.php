<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingsSeeder extends Seeder
{
    /** @return list<array<string, string>> */
    public static function settings(): array
    {
        return [
            [
                'key' => 'platform.maintenance_mode',
                'value' => 'false',
                'type' => 'boolean',
                'group' => 'general',
                'description' => 'Active le mode maintenance de la plateforme.',
            ],
            [
                'key' => 'platform.contact_email',
                'value' => 'contact@procheartisan.test',
                'type' => 'string',
                'group' => 'general',
                'description' => 'E-mail de contact de la plateforme.',
            ],
            [
                'key' => 'reviews.auto_publish',
                'value' => 'true',
                'type' => 'boolean',
                'group' => 'reviews',
                'description' => 'Publie les avis dès leur création.',
            ],
            [
                'key' => 'artisans.require_subscription_for_visibility',
                'value' => 'false',
                'type' => 'boolean',
                'group' => 'subscriptions',
                'description' => 'Exige un abonnement actif pour la visibilité publique.',
            ],
            [
                'key' => 'subscriptions.expiry_warning_days',
                'value' => '7',
                'type' => 'integer',
                'group' => 'subscriptions',
                'description' => 'Nombre de jours avant expiration pour prévenir l’artisan.',
            ],
            [
                'key' => 'requests.premium_priority_hours',
                'value' => '24',
                'type' => 'integer',
                'group' => 'requests',
                'description' => 'Durée d’exclusivité (heures) accordée aux artisans Premium après validation d’une demande ouverte.',
            ],
        ];
    }

    public function run(): void
    {
        foreach (self::settings() as $setting) {
            Setting::query()->updateOrCreate(
                ['key' => $setting['key']],
                $setting
            );
        }
    }
}
