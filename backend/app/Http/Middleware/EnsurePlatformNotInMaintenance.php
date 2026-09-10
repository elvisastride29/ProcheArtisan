<?php

namespace App\Http\Middleware;

use App\Enums\UserRole;
use App\Services\SettingsService;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsurePlatformNotInMaintenance
{
    public function __construct(private readonly SettingsService $settings)
    {
    }

    public function handle(Request $request, Closure $next): Response
    {
        if (! $this->settings->maintenanceMode()) {
            return $next($request);
        }

        if ($this->isExempt($request)) {
            return $next($request);
        }

        $user = $request->user() ?? $request->user('sanctum');

        if ($user?->role === UserRole::Admin) {
            return $next($request);
        }

        return response()->json([
            'message' => 'La plateforme est temporairement en maintenance.',
        ], 503);
    }

    private function isExempt(Request $request): bool
    {
        return $request->is(
            'api/auth/login',
            'api/auth/logout',
            'api/auth/forgot-password',
            'api/auth/reset-password',
            'api/settings/public',
        );
    }
}
