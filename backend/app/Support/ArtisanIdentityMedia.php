<?php

namespace App\Support;

use App\Models\ArtisanProfile;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;
use Symfony\Component\HttpFoundation\StreamedResponse;

final class ArtisanIdentityMedia
{
    public const PRIVATE_DISK = 'local';

    public const LEGACY_PUBLIC_DISK = 'public';

    public static function storeCip(UploadedFile $file): string
    {
        return $file->store('artisans/cip', self::PRIVATE_DISK);
    }

    public static function deleteCip(?string $path): void
    {
        if (! filled($path)) {
            return;
        }

        foreach ([self::PRIVATE_DISK, self::LEGACY_PUBLIC_DISK] as $disk) {
            if (Storage::disk($disk)->exists($path)) {
                Storage::disk($disk)->delete($path);
            }
        }
    }

    public static function exists(?string $path): bool
    {
        if (! filled($path)) {
            return false;
        }

        return Storage::disk(self::PRIVATE_DISK)->exists($path)
            || Storage::disk(self::LEGACY_PUBLIC_DISK)->exists($path);
    }

    /**
     * Déplace une CIP du disque public vers le disque privé.
     *
     * @return 'migrated'|'already_private'|'missing'|'unchanged'
     */
    public static function migratePathFromPublic(string $path, bool $deletePublic = true): string
    {
        $private = Storage::disk(self::PRIVATE_DISK);
        $public = Storage::disk(self::LEGACY_PUBLIC_DISK);

        $onPrivate = $private->exists($path);
        $onPublic = $public->exists($path);

        if ($onPrivate && $onPublic) {
            if ($deletePublic) {
                $public->delete($path);
            }

            return 'already_private';
        }

        if ($onPrivate) {
            return 'already_private';
        }

        if (! $onPublic) {
            return 'missing';
        }

        $directory = dirname($path);
        if ($directory !== '.' && $directory !== '') {
            $private->makeDirectory($directory);
        }

        $private->put($path, $public->get($path));

        if (! $private->exists($path)) {
            throw new \RuntimeException("Échec de la copie privée pour {$path}.");
        }

        if ($deletePublic) {
            $public->delete($path);
        }

        return 'migrated';
    }

    /**
     * @return list<string>
     */
    public static function listPublicCipPaths(): array
    {
        $public = Storage::disk(self::LEGACY_PUBLIC_DISK);

        if (! $public->exists('artisans/cip')) {
            return [];
        }

        return collect($public->allFiles('artisans/cip'))
            ->filter(fn (string $path): bool => ! str_ends_with($path, '/.gitignore'))
            ->values()
            ->all();
    }

    public static function temporaryUrl(ArtisanProfile $profile, string $routeName, int $minutes = 15): ?string
    {
        if (! filled($profile->cip_photo_path) || ! self::exists($profile->cip_photo_path)) {
            return null;
        }

        return URL::temporarySignedRoute(
            $routeName,
            now()->addMinutes($minutes),
            ['artisanProfile' => $profile->id],
        );
    }

    public static function stream(?string $path, ?string $downloadName = 'carte-cip.jpg'): StreamedResponse
    {
        abort_unless(filled($path) && self::exists($path), 404);

        $diskName = Storage::disk(self::PRIVATE_DISK)->exists($path)
            ? self::PRIVATE_DISK
            : self::LEGACY_PUBLIC_DISK;

        $disk = Storage::disk($diskName);
        $mime = $disk->mimeType($path) ?: 'image/jpeg';

        return $disk->response($path, $downloadName, [
            'Content-Type' => $mime,
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
            'Content-Disposition' => 'inline; filename="'.$downloadName.'"',
        ]);
    }
}
