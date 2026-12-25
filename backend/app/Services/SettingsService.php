<?php

namespace App\Services;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Support\Collection;
use Illuminate\Validation\ValidationException;

class SettingsService
{
    public const PUBLIC_KEYS = [
        'platform.maintenance_mode',
        'platform.contact_email',
    ];

    public function boolean(string $key, bool $default = false): bool
    {
        $setting = Setting::query()->where('key', $key)->first();

        if (! $setting) {
            return $default;
        }

        return filter_var($setting->value, FILTER_VALIDATE_BOOLEAN);
    }

    public function integer(string $key, int $default = 0): int
    {
        $setting = Setting::query()->where('key', $key)->first();

        if (! $setting) {
            return $default;
        }

        return (int) $setting->value;
    }

    public function string(string $key, string $default = ''): string
    {
        $setting = Setting::query()->where('key', $key)->first();

        return $setting?->value ?? $default;
    }

    public function requireSubscriptionForVisibility(): bool
    {
        return $this->boolean('artisans.require_subscription_for_visibility', false);
    }

    public function autoPublishReviews(): bool
    {
        return $this->boolean('reviews.auto_publish', true);
    }

    public function maintenanceMode(): bool
    {
        return $this->boolean('platform.maintenance_mode', false);
    }

    public function expiryWarningDays(): int
    {
        return max(1, $this->integer('subscriptions.expiry_warning_days', 7));
    }

    public function premiumPriorityHours(): int
    {
        $default = max(0, min(168, (int) config('procheartisan.requests.premium_priority_hours', 24)));

        return max(0, min(168, $this->integer('requests.premium_priority_hours', $default)));
    }

    public function all(): Collection
    {
        return Setting::query()
            ->with('updatedBy')
            ->orderBy('group')
            ->orderBy('key')
            ->get();
    }

    public function publicValues(): array
    {
        return Setting::query()
            ->whereIn('key', self::PUBLIC_KEYS)
            ->get()
            ->mapWithKeys(fn (Setting $setting) => [$setting->key => $this->cast($setting)])
            ->all();
    }

    public function updateMany(array $values, User $admin): Collection
    {
        $settings = Setting::query()->whereIn('key', array_keys($values))->get()->keyBy('key');

        $unknown = array_diff(array_keys($values), $settings->keys()->all());

        if ($unknown !== []) {
            throw ValidationException::withMessages([
                'settings' => ['Clé inconnue : '.implode(', ', $unknown)],
            ]);
        }

        foreach ($values as $key => $raw) {
            $setting = $settings[$key];
            $setting->update([
                'value' => $this->normalize($setting, $raw),
                'updated_by' => $admin->id,
            ]);
        }

        return $this->all();
    }

    public function cast(Setting $setting): mixed
    {
        return match ($setting->type) {
            'boolean' => filter_var($setting->value, FILTER_VALIDATE_BOOLEAN),
            'integer' => (int) $setting->value,
            'json' => json_decode($setting->value, true),
            default => $setting->value,
        };
    }

    private function normalize(Setting $setting, mixed $raw): string
    {
        return match ($setting->type) {
            'boolean' => $this->normalizeBoolean($raw) ? 'true' : 'false',
            'integer' => (string) $this->normalizeInteger($setting->key, $raw),
            'json' => is_string($raw) ? $raw : json_encode($raw, JSON_UNESCAPED_UNICODE),
            default => $this->normalizeString($setting->key, $raw),
        };
    }

    private function normalizeBoolean(mixed $raw): bool
    {
        if (is_bool($raw)) {
            return $raw;
        }

        if (is_int($raw) || is_float($raw)) {
            return (bool) $raw;
        }

        return filter_var((string) $raw, FILTER_VALIDATE_BOOLEAN);
    }

    private function normalizeInteger(string $key, mixed $raw): int
    {
        if (! is_numeric($raw) || (int) $raw != $raw) {
            throw ValidationException::withMessages([
                $key => ['Cette valeur doit être un entier.'],
            ]);
        }

        $value = (int) $raw;

        if ($key === 'subscriptions.expiry_warning_days' && ($value < 1 || $value > 365)) {
            throw ValidationException::withMessages([
                $key => ['Le délai d’alerte doit être compris entre 1 et 365 jours.'],
            ]);
        }

        if ($key === 'requests.premium_priority_hours' && ($value < 0 || $value > 168)) {
            throw ValidationException::withMessages([
                $key => ['Le délai Premium doit être compris entre 0 et 168 heures.'],
            ]);
        }

        return $value;
    }

    private function normalizeString(string $key, mixed $raw): string
    {
        $value = trim((string) $raw);

        if ($key === 'platform.contact_email' && ! filter_var($value, FILTER_VALIDATE_EMAIL)) {
            throw ValidationException::withMessages([
                $key => ['Adresse e-mail invalide.'],
            ]);
        }

        return $value;
    }
}
