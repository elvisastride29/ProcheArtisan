# Compte artisan validé

Bonjour {{ $profile->user?->first_name ?? $profile->display_name }},

Bonne nouvelle : l’administrateur ProcheArtisan a **validé votre compte**.

Votre profil **{{ $profile->display_name }}** peut désormais apparaître dans les recherches des clients, selon les règles de visibilité de la plateforme.

<x-mail::button :url="rtrim((string) config('app.frontend_url'), '/').'/artisan/dashboard'">
Accéder à mon espace artisan
</x-mail::button>

Merci de votre confiance,<br>
{{ config('app.name') }}
