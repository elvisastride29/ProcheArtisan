<?php

namespace App\Http\Requests;

use App\Support\RequestMedia;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\Validator;

class StoreRequestMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'body' => ['nullable', 'string', 'max:4000'],
            'attachment' => ['nullable'],
        ];
    }

    public function messages(): array
    {
        return [
            'attachment.uploaded' => 'Le fichier n’a pas pu être envoyé. Réduisez-le sous 8 Mo, puis réessayez.',
            'attachment.file' => 'La pièce jointe n’est pas un fichier valide.',
            'attachment.max' => 'La pièce jointe ne doit pas dépasser 10 Mo.',
            'body.max' => 'Le message ne peut pas dépasser 4000 caractères.',
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $body = trim((string) $this->input('body', ''));
            $file = $this->file('attachment');

            if ($body === '' && ! $file instanceof UploadedFile) {
                $validator->errors()->add(
                    'body',
                    'Écrivez un message ou joignez un fichier (photo, audio ou document).'
                );

                return;
            }

            if ($file instanceof UploadedFile && ! $file->isValid()) {
                $validator->errors()->add(
                    'attachment',
                    'Impossible d’envoyer le fichier. Il est trop volumineux ou le transfert a échoué.'
                );

                return;
            }

            if ($file instanceof UploadedFile && $file->getSize() > RequestMedia::ATTACHMENT_MAX_KB * 1024) {
                $validator->errors()->add('attachment', 'Le fichier est trop volumineux (10 Mo maximum).');

                return;
            }

            if ($file instanceof UploadedFile && ! RequestMedia::isAllowedAttachment($file)) {
                $validator->errors()->add(
                    'attachment',
                    'Format non accepté. Envoyez une photo (JPG, PNG, WEBP), un audio (MP3, WEBM, M4A, OGG, WAV) ou un document (PDF, Word, Excel, TXT, ZIP).'
                );
            }
        });
    }
}
