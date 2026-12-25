<?php

namespace Database\Seeders;

use App\Enums\AccountStatus;
use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $admins = [
            ['email' => 'admin@procheartisan.test', 'first_name' => 'Admin', 'last_name' => 'ProcheArtisan', 'phone' => '+229 90 00 00 01'],
            ['email' => 'admin.moderation@procheartisan.test', 'first_name' => 'Sandrine', 'last_name' => 'Kouassi', 'phone' => '+229 90 00 00 02'],
            ['email' => 'admin.support@procheartisan.test', 'first_name' => 'Parfait', 'last_name' => 'Houngbo', 'phone' => '+229 90 00 00 03'],
        ];

        foreach ($admins as $admin) {
            User::query()->updateOrCreate(
                ['email' => $admin['email']],
                [
                    'role' => UserRole::Admin,
                    'account_status' => AccountStatus::Active,
                    'first_name' => $admin['first_name'],
                    'last_name' => $admin['last_name'],
                    'password' => 'password',
                    'phone' => $admin['phone'],
                    'email_verified_at' => now()->subMonths(6),
                ]
            );
        }
    }
}
