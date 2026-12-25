<?php

namespace Database\Seeders;

use App\Enums\AccountStatus;
use App\Enums\UserRole;
use App\Models\Category;
use App\Models\Setting;
use App\Models\SubscriptionPlan;
use App\Models\User;
use App\Support\PlanCatalog;
use Illuminate\Database\Seeder;

/**
 * Données de production, rejouable à chaque démarrage : crée seulement ce qui manque.
 * Aucune donnée de démonstration, et rien de ce qui a été modifié depuis
 * l’administration (réglages, catalogue, plans, mot de passe) n’est écrasé.
 */
class ProductionSeeder extends Seeder
{
    private const MIN_PASSWORD_LENGTH = 12;

    public function run(): void
    {
        foreach (SettingsSeeder::settings() as $setting) {
            Setting::query()->firstOrCreate(['key' => $setting['key']], $setting);
        }

        if (! Category::query()->exists()) {
            $this->call(CatalogSeeder::class);
        }

        if (! SubscriptionPlan::query()->exists()) {
            PlanCatalog::sync();
        }

        $this->createAdmin();
    }

    private function createAdmin(): void
    {
        $email = trim((string) config('procheartisan.admin.email'));
        $password = (string) config('procheartisan.admin.password');

        if ($email === '' || $password === '') {
            if (! User::query()->where('role', UserRole::Admin)->exists()) {
                $this->command?->warn('Aucun administrateur : renseignez ADMIN_EMAIL et ADMIN_PASSWORD puis redéployez.');
            }

            return;
        }

        // Un compte existant n’est jamais modifié, ni promu administrateur.
        if (User::query()->where('email', $email)->exists()) {
            return;
        }

        if (mb_strlen($password) < self::MIN_PASSWORD_LENGTH) {
            $this->command?->warn('Administrateur non créé : ADMIN_PASSWORD doit compter au moins '.self::MIN_PASSWORD_LENGTH.' caractères.');

            return;
        }

        User::query()->create([
            'role' => UserRole::Admin,
            'account_status' => AccountStatus::Active,
            'first_name' => 'Admin',
            'last_name' => 'ProcheArtisan',
            'email' => $email,
            'password' => $password,
            'phone' => null,
        ]);
    }
}
