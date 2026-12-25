<?php

namespace App\Http\Requests;

use App\Enums\RequestModerationStatus;
use App\Enums\ServiceRequestStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ListServiceRequestsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'status' => ['sometimes', Rule::enum(ServiceRequestStatus::class)],
            'moderation_status' => ['sometimes', Rule::enum(RequestModerationStatus::class)],
            'visibility' => ['sometimes', 'in:direct,open'],
            'category_id' => ['sometimes', 'integer', 'exists:categories,id'],
            'q' => ['sometimes', 'string', 'max:180'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:200'],
        ];
    }
}
