<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use RuntimeException;

class GoogleOAuthService
{
    public function authorizationUrl(string $state): string
    {
        $this->assertConfigured();

        return 'https://accounts.google.com/o/oauth2/v2/auth?'.http_build_query([
            'client_id' => config('services.google.client_id'),
            'redirect_uri' => config('services.google.redirect'),
            'response_type' => 'code',
            'scope' => 'openid email profile',
            'state' => $state,
            'access_type' => 'online',
            'prompt' => 'select_account',
        ]);
    }

    /**
     * @return array{id: string, email: string, first_name: string, last_name: string, email_verified: bool}
     */
    public function userFromCode(string $code): array
    {
        $this->assertConfigured();

        $tokenResponse = Http::asForm()->post('https://oauth2.googleapis.com/token', [
            'code' => $code,
            'client_id' => config('services.google.client_id'),
            'client_secret' => config('services.google.client_secret'),
            'redirect_uri' => config('services.google.redirect'),
            'grant_type' => 'authorization_code',
        ]);

        if (! $tokenResponse->successful() || blank($tokenResponse->json('access_token'))) {
            throw new RuntimeException('Impossible de valider la connexion Google.');
        }

        $profile = Http::withToken((string) $tokenResponse->json('access_token'))
            ->get('https://www.googleapis.com/oauth2/v3/userinfo');

        if (! $profile->successful() || blank($profile->json('email'))) {
            throw new RuntimeException('Google n’a pas renvoyé d’adresse e-mail.');
        }

        $fullName = trim((string) ($profile->json('name') ?: ''));
        $parts = preg_split('/\s+/', $fullName) ?: [];
        $first = (string) ($profile->json('given_name') ?: ($parts[0] ?? 'Utilisateur'));
        $last = (string) ($profile->json('family_name') ?: (count($parts) > 1 ? implode(' ', array_slice($parts, 1)) : 'Google'));

        return [
            'id' => (string) $profile->json('sub'),
            'email' => strtolower((string) $profile->json('email')),
            'first_name' => $first,
            'last_name' => $last,
            'email_verified' => (bool) $profile->json('email_verified'),
        ];
    }

    public function isConfigured(): bool
    {
        return filled(config('services.google.client_id'))
            && filled(config('services.google.client_secret'))
            && filled(config('services.google.redirect'));
    }

    private function assertConfigured(): void
    {
        if (! $this->isConfigured()) {
            throw new RuntimeException('La connexion Google n’est pas encore configurée.');
        }
    }
}
