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
        User::query()->firstOrCreate(
            ['email' => 'admin@procheartisan.test'],
            [
                'role' => UserRole::Admin,
                'account_status' => AccountStatus::Active,
                'first_name' => 'Admin',
                'last_name' => 'ProcheArtisan',
                'password' => 'password',
                'phone' => null,
            ]
        );
    }
}
