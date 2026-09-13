<?php

namespace App\Http\Controllers\Api;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\AuthService;
use App\Services\GoogleOAuthService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use RuntimeException;
use Throwable;

class GoogleAuthController extends Controller
{
    public function __construct(
        private readonly GoogleOAuthService $google,
        private readonly AuthService $authService,
    ) {}

    public function redirect(Request $request): RedirectResponse
    {
        $role = $this->roleFrom($request->query('role'));
        $intent = $request->query('intent') === 'login' ? 'login' : 'register';

        if (! $this->google->isConfigured()) {
            return $this->frontRedirect([
                'error' => 'La connexion Google n’est pas encore configurée.',
            ]);
        }

        $state = $this->encodeState($role, $intent);

        return redirect()->away($this->google->authorizationUrl($state));
    }

    public function callback(Request $request): RedirectResponse
    {
        if ($request->filled('error')) {
            return $this->frontRedirect([
                'error' => 'Connexion Google annulée.',
            ]);
        }

        $code = (string) $request->query('code', '');
        $state = $this->decodeState((string) $request->query('state', ''));

        if ($code === '' || $state === null) {
            return $this->frontRedirect([
                'error' => 'Réponse Google invalide. Réessayez.',
            ]);
        }

        try {
            $googleUser = $this->google->userFromCode($code);
            $result = $this->authService->loginOrRegisterWithGoogle(
                $googleUser,
                $state['role'],
                $state['intent'],
            );
        } catch (ValidationException $e) {
            return $this->frontRedirect([
                'error' => collect($e->errors())->flatten()->first() ?: 'Connexion Google impossible.',
            ]);
        } catch (RuntimeException $e) {
            return $this->frontRedirect([
                'error' => $e->getMessage(),
            ]);
        } catch (Throwable) {
            return $this->frontRedirect([
                'error' => 'Connexion Google impossible pour le moment.',
            ]);
        }

        $exchange = Str::random(64);
        Cache::put('google_auth_exchange:'.$exchange, [
            'token' => $result['token']->plainTextToken,
            'user_id' => $result['user']->id,
            'is_new' => (bool) $result['is_new'],
        ], now()->addMinutes(2));

        return $this->frontRedirect([
            'exchange' => $exchange,
            'is_new' => $result['is_new'] ? '1' : '0',
            'role' => $result['user']->role->value,
        ]);
    }

    public function exchange(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'exchange' => ['required', 'string', 'size:64'],
        ]);

        $key = 'google_auth_exchange:'.$validated['exchange'];
        $payload = Cache::pull($key);

        if (! is_array($payload) || empty($payload['token']) || empty($payload['user_id'])) {
            throw ValidationException::withMessages([
                'exchange' => ['Code Google expiré ou invalide. Réessayez.'],
            ]);
        }

        $user = User::query()->find($payload['user_id']);
        abort_unless($user, 404);

        return response()->json([
            'token' => $payload['token'],
            'user' => UserResource::make($user),
            'is_new' => (bool) ($payload['is_new'] ?? false),
        ]);
    }

    private function roleFrom(mixed $value): UserRole
    {
        return $value === 'artisan' ? UserRole::Artisan : UserRole::Client;
    }

    private function encodeState(UserRole $role, string $intent): string
    {
        $payload = json_encode([
            'role' => $role->value,
            'intent' => $intent,
            'n' => bin2hex(random_bytes(8)),
            'exp' => now()->addMinutes(10)->timestamp,
        ], JSON_THROW_ON_ERROR);

        $body = rtrim(strtr(base64_encode($payload), '+/', '-_'), '=');
        $signature = hash_hmac('sha256', $body, (string) config('app.key'));

        return $body.'.'.$signature;
    }

    /**
     * @return array{role: UserRole, intent: string}|null
     */
    private function decodeState(string $state): ?array
    {
        if ($state === '' || ! str_contains($state, '.')) {
            return null;
        }

        [$body, $signature] = explode('.', $state, 2);
        $expected = hash_hmac('sha256', $body, (string) config('app.key'));

        if (! hash_equals($expected, $signature)) {
            return null;
        }

        $padded = strtr($body, '-_', '+/');
        $padded .= str_repeat('=', (4 - strlen($padded) % 4) % 4);
        $decoded = json_decode((string) base64_decode($padded, true), true);

        if (! is_array($decoded) || ! isset($decoded['role'], $decoded['intent'], $decoded['exp'])) {
            return null;
        }

        if ((int) $decoded['exp'] < now()->timestamp) {
            return null;
        }

        $role = $decoded['role'] === 'artisan' ? UserRole::Artisan : UserRole::Client;
        $intent = $decoded['intent'] === 'login' ? 'login' : 'register';

        return ['role' => $role, 'intent' => $intent];
    }

    /**
     * @param  array<string, string>  $query
     */
    private function frontRedirect(array $query): RedirectResponse
    {
        $base = rtrim((string) config('app.frontend_url'), '/').'/auth/google/callback';

        return redirect()->away($base.'?'.http_build_query($query));
    }
}
