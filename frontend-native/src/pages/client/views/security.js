// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
  <div class="flex flex-col w-full max-w-5xl mx-auto gap-lg mt-lg">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-md pb-sm border-b border-surface-container-high">
      <div>
        <div class="flex items-center gap-xs font-caption text-caption uppercase tracking-wider text-secondary mb-xs">
          <span class="font-semibold text-on-surface-variant">Compte</span>
          <span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
          <span class="font-semibold text-primary">Sécurité</span>
        </div>
        <h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Sécurité du compte</h1>
        <p class="font-body-md text-secondary mt-xs max-w-2xl">Protégez votre accès ProcheArtisan. Le changement de mot de passe exige votre mot de passe actuel.</p>
      </div>
      <a class="h-10 px-md inline-flex items-center gap-xs rounded-lg bg-surface-container text-on-surface font-label-md" href="/client/profile">
        <span class="material-symbols-outlined text-lg">account_circle</span>
        Mon profil
      </a>
    </div>

    ${(vm.saved) ? html`
      <div class="p-md rounded-xl bg-primary/10 border border-primary/20 text-on-surface flex items-start justify-between gap-sm">
        <div class="flex items-start gap-sm">
          <span class="material-symbols-outlined text-primary">check_circle</span>
          <p class="font-body-sm">${vm.saved}</p>
        </div>
        <button class="font-label-sm text-primary" type="button" data-click="${vm.act(($event) => { vm.saved = ''; })}">Fermer</button>
      </div>
    ` : ''}

    ${(vm.error) ? html`
      <div class="p-md rounded-xl bg-error-container text-on-error-container font-body-sm">${vm.error}</div>
    ` : ''}

    <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high overflow-hidden">
      <div class="p-md sm:p-lg border-b border-surface-container">
        <div class="flex items-center gap-sm">
          <span class="w-10 h-10 rounded-lg bg-primary/10 text-primary inline-flex items-center justify-center">
            <span class="material-symbols-outlined">lock_reset</span>
          </span>
          <div>
            <h2 class="font-title text-on-surface">Modifier le mot de passe</h2>
            <p class="font-caption text-secondary">Au moins 8 caractères. Évitez les mots de passe déjà utilisés ailleurs.</p>
          </div>
        </div>
      </div>

      ${(vm.isGoogle()) ? html`
        <div class="p-md sm:p-lg">
          <p class="font-body-sm text-on-surface">
            Ce compte est connecté via Google (${vm.email()}). La connexion se fait sans mot de passe ProcheArtisan.
          </p>
          <p class="font-caption text-secondary mt-xs">Pour changer l’accès, utilisez les paramètres de votre compte Google.</p>
        </div>
      ` : html`
        <form class="p-md sm:p-lg space-y-md" data-submit="${vm.act(($event) => { vm.save(); })}">
          <div class="max-w-xl space-y-xxs">
            <label class="block font-label-md text-on-surface" for="current_password">Mot de passe actuel <span class="text-error">*</span></label>
            <div class="relative">
              <input class="w-full h-11 px-md pr-12 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" id="current_password" name="current_password" required autocomplete="current-password" type="${vm.showCurrent ? 'text' : 'password'}" data-value="${vm.current_password ?? ''}" data-input="${vm.act(($event) => { vm.current_password = vm.typed(vm.current_password, $event.target.value); })}"/>
              <button class="absolute right-2 top-1/2 -translate-y-1/2 p-xs text-secondary" type="button" aria-label="${vm.showCurrent ? 'Masquer le mot de passe actuel' : 'Afficher le mot de passe actuel'}" data-click="${vm.act(($event) => { vm.showCurrent = !vm.showCurrent; })}">
                <span class="material-symbols-outlined text-[20px]">${vm.showCurrent ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-md max-w-3xl">
            <div class="space-y-xxs">
              <label class="block font-label-md text-on-surface" for="new_password">Nouveau mot de passe <span class="text-error">*</span></label>
              <div class="relative">
                <input class="w-full h-11 px-md pr-12 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" id="new_password" name="password" required minlength="8" autocomplete="new-password" type="${vm.showNew ? 'text' : 'password'}" data-value="${vm.password ?? ''}" data-input="${vm.act(($event) => { vm.password = vm.typed(vm.password, $event.target.value); })}"/>
                <button class="absolute right-2 top-1/2 -translate-y-1/2 p-xs text-secondary" type="button" aria-label="${vm.showNew ? 'Masquer le nouveau mot de passe' : 'Afficher le nouveau mot de passe'}" data-click="${vm.act(($event) => { vm.showNew = !vm.showNew; })}">
                  <span class="material-symbols-outlined text-[20px]">${vm.showNew ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
              <div class="pt-xs">
                <div class="flex items-center justify-between font-caption text-secondary mb-xxs">
                  <span>Robustesse</span>
                  <span class="font-semibold text-on-surface">${vm.strengthLabel()}</span>
                </div>
                <div class="grid grid-cols-4 gap-xxs h-1.5">
                  ${vm.each([1, 2, 3, 4]).map((i, $index) => html`
                    <div class="rounded-full${(vm.strength() >= i) ? ' bg-primary' : ''}${(vm.strength() < i) ? ' bg-surface-container' : ''}"></div>
                  `)}
                </div>
              </div>
            </div>
            <div class="space-y-xxs">
              <label class="block font-label-md text-on-surface" for="password_confirmation">Confirmation <span class="text-error">*</span></label>
              <div class="relative">
                <input class="w-full h-11 px-md pr-12 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary" id="password_confirmation" name="password_confirmation" required minlength="8" autocomplete="new-password" type="${vm.showConfirm ? 'text' : 'password'}" data-value="${vm.password_confirmation ?? ''}" data-input="${vm.act(($event) => { vm.password_confirmation = vm.typed(vm.password_confirmation, $event.target.value); })}"/>
                <button class="absolute right-2 top-1/2 -translate-y-1/2 p-xs text-secondary" type="button" aria-label="${vm.showConfirm ? 'Masquer la confirmation' : 'Afficher la confirmation'}" data-click="${vm.act(($event) => { vm.showConfirm = !vm.showConfirm; })}">
                  <span class="material-symbols-outlined text-[20px]">${vm.showConfirm ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
              ${(vm.mismatch()) ? html`
                <p class="font-caption text-error">Les deux mots de passe ne correspondent pas.</p>
              ` : ''}
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-sm pt-xs">
            <button class="h-11 px-lg rounded-lg bg-primary text-on-primary font-label-md font-semibold disabled:opacity-50" type="submit" ${(!vm.canSubmit()) ? html`disabled` : ''}>
              ${vm.busy ? 'Enregistrement…' : 'Modifier le mot de passe'}
            </button>
            <button class="h-11 px-md rounded-lg text-on-surface-variant font-label-md" type="button" ${(vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.reset(); })}">Annuler</button>
          </div>
        </form>
      `}
    </section>

    <section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-md sm:p-lg">
      <div class="flex items-center gap-sm mb-sm">
        <span class="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
        <h2 class="font-title text-on-surface">Session actuelle</h2>
      </div>
      <p class="font-body-sm text-secondary mb-md">Vous êtes connecté sur cet appareil. La révocation des autres sessions n’est pas encore proposée par l’API.</p>
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
        <p class="font-body-sm text-on-surface">${vm.email() || 'Compte client'} · session active</p>
        <button class="h-10 px-md rounded-lg border border-outline-variant text-on-surface font-label-md" type="button" data-click="${vm.act(($event) => { vm.auth.logout(); })}">Se déconnecter</button>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 gap-md">
      <div class="bg-surface-container-lowest rounded-xl border border-surface-container-high p-md">
        <h3 class="font-label-md font-bold text-on-surface mb-xs">Mot de passe unique</h3>
        <p class="font-caption text-secondary">N’utilisez pas le mot de passe de votre messagerie ou de vos réseaux sociaux.</p>
      </div>
      <div class="bg-surface-container-lowest rounded-xl border border-surface-container-high p-md">
        <h3 class="font-label-md font-bold text-on-surface mb-xs">Aucun partage</h3>
        <p class="font-caption text-secondary">L’équipe ProcheArtisan ne vous demandera jamais votre mot de passe par téléphone ou WhatsApp.</p>
      </div>
    </section>
  </div>
</main>
`;
