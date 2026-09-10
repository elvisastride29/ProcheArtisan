<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateSettingsRequest;
use App\Http\Resources\SettingResource;
use App\Services\SettingsService;
use Illuminate\Http\JsonResponse;

class SettingController extends Controller
{
    public function __construct(private readonly SettingsService $settings)
    {
    }

    public function index(): JsonResponse
    {
        return response()->json([
            'settings' => SettingResource::collection($this->settings->all()),
        ]);
    }

    public function update(UpdateSettingsRequest $request): JsonResponse
    {
        return response()->json([
            'settings' => SettingResource::collection(
                $this->settings->updateMany($request->validated('settings'), $request->user())
            ),
        ]);
    }
}
