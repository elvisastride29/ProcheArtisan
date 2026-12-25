<?php

namespace Tests\Feature;

use App\Enums\AccountStatus;
use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class GoogleAuthTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    protected function setUp(): void
    {
        parent::setUp();

        config([
            'services.google.client_id' => 'test-client',
            'services.google.client_secret' => 'test-secret',
            'services.google.redirect' => 'http://localhost:8000/api/auth/google/callback',
            'app.frontend_url' => 'http://localhost:4200',
        ]);
    }

    public function test_google_redirect_sends_the_browser_to_google(): void
    {
        $response = $this->get('/api/auth/google/redirect?role=artisan&intent=register');

        $response->assertRedirect();
        $this->assertStringContainsString('accounts.google.com', $response->headers->get('Location') ?? '');
        $this->assertStringContainsString('state=', $response->headers->get('Location') ?? '');
    }

    public function test_google_register_creates_an_incomplete_artisan_account(): void
    {
        $this->fakeGoogle();

        $state = $this->stateFor('artisan', 'register');

        $response = $this->get('/api/auth/google/callback?code=ok-code&state='.$state);

        $response->assertRedirect();
        $location = $response->headers->get('Location') ?? '';
        $this->assertStringContainsString('/auth/google/callback', $location);
        $this->assertStringContainsString('exchange=', $location);
        $this->assertStringNotContainsString('token=', $location);
        $this->assertStringContainsString('is_new=1', $location);

        parse_str(parse_url($location, PHP_URL_QUERY) ?: '', $query);
        $exchange = $query['exchange'] ?? null;
        $this->assertIsString($exchange);
        $this->assertSame(64, strlen($exchange));

        $exchanged = $this->postJson('/api/auth/google/exchange', ['exchange' => $exchange])
            ->assertOk()
            ->assertJsonPath('user.email', 'jean.dossou@gmail.com')
            ->json();

        $this->assertNotEmpty($exchanged['token']);

        $this->postJson('/api/auth/google/exchange', ['exchange' => $exchange])
            ->assertUnprocessable();

        $user = User::query()->where('email', 'jean.dossou@gmail.com')->first();
        $this->assertNotNull($user);
        $this->assertSame(UserRole::Artisan, $user->role);
        $this->assertSame(AccountStatus::Active, $user->account_status);
        $this->assertSame('google', $user->auth_provider);
        $this->assertNull($user->artisanProfile);
        $this->assertFalse($user->profileIsComplete());
    }

    public function test_google_login_without_account_is_rejected(): void
    {
        $this->fakeGoogle();

        $state = $this->stateFor('client', 'login');
        $response = $this->get('/api/auth/google/callback?code=ok-code&state='.$state);

        $response->assertRedirect();
        $this->assertStringContainsString('error=', $response->headers->get('Location') ?? '');
        $this->assertDatabaseMissing('users', ['email' => 'jean.dossou@gmail.com']);
    }

    public function test_tampered_google_state_is_rejected(): void
    {
        $this->fakeGoogle();

        $state = $this->stateFor('artisan', 'register').'tampered';
        $response = $this->get('/api/auth/google/callback?code=ok-code&state='.$state);

        $response->assertRedirect();
        $this->assertStringContainsString('error=', $response->headers->get('Location') ?? '');
    }

    private function fakeGoogle(): void
    {
        Http::fake([
            'https://oauth2.googleapis.com/token' => Http::response([
                'access_token' => 'ya29.test',
                'token_type' => 'Bearer',
            ]),
            'https://www.googleapis.com/oauth2/v3/userinfo' => Http::response([
                'sub' => 'google-123',
                'email' => 'jean.dossou@gmail.com',
                'given_name' => 'Jean',
                'family_name' => 'Dossou',
                'email_verified' => true,
            ]),
        ]);
    }

    private function stateFor(string $role, string $intent): string
    {
        $payload = json_encode([
            'role' => $role,
            'intent' => $intent,
            'n' => 'abc',
            'exp' => now()->addMinutes(10)->timestamp,
        ], JSON_THROW_ON_ERROR);

        $body = rtrim(strtr(base64_encode($payload), '+/', '-_'), '=');
        $signature = hash_hmac('sha256', $body, (string) config('app.key'));

        return $body.'.'.$signature;
    }
}
