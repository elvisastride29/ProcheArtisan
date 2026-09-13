<?php

namespace App\Services;

use App\Enums\ArtisanVerificationStatus;
use App\Mail\ArtisanAccountVerifiedMail;
use App\Models\ArtisanProfile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;

class ArtisanVerificationService
{
    public function __construct(
        private readonly ArtisanProfileService $profiles,
        private readonly NotificationService $notifications,
    ) {}

    public function verify(ArtisanProfile $profile): ArtisanProfile
    {
        $this->assertCurrent($profile, ArtisanVerificationStatus::Pending);

        $completeness = $this->profiles->completeness($profile);

        if (! $completeness['is_ready_for_validation']) {
            throw ValidationException::withMessages([
                'profile' => ['Le dossier est incomplet : une photo complète, une photo de la carte CIP, au moins un service actif et une zone principale sont requis.'],
            ]);
        }

        $verified = DB::transaction(function () use ($profile): ArtisanProfile {
            $profile->update([
                'verification_status' => ArtisanVerificationStatus::Verified,
                'verified_at' => now(),
                'rejection_reason' => null,
            ]);

            $this->notifications->notify(
                $profile->user,
                NotificationService::PROFILE_VERIFIED,
                'Profil vérifié',
                'Votre profil artisan a été validé. Vous pouvez apparaître dans la recherche selon les règles de visibilité.',
                ['artisan_profile_id' => $profile->id],
            );

            return $this->freshDetail($profile);
        });

        Mail::to($verified->user->email)->send(new ArtisanAccountVerifiedMail($verified));

        return $verified;
    }

    public function reject(ArtisanProfile $profile, ?string $reason): ArtisanProfile
    {
        $this->assertCurrent($profile, ArtisanVerificationStatus::Pending);

        return DB::transaction(function () use ($profile, $reason): ArtisanProfile {
            $profile->update([
                'verification_status' => ArtisanVerificationStatus::Rejected,
                'rejection_reason' => $reason,
                'verified_at' => null,
            ]);

            $this->notifications->notify(
                $profile->user,
                NotificationService::PROFILE_REJECTED,
                'Profil refusé',
                $reason ?: 'Votre dossier artisan a été refusé. Mettez-le à jour pour une nouvelle relecture.',
                ['artisan_profile_id' => $profile->id],
            );

            return $this->freshDetail($profile);
        });
    }

    public function suspend(ArtisanProfile $profile): ArtisanProfile
    {
        $this->assertCurrent($profile, ArtisanVerificationStatus::Verified);

        return DB::transaction(function () use ($profile): ArtisanProfile {
            $profile->update([
                'verification_status' => ArtisanVerificationStatus::Suspended,
            ]);

            $this->notifications->notify(
                $profile->user,
                NotificationService::PROFILE_SUSPENDED,
                'Profil suspendu',
                'Votre profil artisan n’est plus visible publiquement.',
                ['artisan_profile_id' => $profile->id],
            );

            return $this->freshDetail($profile);
        });
    }

    public function reopen(ArtisanProfile $profile): ArtisanProfile
    {
        $this->assertCurrent($profile, ArtisanVerificationStatus::Rejected);

        $profile->update([
            'verification_status' => ArtisanVerificationStatus::Pending,
        ]);

        $this->notifications->notifyAdmins(
            NotificationService::ARTISAN_PENDING,
            'Dossier artisan à relire',
            $profile->display_name.' a été remis en attente de validation.',
            ['artisan_profile_id' => $profile->id],
        );

        return $this->freshDetail($profile);
    }

    public function restore(ArtisanProfile $profile): ArtisanProfile
    {
        $this->assertCurrent($profile, ArtisanVerificationStatus::Suspended);

        return DB::transaction(function () use ($profile): ArtisanProfile {
            $profile->update([
                'verification_status' => ArtisanVerificationStatus::Verified,
                'rejection_reason' => null,
            ]);

            $this->notifications->notify(
                $profile->user,
                NotificationService::PROFILE_VERIFIED,
                'Profil réactivé',
                'Votre profil artisan a été réactivé.',
                ['artisan_profile_id' => $profile->id],
            );

            return $this->freshDetail($profile);
        });
    }

    private function assertCurrent(ArtisanProfile $profile, ArtisanVerificationStatus ...$allowed): void
    {
        if (! in_array($profile->verification_status, $allowed, true)) {
            throw ValidationException::withMessages([
                'verification_status' => ['Cette action n’est pas possible dans l’état actuel du dossier.'],
            ]);
        }
    }

    private function freshDetail(ArtisanProfile $profile): ArtisanProfile
    {
        return $profile->fresh()->load([
            'user',
            'category',
            'artisanServices.service',
            'locations',
            'achievements.service',
        ]);
    }
}
