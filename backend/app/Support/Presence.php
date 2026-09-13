<?php

namespace App\Support;

use Carbon\CarbonInterface;

class Presence
{
    public static function isOnline(?CarbonInterface $lastSeen): bool
    {
        return $lastSeen !== null && $lastSeen->gte(now()->subMinutes(2));
    }

    public static function label(?CarbonInterface $lastSeen): string
    {
        if ($lastSeen === null) {
            return 'Hors ligne';
        }

        $minutes = (int) $lastSeen->diffInMinutes(now());

        if ($minutes < 2) {
            return 'En ligne';
        }

        if ($minutes < 15) {
            return 'En ligne il y a '.$minutes.' minute'.($minutes > 1 ? 's' : '');
        }

        if ($minutes < 60) {
            return 'Il y a '.$minutes.' minutes';
        }

        $hours = (int) $lastSeen->diffInHours(now());
        if ($hours < 24) {
            return 'Il y a '.$hours.' heure'.($hours > 1 ? 's' : '');
        }

        $days = (int) $lastSeen->diffInDays(now());

        return 'Il y a '.$days.' jour'.($days > 1 ? 's' : '');
    }

    /**
     * @return array{is_online: bool, presence_label: string, last_seen_at: string|null}
     */
    public static function payload(?CarbonInterface $lastSeen): array
    {
        return [
            'is_online' => self::isOnline($lastSeen),
            'presence_label' => self::label($lastSeen),
            'last_seen_at' => $lastSeen?->toIso8601String(),
        ];
    }
}
