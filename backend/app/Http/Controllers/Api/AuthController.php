<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\ForgotPasswordRequest;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterArtisanRequest;
use App\Http\Requests\Auth\RegisterClientRequest;
use App\Http\Requests\Auth\ResetPasswordRequest;
use App\Http\Requests\Auth\UpdatePasswordRequest;
use App\Http\Requests\Auth\UpdateProfileRequest;
use App\Http\Resources\UserResource;
use App\Services\AuthService;
use App\Support\Presence;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function __construct(private readonly AuthService $authService) {}

    public function registerClient(RegisterClientRequest $request): JsonResponse
    {
        return $this->authenticatedResponse(
            $this->authService->registerClient($request->validated()),
            201
        );
    }

    public function registerArtisan(RegisterArtisanRequest $request): JsonResponse
    {
        return $this->authenticatedResponse(
            $this->authService->registerArtisan($request->validated()),
            201
        );
    }

    public function login(LoginRequest $request): JsonResponse
    {
        return $this->authenticatedResponse(
            $this->authService->login(
                $request->validated('email'),
                $request->validated('password'),
            )
        );
    }

    public function logout(Request $request): JsonResponse
    {
        $this->authService->logout($request->user());

        return response()->json([
            'message' => 'Déconnexion réussie.',
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        $request->user()->load('artisanProfile');

        return response()->json([
            'user' => UserResource::make($request->user()),
        ]);
    }

    public function heartbeat(Request $request): JsonResponse
    {
        $user = $request->user();
        $user->forceFill(['last_seen_at' => now()])->saveQuietly();

        return response()->json(Presence::payload($user->last_seen_at));
    }

    public function updateMe(UpdateProfileRequest $request): JsonResponse
    {
        $user = $this->authService->updateProfile($request->user(), $request->validated());

        return response()->json([
            'user' => UserResource::make($user),
            'message' => 'Profil mis à jour.',
        ]);
    }

    public function updatePassword(UpdatePasswordRequest $request): JsonResponse
    {
        $this->authService->updatePassword(
            $request->user(),
            $request->validated('current_password'),
            $request->validated('password'),
        );

        return response()->json([
            'message' => 'Mot de passe mis à jour.',
        ]);
    }

    public function forgotPassword(ForgotPasswordRequest $request): JsonResponse
    {
        $this->authService->sendResetLink($request->validated('email'));

        return response()->json([
            'message' => 'Si un compte correspond à cette adresse, un lien de réinitialisation a été envoyé.',
        ]);
    }

    public function validateResetToken(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => ['required', 'email'],
            'token' => ['required', 'string'],
        ]);

        return response()->json([
            'valid' => $this->authService->resetTokenIsValid($data['email'], $data['token']),
        ]);
    }

    public function resetPassword(ResetPasswordRequest $request): JsonResponse
    {
        $this->authService->resetPassword($request->validated());

        return response()->json([
            'message' => 'Votre mot de passe a été réinitialisé.',
        ]);
    }

    private function authenticatedResponse(array $payload, int $status = 200): JsonResponse
    {
        return response()->json([
            'user' => UserResource::make($payload['user']),
            'token' => $payload['token']->plainTextToken,
        ], $status);
    }
}
