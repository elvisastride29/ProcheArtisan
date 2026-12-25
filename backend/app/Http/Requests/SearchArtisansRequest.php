<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SearchArtisansRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'category_id' => ['sometimes', 'integer', 'exists:categories,id'],
            'service_id' => ['sometimes', 'integer', 'exists:services,id'],
            'city' => ['sometimes', 'string', 'max:120'],
            'district' => ['sometimes', 'string', 'max:120'],
            'q' => ['sometimes', 'string', 'max:120'],
            'min_rating' => ['sometimes', 'numeric', 'min:0', 'max:5'],
            'online' => ['sometimes', 'boolean'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
            'page' => ['sometimes', 'integer', 'min:1'],
            'sort' => ['sometimes', 'string', 'in:featured,rating,reviews'],
        ];
    }

    protected function prepareForValidation(): void
    {
        if ($this->exists('online')) {
            $this->merge([
                'online' => $this->boolean('online'),
            ]);
        }
    }
}
