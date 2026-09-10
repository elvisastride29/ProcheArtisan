<?php

namespace App\Http\Middleware;

use App\Enums\UserRole;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserHasRole
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        $allowed = array_map(
            fn (string $role): UserRole => UserRole::from($role),
            $roles
        );

        if (! $user || ! in_array($user->role, $allowed, true)) {
            return response()->json([
                'message' => 'Accès non autorisé pour ce rôle.',
            ], 403);
        }

        return $next($request);
    }
}
