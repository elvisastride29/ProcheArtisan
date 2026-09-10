<?php

namespace App\Services;

use App\Enums\AccountStatus;
use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\NewAccessToken;

class AuthService
{
    public function registerClient(array $data): array
    {
        return $this->register($data, UserRole::Client);
    }

    public function registerArtisan(array $data): array
    {
        return $this->register($data, UserRole::Artisan);
    }

    public function login(string $email, string $password): array
    {
        $user = User::query()->where('email', $email)->first();

        if (! $user || ! Hash::check($password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Identifiants incorrects.'],
            ]);
        }

        if ($user->account_status !== AccountStatus::Active) {
            throw ValidationException::withMessages([
                'email' => ['Ce compte est suspendu.'],
            ]);
        }

        $user->tokens()->delete();

        return $this->tokenPayload($user);
    }

    public function logout(User $user): void
    {
        $user->currentAccessToken()?->delete();
    }

    public function sendResetLink(string $email): void
    {
        $status = Password::sendResetLink(['email' => $email]);

        if ($status === Password::RESET_THROTTLED) {
            abort(429, 'Veuillez patienter une minute avant de renvoyer un e-mail.');
        }
    }

    public function resetTokenIsValid(string $email, string $token): bool
    {
        $user = User::query()->where('email', $email)->first();

        if (! $user) {
            return false;
        }

        return Password::broker()->tokenExists($user, $token);
    }

    public function resetPassword(array $data): void
    {
        $status = Password::reset(
            [
                'email' => $data['email'],
                'password' => $data['password'],
                'password_confirmation' => $data['password_confirmation'],
                'token' => $data['token'],
            ],
            function (User $user, string $password): void {
                $user->forceFill([
                    'password' => $password,
                ])->save();
                $user->tokens()->delete();
            }
        );

        if ($status !== Password::PASSWORD_RESET) {
            throw ValidationException::withMessages([
                'token' => ['Lien invalide ou expiré.'],
            ]);
        }
    }

    private function register(array $data, UserRole $role): array
    {
        $user = User::query()->create([
            'role' => $role,
            'account_status' => AccountStatus::Active,
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'],
            'email' => $data['email'],
            'password' => $data['password'],
            'phone' => $data['phone'] ?? null,
        ]);

        return $this->tokenPayload($user);
    }

    /**
     * @return array{user: User, token: NewAccessToken}
     */
    private function tokenPayload(User $user): array
    {
        $user->load('artisanProfile');

        return [
            'user' => $user,
            'token' => $user->createToken('api'),
        ];
    }
}
