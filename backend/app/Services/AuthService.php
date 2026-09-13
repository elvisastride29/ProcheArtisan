<?php

namespace App\Services;

use App\Enums\AccountStatus;
use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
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

    /**
     * @param  array{id: string, email: string, first_name: string, last_name: string, email_verified: bool}  $google
     * @return array{user: User, token: NewAccessToken, is_new: bool}
     */
    public function loginOrRegisterWithGoogle(array $google, UserRole $role, string $intent): array
    {
        if ($role === UserRole::Admin) {
            throw ValidationException::withMessages([
                'google' => ['Cette connexion n’est pas disponible pour l’administration.'],
            ]);
        }

        $user = User::query()->where('google_id', $google['id'])->first();

        if (! $user) {
            $user = User::query()->where('email', $google['email'])->first();

            if ($user) {
                if (! ($google['email_verified'] ?? false)) {
                    throw ValidationException::withMessages([
                        'google' => ['Votre adresse Google n’est pas vérifiée. Impossible de lier le compte.'],
                    ]);
                }

                // Empêche la prise de contrôle via inscription e-mail non vérifiée.
                if ($user->auth_provider === 'password' && $user->email_verified_at === null) {
                    throw ValidationException::withMessages([
                        'google' => ['Un compte existe déjà avec cet e-mail. Connectez-vous avec votre mot de passe.'],
                    ]);
                }

                if (filled($user->google_id) && $user->google_id !== $google['id']) {
                    throw ValidationException::withMessages([
                        'google' => ['Cet e-mail est déjà lié à un autre compte Google.'],
                    ]);
                }
            }
        }

        if ($user) {
            if ($user->role !== $role) {
                throw ValidationException::withMessages([
                    'google' => ['Un compte existe déjà avec cet e-mail pour un autre type d’espace.'],
                ]);
            }

            if ($user->account_status !== AccountStatus::Active) {
                throw ValidationException::withMessages([
                    'email' => ['Ce compte est suspendu.'],
                ]);
            }

            $user->forceFill([
                'google_id' => $user->google_id ?: $google['id'],
                'auth_provider' => $user->auth_provider === 'password' ? 'password' : 'google',
                'email_verified_at' => $user->email_verified_at ?? ($google['email_verified'] ? now() : null),
            ])->save();

            $user->tokens()->delete();

            return [...$this->tokenPayload($user), 'is_new' => false];
        }

        if ($intent === 'login') {
            throw ValidationException::withMessages([
                'google' => ['Aucun compte ProcheArtisan n’est associé à cet e-mail Google. Inscrivez-vous d’abord.'],
            ]);
        }

        $user = User::query()->create([
            'role' => $role,
            'account_status' => AccountStatus::Active,
            'first_name' => $google['first_name'],
            'last_name' => $google['last_name'],
            'email' => $google['email'],
            'google_id' => $google['id'],
            'auth_provider' => 'google',
            'email_verified_at' => $google['email_verified'] ? now() : null,
            'password' => Str::password(40),
            'phone' => null,
        ]);

        return [...$this->tokenPayload($user), 'is_new' => true];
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

    public function updateProfile(User $user, array $data): User
    {
        $user->fill([
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'],
            'phone' => $data['phone'] ?? null,
        ])->save();

        $user->load('artisanProfile');

        return $user;
    }

    public function updatePassword(User $user, string $currentPassword, string $password): void
    {
        if (! Hash::check($currentPassword, $user->password)) {
            throw ValidationException::withMessages([
                'current_password' => ['Le mot de passe actuel est incorrect.'],
            ]);
        }

        $user->forceFill([
            'password' => $password,
        ])->save();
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
        $user->forceFill(['last_seen_at' => now()])->saveQuietly();
        $user->load('artisanProfile');

        return [
            'user' => $user,
            'token' => $user->createToken('api'),
        ];
    }
}
