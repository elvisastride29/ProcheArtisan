<?php

namespace App\Http\Requests\Admin;

use App\Enums\ArtisanVerificationStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ListArtisansRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'verification_status' => ['sometimes', Rule::enum(ArtisanVerificationStatus::class)],
            'ready_only' => ['sometimes', 'boolean'],
        ];
    }
}
