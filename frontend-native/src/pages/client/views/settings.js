// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
  <div class="flex flex-col w-full max-w-4xl mx-auto gap-lg mt-lg">
    <div class="pb-sm border-b border-surface-container-high">
      <div class="flex items-center gap-xs font-caption text-caption uppercase tracking-wider text-secondary mb-xs">
        <span class="font-semibold text-on-surface-variant">Compte</span>
        <span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
        <span class="font-semibold text-primary">${vm.isProfile ? 'Profil' : 'Paramètres'}</span>
      </div>
      <h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">${vm.isProfile ? 'Mon profil' : 'Paramètres'}</h1>
      <p class="font-body-md text-secondary mt-xs">
        ${vm.isProfile ? 'Mettez à jour vos coordonnées utilisées pour les demandes.' : 'Gérez vos informations et vos préférences d’usage.'}
      </p>
    </div>

    ${(vm.saved) ? html`
      <div class="p-md rounded-xl bg-primary/10 border border-primary/20 flex items-start justify-between gap-sm">
        <div class="flex items-start gap-sm">
          <span class="material-symbols-outlined text-primary">check_circle</span>
          <p class="font-body-sm text-on-surface">${vm.saved}</p>
        </div>
        <button class="font-label-sm text-primary" type="button" data-click="${vm.act(($event) => { vm.saved = ''; })}">Fermer</button>
      </div>
    ` : ''}
    ${(vm.error) ? html`
      <p class="p-md rounded-xl bg-error-container text-on-error-container font-body-sm">${vm.error}</p>
    ` : ''}

    <form class="space-y-lg" data-submit="${vm.act(($event) => { vm.save(); })}">
      <section class="bg-surface-container-lowest rounded-xl border border-surface-container-high shadow-sm overflow-hidden">
        <div class="p-md sm:p-lg border-b border-surface-container">
          <h2 class="font-title text-on-surface">Identité</h2>
          <p class="font-caption text-secondary mt-xxs">Ces informations apparaissent sur vos demandes transmises aux artisans.</p>
        </div>
        <div class="p-md sm:p-lg grid grid-cols-1 sm:grid-cols-2 gap-md">
          <label class="font-label-md text-on-surface">Prénom
            <input class="mt-xs w-full h-11 px-md rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-primary" name="first_name" required data-value="${vm.firstName ?? ''}" data-input="${vm.act(($event) => { vm.firstName = vm.typed(vm.firstName, $event.target.value); })}"/>
          </label>
          <label class="font-label-md text-on-surface">Nom
            <input class="mt-xs w-full h-11 px-md rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-primary" name="last_name" required data-value="${vm.lastName ?? ''}" data-input="${vm.act(($event) => { vm.lastName = vm.typed(vm.lastName, $event.target.value); })}"/>
          </label>
          <label class="font-label-md text-on-surface">Téléphone
            <input class="mt-xs w-full h-11 px-md rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-primary" name="phone" placeholder="Ex. 97 00 00 00" data-value="${vm.phone ?? ''}" data-input="${vm.act(($event) => { vm.phone = vm.typed(vm.phone, $event.target.value); })}"/>
          </label>
          <label class="font-label-md text-on-surface">E-mail
            <input class="mt-xs w-full h-11 px-md rounded-lg bg-surface-container text-on-surface-variant font-body-sm" value="${vm.email()}" readonly/>
            <span class="block font-caption text-secondary mt-xxs">L’e-mail de connexion ne se modifie pas ici.</span>
          </label>
        </div>
      </section>

      ${(!vm.isProfile) ? html`
        <section class="bg-surface-container-lowest rounded-xl border border-surface-container-high shadow-sm overflow-hidden">
          <div class="p-md sm:p-lg border-b border-surface-container">
            <h2 class="font-title text-on-surface">Notifications</h2>
            <p class="font-caption text-secondary mt-xxs">Préférences enregistrées sur cet appareil. Les alertes métier restent gérées par le serveur.</p>
          </div>
          <div class="p-md sm:p-lg divide-y divide-surface-container">
            <label class="py-sm first:pt-0 last:pb-0 flex items-center justify-between gap-md">
              <span>
                <span class="block font-label-md text-on-surface">Suivi de mes demandes</span>
                <span class="block font-caption text-secondary">Acceptation, refus, annulation ou clôture.</span>
              </span>
              <input type="checkbox" name="notifications_requests" ${vm.prefs.notifications_requests ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.notifications_requests = $event.target.checked; })}"/>
            </label>
            <label class="py-sm flex items-center justify-between gap-md">
              <span>
                <span class="block font-label-md text-on-surface">Rappels d’avis</span>
                <span class="block font-caption text-secondary">Quand une prestation terminée peut être évaluée.</span>
              </span>
              <input type="checkbox" name="notifications_reviews" ${vm.prefs.notifications_reviews ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.notifications_reviews = $event.target.checked; })}"/>
            </label>
            <label class="py-sm flex items-center justify-between gap-md">
              <span>
                <span class="block font-label-md text-on-surface">Informations de compte</span>
                <span class="block font-caption text-secondary">Sécurité et messages importants.</span>
              </span>
              <input type="checkbox" name="notifications_account" ${vm.prefs.notifications_account ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.notifications_account = $event.target.checked; })}"/>
            </label>
            <label class="py-sm flex items-center justify-between gap-md">
              <span>
                <span class="block font-label-md text-on-surface">Communications e-mail</span>
                <span class="block font-caption text-secondary">Recevoir aussi certaines informations par e-mail.</span>
              </span>
              <input type="checkbox" name="email_communications" ${vm.prefs.email_communications ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.email_communications = $event.target.checked; })}"/>
            </label>
          </div>
        </section>

        <section class="bg-surface-container-lowest rounded-xl border border-surface-container-high shadow-sm overflow-hidden">
          <div class="p-md sm:p-lg border-b border-surface-container">
            <h2 class="font-title text-on-surface">Apparence et langue</h2>
          </div>
          <div class="p-md sm:p-lg grid grid-cols-1 sm:grid-cols-2 gap-md">
            <fieldset class="space-y-sm">
              <legend class="font-label-md text-on-surface mb-xs">Thème</legend>
              <label class="flex items-center gap-sm font-body-sm">
                <input type="radio" name="theme" value="system" ${vm.prefs.theme === 'system' ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.theme = 'system'; })}"/>
                Système
              </label>
              <label class="flex items-center gap-sm font-body-sm">
                <input type="radio" name="theme" value="light" ${vm.prefs.theme === 'light' ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.theme = 'light'; })}"/>
                Clair
              </label>
              <p class="font-caption text-secondary">Le mode sombre n’est pas encore proposé.</p>
            </fieldset>
            <label class="font-label-md text-on-surface">Langue
              <select class="mt-xs w-full h-11 px-md rounded-lg bg-surface-container-low font-body-sm" name="language" disabled>
                <option value="fr" selected>Français (Bénin)</option>
              </select>
              <span class="block font-caption text-secondary mt-xxs">D’autres langues pourront être ajoutées plus tard.</span>
            </label>
          </div>
        </section>

        <section class="bg-surface-container-lowest rounded-xl border border-surface-container-high shadow-sm overflow-hidden">
          <div class="p-md sm:p-lg border-b border-surface-container">
            <h2 class="font-title text-on-surface">Localisation</h2>
            <p class="font-caption text-secondary mt-xxs">Sert uniquement à préremplir la ville dans vos recherches, sur cet appareil.</p>
          </div>
          <div class="p-md sm:p-lg space-y-md">
            <label class="flex items-center justify-between gap-md">
              <span>
                <span class="block font-label-md text-on-surface">Mémoriser ma ville de recherche</span>
                <span class="block font-caption text-secondary">Vous pouvez toujours changer de zone à chaque recherche.</span>
              </span>
              <input type="checkbox" name="location_enabled" ${vm.prefs.location_enabled ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.location_enabled = $event.target.checked; })}"/>
            </label>
            ${(vm.prefs.location_enabled) ? html`
              <label class="font-label-md text-on-surface block">Ville préférée
                <input class="mt-xs w-full h-11 px-md rounded-lg bg-surface-container-low font-body-sm focus:outline-none focus:ring-2 focus:ring-primary" name="preferred_city" placeholder="Ex. Cotonou" data-value="${vm.prefs.preferred_city ?? ''}" data-input="${vm.act(($event) => { vm.prefs.preferred_city = vm.typed(vm.prefs.preferred_city, $event.target.value); })}"/>
              </label>
            ` : ''}
          </div>
        </section>
      ` : ''}

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm pt-sm border-t border-surface-container-high">
        <a class="font-label-md text-primary" href="/client/security">Gérer le mot de passe</a>
        <button class="h-11 px-lg rounded-lg bg-primary text-on-primary font-label-md font-semibold disabled:opacity-60" type="submit" ${(vm.busy) ? html`disabled` : ''}>
          ${vm.busy ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </form>
  </div>
</main>
`;
