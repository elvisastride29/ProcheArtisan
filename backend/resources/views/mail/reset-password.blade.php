# Réinitialisation du mot de passe

Bonjour,

Vous recevez cet e-mail car une demande de réinitialisation de mot de passe a été faite pour votre compte ProcheArtisan.

<x-mail::button :url="$resetUrl">
Créer un nouveau mot de passe
</x-mail::button>

Ce lien expire automatiquement au bout de **60 minutes**.

Si vous n’êtes pas à l’origine de cette demande, vous pouvez ignorer cet e-mail.

Merci,<br>
{{ config('app.name') }}
