// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="min-h-screen bg-surface p-xl">
<div class="flex flex-col w-full space-y-xl">

<div class="bg-surface-container-low rounded-xl p-lg flex flex-col md:flex-row md:items-center justify-between gap-md shadow-sm">
<div class="flex items-start gap-md">
<div class="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center shrink-0 text-tertiary">
<span class="material-symbols-outlined text-[24px]">shield_person</span>
</div>
<div class="space-y-xxs">
<h2 class="font-title text-title text-on-surface">Sécurité &amp; Accès Administrateur</h2>
<p class="font-body-md text-body-md text-secondary max-w-3xl">
          Cette page gère vos identifiants d'accès, mots de passe et sessions actives. Pour modifier vos coordonnées, votre photo de profil ou votre numéro béninois, consultez vos informations personnelles.
        </p>
</div>
</div>
<a class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container hover:text-primary transition-all shrink-0 self-start md:self-center shadow-sm" href="/admin/profile">
<span class="material-symbols-outlined text-[18px]">account_circle</span>
<span>Mon profil</span>
</a>
</div>

<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-md">
<div class="space-y-xxs">
<div class="flex items-center gap-sm flex-wrap">
<h1 class="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">Sécurité du compte</h1>
<span class="inline-flex items-center gap-xxs px-sm py-xxs rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
<span class="w-2 h-2 rounded-full bg-primary">
</span>
          Protection active
        </span>
</div>
<p class="font-body-md text-body-md text-secondary">
        Protégez votre compte administrateur et supervisez les sessions actives sur ProcheArtisan Bénin.
      </p>
</div>

<div class="inline-flex items-center gap-sm px-md py-xs rounded-xl bg-surface-container-lowest shadow-sm self-start lg:self-auto">
<div class="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">verified_user</span>
</div>
<div class="flex flex-col">
<span class="font-caption text-caption uppercase tracking-wider text-secondary font-semibold">Protocole d'intégrité</span>
<span class="font-label-md text-label-md text-on-surface font-medium">Authentification sécurisée</span>
</div>
</div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">

<div class="lg:col-span-7 flex flex-col space-y-xl">
<section class="bg-surface-container-lowest rounded-xl p-xl shadow-sm space-y-lg">
<div class="flex items-start justify-between gap-md">
<div class="space-y-xxs">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-primary text-[22px]">lock_reset</span>
<h2 class="font-title text-title text-on-surface">Modifier le mot de passe</h2>
</div>
<p class="font-body-sm text-body-sm text-secondary">
              Utilisez un mot de passe robuste d'au moins 8 caractères, combinant lettres, chiffres et symboles.
            </p>
</div>
<span class="px-xs py-xxs rounded bg-surface-container-low text-secondary font-caption text-caption uppercase font-semibold">
            Bcrypt SHA-256
          </span>
</div>
<form class="space-y-md" id="password-form" data-submit="${vm.act(($event) => { vm.save(); })}">

<div class="space-y-xxs">
<label class="block font-label-md text-label-md text-on-surface" for="current_password">
              Mot de passe actuel <span class="text-error">*</span>
</label>
<div class="relative">
<input class="w-full h-11 bg-surface-container-lowest text-on-surface px-md pr-10 rounded-lg text-body-md font-body-md focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="current_password" name="current_password" placeholder="Entrez votre mot de passe actuel" required="" type="${vm.showCurrent ? 'text' : 'password'}" data-value="${vm.current_password ?? ''}" data-input="${vm.act(($event) => { vm.current_password = vm.typed(vm.current_password, $event.target.value); })}"/>
<button class="absolute right-xs top-1/2 -translate-y-1/2 p-xxs text-secondary hover:text-on-surface transition-colors" aria-label="Afficher le mot de passe actuel" type="button" data-click="${vm.act(($event) => { vm.showCurrent = !vm.showCurrent; })}">
<span class="material-symbols-outlined text-[20px]">${vm.showCurrent ? 'visibility_off' : 'visibility'}</span>
</button>
</div>
</div>

<div class="space-y-xxs">
<label class="block font-label-md text-label-md text-on-surface" for="new_password">
              Nouveau mot de passe <span class="text-error">*</span>
</label>
<div class="relative">
<input class="w-full h-11 bg-surface-container-lowest text-on-surface px-md pr-10 rounded-lg text-body-md font-body-md focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="new_password" name="new_password" placeholder="Saisissez un mot de passe fort" required="" type="${vm.showNew ? 'text' : 'password'}" data-value="${vm.password ?? ''}" data-input="${vm.act(($event) => { vm.password = vm.typed(vm.password, $event.target.value); })}"/>
<button class="absolute right-xs top-1/2 -translate-y-1/2 p-xxs text-secondary hover:text-on-surface transition-colors" aria-label="Afficher le nouveau mot de passe" type="button" data-click="${vm.act(($event) => { vm.showNew = !vm.showNew; })}">
<span class="material-symbols-outlined text-[20px]">${vm.showNew ? 'visibility_off' : 'visibility'}</span>
</button>
</div>
</div>

<div class="space-y-xxs">
<label class="block font-label-md text-label-md text-on-surface" for="confirm_password">
              Confirmer le nouveau mot de passe <span class="text-error">*</span>
</label>
<div class="relative">
<input class="w-full h-11 bg-surface-container-lowest text-on-surface px-md pr-10 rounded-lg text-body-md font-body-md focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" id="confirm_password" name="password_confirmation" placeholder="Répétez le nouveau mot de passe" required="" type="${vm.showConfirm ? 'text' : 'password'}" data-value="${vm.password_confirmation ?? ''}" data-input="${vm.act(($event) => { vm.password_confirmation = vm.typed(vm.password_confirmation, $event.target.value); })}"/>
<button class="absolute right-xs top-1/2 -translate-y-1/2 p-xxs text-secondary hover:text-on-surface transition-colors" aria-label="Afficher la confirmation du mot de passe" type="button" data-click="${vm.act(($event) => { vm.showConfirm = !vm.showConfirm; })}">
<span class="material-symbols-outlined text-[20px]">${vm.showConfirm ? 'visibility_off' : 'visibility'}</span>
</button>
</div>
</div>

<div class="bg-surface-container-low rounded-lg p-md space-y-sm">
<div class="flex items-center justify-between">
<div class="flex items-center gap-xs">
<span class="font-label-sm text-label-sm text-secondary font-medium">Robustesse évaluée :</span>
<span class="font-label-md text-label-md text-primary font-bold">Très robuste</span>
</div>
<span class="font-caption text-caption text-secondary">4 / 4 critères respectés</span>
</div>

<div class="grid grid-cols-4 gap-xs h-1.5 w-full">
<div class="bg-primary rounded-full h-full">
</div>
<div class="bg-primary rounded-full h-full">
</div>
<div class="bg-primary rounded-full h-full">
</div>
<div class="bg-primary rounded-full h-full">
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-xs pt-xxs">
<div class="flex items-center gap-xs text-primary font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px]">check_circle</span>
<span>Au moins 8 caractères</span>
</div>
<div class="flex items-center gap-xs text-primary font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px]">check_circle</span>
<span>Majuscule et minuscule</span>
</div>
<div class="flex items-center gap-xs text-primary font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px]">check_circle</span>
<span>Au moins un chiffre</span>
</div>
<div class="flex items-center gap-xs text-primary font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px]">check_circle</span>
<span>Caractère spécial (&#64;, #, $, !)</span>
</div>
</div>
</div>

<div class="flex items-center justify-between pt-xs">
<button class="px-md py-xs rounded-lg text-secondary hover:text-on-surface hover:bg-surface-container transition-all font-label-md text-label-md" type="reset">
              Annuler
            </button>
<button class="inline-flex items-center gap-xs px-lg py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99]" type="submit">
<span class="material-symbols-outlined text-[18px]">key</span>
<span>Mettre à jour le mot de passe</span>
</button>
</div>
</form>
<div class="p-sm bg-primary-fixed text-on-primary-fixed-variant rounded-lg font-label-sm text-label-sm items-center gap-xs transition-opacity duration-300${(!vm.saved) ? ' hidden' : ''}${(vm.saved) ? ' flex' : ''}" id="save-toast">
<span class="material-symbols-outlined text-[18px]">check_circle</span>
<span>${vm.saved || 'Mot de passe mis à jour avec succès.'}</span>
</div>
${(vm.error) ? html`
<p class="text-error font-label-sm">${vm.error}</p>
` : ''}
</section>

<section class="bg-surface-container-lowest rounded-xl p-xl shadow-sm space-y-md">
<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-md">
<div class="flex items-start gap-md">
<div class="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[24px]">phonelink_lock</span>
</div>
<div class="space-y-xxs">
<div class="flex items-center gap-xs flex-wrap">
<h2 class="font-title text-title text-on-surface">Double Authentification (2FA)</h2>
<span class="px-xs py-xxs rounded-full bg-surface-container-highest text-secondary font-label-sm text-label-sm">
                  Non configurée
                </span>
</div>
<p class="font-body-sm text-body-sm text-secondary max-w-xl">
                Ajoutez une couche de protection supplémentaire via une application d'authentification TOTP (Google Authenticator, Twilio Authy ou Microsoft Authenticator). Recommandée expressément pour tous les comptes Super-Administrateurs ProcheArtisan.
              </p>
</div>
</div>
</div>
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-md p-md rounded-lg bg-surface-container-low">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-primary text-[20px]">verified</span>
<div class="space-y-xxs">
<div class="font-label-md text-label-md text-on-surface font-semibold">Standard TOTP RFC 6238</div>
<div class="font-caption text-caption text-secondary">Compatible avec tous les générateurs de clés biométriques</div>
</div>
</div>
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-lowest hover:bg-surface-container text-primary font-label-md text-label-md shadow-sm transition-all shrink-0" type="button">
<span class="material-symbols-outlined text-[18px]">add_moderator</span>
<span>Activer la double authentification</span>
</button>
</div>
</section>
</div>

<div class="hidden lg:col-span-5 flex flex-col space-y-xl">
<section class="bg-surface-container-lowest rounded-xl p-xl shadow-sm space-y-md">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
<div class="space-y-xxs">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-primary text-[22px]">devices</span>
<h2 class="font-title text-title text-on-surface">Sessions et appareils</h2>
</div>
<p class="font-body-sm text-body-sm text-secondary">
              Gérez les appareils actuellement connectés à votre compte.
            </p>
</div>
<button class="inline-flex items-center gap-xxs px-sm py-xs rounded-lg bg-surface-container text-on-surface hover:bg-error-container hover:text-on-error-container font-label-sm text-label-sm transition-all shrink-0" type="button">
<span class="material-symbols-outlined text-[16px]">logout</span>
<span>Déconnecter les autres</span>
</button>
</div>

<div class="space-y-sm" id="sessions-container">

<div class="p-md rounded-xl bg-surface-container-low flex items-start gap-md relative">
<div class="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 shadow-sm">
<span class="material-symbols-outlined text-[22px]">desktop_windows</span>
</div>
<div class="flex-1 min-w-0 space-y-xxs">
<div class="flex items-center justify-between gap-xs">
<div class="font-label-md text-label-md text-on-surface font-semibold truncate">
                  Google Chrome sur Windows 11
                </div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-fixed text-on-primary-fixed-variant font-caption text-caption shrink-0">
<span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse">
</span>
                  Session actuelle
                </span>
</div>
<div class="flex flex-col text-secondary font-caption text-caption space-y-xxs">
<div class="flex items-center gap-xxs">
<span class="material-symbols-outlined text-[14px]">location_on</span>
<span>Cotonou, Littoral (Bénin)</span>
</div>
<div class="flex items-center gap-xxs">
<span class="material-symbols-outlined text-[14px]">history</span>
<span>En cours (il y a quelques secondes)</span>
</div>
<div class="font-mono text-secondary/80 text-[11px] pt-xxs">
                  IP: 154.68.***.***
                </div>
</div>
</div>
</div>

<div class="p-md rounded-xl bg-surface-container-lowest flex items-start justify-between gap-md shadow-sm session-item">
<div class="flex items-start gap-md min-w-0">
<div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary shrink-0">
<span class="material-symbols-outlined text-[22px]">smartphone</span>
</div>
<div class="min-w-0 space-y-xxs">
<div class="font-label-md text-label-md text-on-surface font-semibold truncate">
                  Safari Mobile sur iPhone 15 Pro (iOS 17)
                </div>
<div class="flex flex-col text-secondary font-caption text-caption space-y-xxs">
<div class="flex items-center gap-xxs">
<span class="material-symbols-outlined text-[14px]">location_on</span>
<span>Cotonou, Bénin</span>
</div>
<div class="flex items-center gap-xxs">
<span class="material-symbols-outlined text-[14px]">schedule</span>
<span>Hier à 18:42</span>
</div>
<div class="font-mono text-secondary/80 text-[11px]">
                    IP: 102.164.***.***
                  </div>
</div>
</div>
</div>
<button class="p-xs text-secondary hover:text-error hover:bg-error-container rounded-lg transition-colors shrink-0" title="Révoquer cette session" type="button">
<span class="material-symbols-outlined text-[20px]">logout</span>
</button>
</div>

<div class="p-md rounded-xl bg-surface-container-lowest flex items-start justify-between gap-md shadow-sm session-item">
<div class="flex items-start gap-md min-w-0">
<div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary shrink-0">
<span class="material-symbols-outlined text-[22px]">laptop_mac</span>
</div>
<div class="min-w-0 space-y-xxs">
<div class="font-label-md text-label-md text-on-surface font-semibold truncate">
                  Mozilla Firefox sur MacOS Sonoma
                </div>
<div class="flex flex-col text-secondary font-caption text-caption space-y-xxs">
<div class="flex items-center gap-xxs">
<span class="material-symbols-outlined text-[14px]">location_on</span>
<span>Porto-Novo, Bénin</span>
</div>
<div class="flex items-center gap-xxs">
<span class="material-symbols-outlined text-[14px]">schedule</span>
<span>Il y a 3 jours</span>
</div>
<div class="font-mono text-secondary/80 text-[11px]">
                    IP: 197.234.***.***
                  </div>
</div>
</div>
</div>
<button class="p-xs text-secondary hover:text-error hover:bg-error-container rounded-lg transition-colors shrink-0" title="Révoquer cette session" type="button">
<span class="material-symbols-outlined text-[20px]">logout</span>
</button>
</div>
</div>
<div class="flex items-center gap-xs px-xs text-secondary font-caption text-caption">
<span class="material-symbols-outlined text-[16px]">info</span>
<span>Les sessions expirées sont automatiquement retirées après 72 heures.</span>
</div>
</section>

<section class="bg-surface-container-lowest rounded-xl p-lg shadow-sm space-y-sm">
<h3 class="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider text-[11px] text-secondary">
          Derniers événements de sécurité
        </h3>
<div class="space-y-xs">
<div class="flex items-center justify-between p-xs rounded bg-surface-container-low font-caption text-caption">
<span class="text-on-surface font-medium">Connexion réussie (Admin panel)</span>
<span class="text-secondary">Aujourd'hui, 08:14</span>
</div>
<div class="flex items-center justify-between p-xs rounded bg-surface-container-low font-caption text-caption">
<span class="text-on-surface font-medium">Session renouvelée</span>
<span class="text-secondary">Hier, 14:02</span>
</div>
<div class="flex items-center justify-between p-xs rounded bg-surface-container-low font-caption text-caption">
<span class="text-on-surface font-medium">Contrôle d'accès rôle Super-Admin</span>
<span class="text-secondary">18 Fév, 09:30</span>
</div>
</div>
</section>
</div>
</div>

<section class="bg-surface-container-lowest rounded-xl p-xl shadow-sm space-y-md">
<div class="flex items-start gap-md">
<div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
<span class="material-symbols-outlined text-[22px]">policy</span>
</div>
<div class="space-y-xxs flex-1">
<div class="flex items-center gap-xs flex-wrap">
<h2 class="font-title text-title text-on-surface">Zone sensible &amp; Journal d'audit</h2>
<span class="px-xs py-xxs rounded bg-surface-container text-secondary font-caption text-caption font-semibold">
            Gouvernance ProcheArtisan
          </span>
</div>
<p class="font-body-sm text-body-sm text-secondary max-w-4xl">
          Toutes les modifications de mot de passe, connexions d'équipements et révocations de sessions sont consignées dans le journal d'audit. Conformément aux règles de gouvernance ProcheArtisan, le compte Super-Administrateur principal ne peut être supprimé que par le responsable habilité.
        </p>
</div>
<a class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors shrink-0" href="/admin/statistics">
<span class="material-symbols-outlined text-[16px]">history_edu</span>
<span>Consulter l'audit complet</span>
</a>
</div>
</section>
</div>
</main>`;
