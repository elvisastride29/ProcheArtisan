<?php

namespace App\Services;

use App\Enums\ArtisanVerificationStatus;
use App\Models\ArtisanProfile;
use App\Models\Category;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\ConflictHttpException;

class ArtisanProfileService
{
    public function __construct(private readonly NotificationService $notifications)
    {
    }

    public function getFor(User $user): ?ArtisanProfile
    {
        return $user->artisanProfile()
            ->with([
                'category',
                'artisanServices.service',
                'locations',
            ])
            ->first();
    }

    public function requireFor(User $user): ArtisanProfile
    {
        $profile = $this->getFor($user);

        if (! $profile) {
            abort(422, 'Créez d’abord votre profil professionnel.');
        }

        return $profile;
    }

    public function create(User $user, array $data, ?UploadedFile $photo = null): ArtisanProfile
    {
        if ($user->artisanProfile()->exists()) {
            throw new ConflictHttpException('Un profil professionnel existe déjà.');
        }

        $this->assertCategoryActive((int) $data['category_id']);

        return DB::transaction(function () use ($user, $data, $photo): ArtisanProfile {
            $profile = $user->artisanProfile()->create([
                'category_id' => $data['category_id'],
                'display_name' => $data['display_name'],
                'description' => $data['description'] ?? null,
                'years_of_experience' => $data['years_of_experience'] ?? null,
                'specialties' => $data['specialties'] ?? null,
                'contact_phone' => $data['contact_phone'] ?? $user->phone,
                'verification_status' => ArtisanVerificationStatus::Pending,
                'rating_average' => 0,
                'reviews_count' => 0,
            ]);

            if ($photo) {
                $profile->update([
                    'photo_path' => $photo->store('artisans/photos', 'public'),
                ]);
            }

            $this->notifications->notifyAdmins(
                NotificationService::ARTISAN_PENDING,
                'Nouveau dossier artisan',
                $profile->display_name.' a créé un profil en attente de validation.',
                ['artisan_profile_id' => $profile->id],
            );

            return $profile->load(['category', 'artisanServices.service', 'locations']);
        });
    }

    public function update(User $user, array $data, ?UploadedFile $photo = null): ArtisanProfile
    {
        $profile = $this->requireFor($user);

        if (array_key_exists('category_id', $data) && (int) $data['category_id'] !== $profile->category_id) {
            $this->assertCategoryActive((int) $data['category_id']);

            if ($profile->artisanServices()->exists()) {
                throw ValidationException::withMessages([
                    'category_id' => ['Impossible de changer de métier tant que des services sont associés au profil.'],
                ]);
            }
        }

        return DB::transaction(function () use ($profile, $user, $data, $photo): ArtisanProfile {
            if ($photo) {
                if ($profile->photo_path) {
                    Storage::disk('public')->delete($profile->photo_path);
                }
                $data['photo_path'] = $photo->store('artisans/photos', 'public');
            }

            unset($data['verification_status'], $data['verified_at'], $data['rating_average'], $data['reviews_count']);

            $resubmitted = $profile->verification_status === ArtisanVerificationStatus::Rejected;

            if ($resubmitted) {
                $data['verification_status'] = ArtisanVerificationStatus::Pending;
                $data['rejection_reason'] = null;
            }

            $profile->update($data);

            if ($resubmitted) {
                $this->notifications->notifyAdmins(
                    NotificationService::ARTISAN_PENDING,
                    'Dossier artisan à relire',
                    $profile->display_name.' a mis à jour son dossier après un refus.',
                    ['artisan_profile_id' => $profile->id],
                );
            }

            return $profile->fresh()->load(['category', 'artisanServices.service', 'locations']);
        });
    }

    public function completeness(ArtisanProfile $profile): array
    {
        $hasActiveService = $profile->artisanServices()->where('is_active', true)->exists();
        $hasPrimaryLocation = $profile->locations()->where('is_primary', true)->exists();

        return [
            'has_category' => $profile->category_id !== null,
            'has_active_service' => $hasActiveService,
            'has_primary_location' => $hasPrimaryLocation,
            'is_ready_for_validation' => $hasActiveService && $hasPrimaryLocation,
        ];
    }

    private function assertCategoryActive(int $categoryId): void
    {
        $exists = Category::query()
            ->where('id', $categoryId)
            ->where('is_active', true)
            ->exists();

        if (! $exists) {
            throw ValidationException::withMessages([
                'category_id' => ['Cette catégorie n’est pas disponible.'],
            ]);
        }
    }
}
