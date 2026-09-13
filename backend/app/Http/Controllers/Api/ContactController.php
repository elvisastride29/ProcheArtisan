<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreContactMessageRequest;
use App\Services\ContactMessageService;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    public function __construct(private readonly ContactMessageService $messages) {}

    public function store(StoreContactMessageRequest $request): JsonResponse
    {
        $this->messages->submit($request->validated(), $request->ip());

        return response()->json([
            'message' => 'Votre message a bien été envoyé. Nous vous répondrons sous 24 heures ouvrées.',
        ], 201);
    }
}
