<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;

class RequestMedia
{
    public const DISK = 'local';

    public const VOICE_MAX_KB = 10240;

    public const ATTACHMENT_MAX_KB = 10240;

    /**
     * @return list<string>
     */
    public static function audioMimes(): array
    {
        return [
            'mp3', 'mpga', 'mpeg', 'wav', 'ogg', 'webm', 'm4a', 'aac', 'mp4', '3gp', 'flac', 'amr',
        ];
    }

    /**
     * @return list<string>
     */
    public static function audioMimeTypes(): array
    {
        return [
            'audio/mpeg',
            'audio/mp3',
            'audio/mp4',
            'audio/x-m4a',
            'audio/aac',
            'audio/wav',
            'audio/x-wav',
            'audio/wave',
            'audio/ogg',
            'audio/webm',
            'video/webm',
            'audio/flac',
            'audio/3gpp',
            'audio/amr',
            'audio/x-caf',
        ];
    }

    /**
     * @return list<string>
     */
    public static function attachmentMimes(): array
    {
        return array_merge(self::audioMimes(), [
            'jpg', 'jpeg', 'png', 'webp', 'gif',
            'pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'zip',
        ]);
    }

    /**
     * @return list<string>
     */
    public static function documentMimeTypes(): array
    {
        return [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'text/plain',
            'application/zip',
            'application/x-zip-compressed',
        ];
    }

    public static function isAllowedAttachment(UploadedFile $file): bool
    {
        $extension = strtolower((string) $file->getClientOriginalExtension());
        $mime = strtolower((string) ($file->getMimeType() ?: $file->getClientMimeType() ?: ''));
        $mime = explode(';', $mime)[0];

        $allowedImageMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        $allowedExtensions = self::attachmentMimes();

        if ($extension === '' || ! in_array($extension, $allowedExtensions, true)) {
            return false;
        }

        if (in_array($extension, ['jpg', 'jpeg', 'png', 'webp', 'gif'], true)) {
            return in_array($mime, $allowedImageMimes, true);
        }

        if (in_array($extension, self::audioMimes(), true)) {
            return in_array($mime, self::audioMimeTypes(), true) || str_starts_with($mime, 'audio/');
        }

        return in_array($mime, self::documentMimeTypes(), true);
    }

    public static function kindFor(UploadedFile $file): string
    {
        $mime = strtolower((string) ($file->getMimeType() ?: $file->getClientMimeType() ?: ''));
        $mime = explode(';', $mime)[0];
        $extension = strtolower((string) $file->getClientOriginalExtension());

        if (
            str_starts_with($mime, 'audio/')
            || $mime === 'video/webm'
            || in_array($extension, self::audioMimes(), true)
        ) {
            return 'audio';
        }

        if (str_starts_with($mime, 'image/') || in_array($extension, ['jpg', 'jpeg', 'png', 'webp', 'gif'], true)) {
            return 'image';
        }

        return 'file';
    }

    public static function safeOriginalName(UploadedFile $file): string
    {
        $name = basename($file->getClientOriginalName());
        $name = preg_replace('/[^\pL\pN.\-_\s()]+/u', '_', $name) ?: 'fichier';

        return mb_substr($name, 0, 180);
    }
}
