<?php

namespace App\Http\Requests\Client;

use App\Support\RequestMedia;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\File;
use Illuminate\Validation\Validator;

class StoreServiceRequestRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'artisan_profile_id' => ['nullable', 'integer', 'exists:artisan_profiles,id'],
            'service_id' => ['required', 'integer', 'exists:services,id'],
            'title' => ['required', 'string', 'max:180'],
            'description' => ['nullable', 'string', 'max:5000'],
            'city' => ['required', 'string', 'max:120'],
            'district' => ['nullable', 'string', 'max:120'],
            'preferred_date' => ['nullable', 'date', 'after_or_equal:today'],
            'preferred_time' => ['nullable', 'date_format:H:i'],
            'photos' => ['nullable', 'array', 'max:5'],
            'photos.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'voice' => [
                'nullable',
                File::types(RequestMedia::audioMimes())->max(RequestMedia::VOICE_MAX_KB),
            ],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $description = trim((string) $this->input('description', ''));

            if ($description === '' && ! $this->file('voice')) {
                $validator->errors()->add(
                    'description',
                    'Ajoutez une description écrite, un message vocal, ou les deux.'
                );
            }

            if (! $this->filled('artisan_profile_id') && $description === '') {
                $validator->errors()->add(
                    'description',
                    'Décrivez votre besoin pour publier une demande ouverte.'
                );
            }
        });
    }
}
