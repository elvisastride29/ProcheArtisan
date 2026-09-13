<?php

namespace App\Http\Requests;

use App\Models\ContactMessage;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreContactMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190'],
            'subject' => ['required', 'string', Rule::in(array_keys(ContactMessage::SUBJECTS))],
            'message' => ['required', 'string', 'min:20', 'max:4000'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Indiquez votre nom.',
            'email.required' => 'Indiquez votre adresse e-mail.',
            'email.email' => 'L’adresse e-mail n’est pas valide.',
            'subject.required' => 'Choisissez un sujet.',
            'subject.in' => 'Ce sujet n’est pas reconnu.',
            'message.required' => 'Écrivez votre message.',
            'message.min' => 'Le message doit contenir au moins 20 caractères.',
            'message.max' => 'Le message ne peut pas dépasser 4000 caractères.',
        ];
    }
}
