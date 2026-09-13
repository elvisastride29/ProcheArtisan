<?php

namespace App\Console\Commands;

use App\Models\ArtisanProfile;
use App\Support\ArtisanIdentityMedia;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;
use Throwable;

class MigrateCipPhotosToPrivate extends Command
{
    protected $signature = 'artisans:migrate-cip-to-private
                            {--dry-run : Simule sans écrire ni supprimer de fichiers}
                            {--keep-public : Conserve la copie publique après migration}
                            {--prune-orphans : Supprime les CIP publiques non référencées en base}';

    protected $description = 'Déplace les photos CIP du disque public vers le stockage privé.';

    public function handle(): int
    {
        $dryRun = (bool) $this->option('dry-run');
        $deletePublic = ! (bool) $this->option('keep-public');
        $pruneOrphans = (bool) $this->option('prune-orphans');

        if ($dryRun) {
            $this->warn('Mode simulation (--dry-run) : aucun fichier ne sera modifié.');
        }

        $profiles = ArtisanProfile::query()
            ->whereNotNull('cip_photo_path')
            ->where('cip_photo_path', '!=', '')
            ->orderBy('id')
            ->get(['id', 'display_name', 'cip_photo_path']);

        $stats = [
            'migrated' => 0,
            'already_private' => 0,
            'missing' => 0,
            'failed' => 0,
            'orphans_removed' => 0,
        ];

        $this->info($profiles->count().' profil(s) avec CIP référencée.');

        foreach ($profiles as $profile) {
            $path = (string) $profile->cip_photo_path;

            try {
                if ($dryRun) {
                    $status = $this->previewStatus($path);
                } else {
                    $status = ArtisanIdentityMedia::migratePathFromPublic($path, $deletePublic);
                }

                $stats[$status] = ($stats[$status] ?? 0) + 1;
                $this->line(sprintf(
                    '  [#%d %s] %s → %s',
                    $profile->id,
                    $profile->display_name,
                    $path,
                    $status,
                ));
            } catch (Throwable $e) {
                $stats['failed']++;
                $this->error(sprintf(
                    '  [#%d %s] ÉCHEC %s : %s',
                    $profile->id,
                    $profile->display_name,
                    $path,
                    $e->getMessage(),
                ));
            }
        }

        if ($pruneOrphans) {
            $referenced = $profiles->pluck('cip_photo_path')->filter()->all();
            $publicPaths = ArtisanIdentityMedia::listPublicCipPaths();
            $orphans = array_values(array_diff($publicPaths, $referenced));

            $this->newLine();
            $this->info(count($orphans).' fichier(s) public(s) orphelin(s) sous artisans/cip.');

            foreach ($orphans as $orphan) {
                if ($dryRun) {
                    $this->line("  [orphan] {$orphan} → would_delete");
                    $stats['orphans_removed']++;

                    continue;
                }

                Storage::disk(ArtisanIdentityMedia::LEGACY_PUBLIC_DISK)->delete($orphan);
                $stats['orphans_removed']++;
                $this->line("  [orphan] {$orphan} → deleted");
            }
        }

        $this->newLine();
        $this->table(
            ['Résultat', 'Nombre'],
            collect($stats)->map(fn (int $count, string $key) => [$key, $count])->values()->all(),
        );

        if ($stats['failed'] > 0) {
            return self::FAILURE;
        }

        if ($stats['missing'] > 0) {
            $this->warn('Certaines CIP sont absentes des deux disques : vérifier les chemins en base.');
        }

        $this->info($dryRun ? 'Simulation terminée.' : 'Migration CIP terminée.');

        return self::SUCCESS;
    }

    private function previewStatus(string $path): string
    {
        $private = Storage::disk(ArtisanIdentityMedia::PRIVATE_DISK)->exists($path);
        $public = Storage::disk(ArtisanIdentityMedia::LEGACY_PUBLIC_DISK)->exists($path);

        if ($private) {
            return 'already_private';
        }

        if ($public) {
            return 'migrated';
        }

        return 'missing';
    }
}
