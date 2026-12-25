// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full">

<div class="fixed top-20 right-8 z-50 transform transition-all duration-300 flex items-center gap-sm bg-surface-container-lowest text-on-surface p-md rounded-xl shadow-xl border border-primary/20${(!vm.saved) ? ' hidden' : ''}" id="saveToast">
<div class="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined text-lg font-bold">check_circle</span>
</div>
<div class="flex flex-col pr-md">
<span class="font-label-md text-label-md text-on-surface font-semibold">Synchronisation réussie</span>
<span class="font-caption text-caption text-secondary">Les informations du client (#CLT-${vm.item?.id}) ont été enregistrées.</span>
</div>
<button class="text-secondary hover:text-on-surface p-xxs transition-colors">
<span class="material-symbols-outlined text-base">close</span>
</button>
</div>

<div class="flex flex-col gap-xs pb-lg mb-lg border-b border-surface-container-highest">
<div class="flex items-center gap-xs font-caption text-caption uppercase tracking-wider text-secondary">
<a class="hover:text-primary transition-colors" href="/admin/clients">Clients</a>
<span class="material-symbols-outlined text-xs">chevron_right</span>
${(vm.item) ? html`
<a class="hover:text-primary transition-colors" href="/admin/clients/${vm.item.id}">Détail client (#CLT-${vm.item.id})</a>
` : ''}
<span class="material-symbols-outlined text-xs">chevron_right</span>
<span class="text-primary font-bold">Modifier</span>
</div>
<div class="flex flex-col md:flex-row md:items-center justify-between gap-md mt-xxs">
<div class="flex items-center gap-sm">
<a class="inline-flex items-center gap-xs px-sm py-xs rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md shadow-sm border border-surface-container-highest" href="${vm.path(vm.item ? ['/admin/clients', vm.item.id] : ['/admin/clients'])}">
<span class="material-symbols-outlined text-lg">arrow_back</span>
<span>Retour au client</span>
</a>
<div class="h-6 w-px bg-surface-container-highest">
</div>
<div class="flex items-center gap-xs">
<div class="w-2.5 h-2.5 rounded-full bg-primary animate-pulse">
</div>
<span class="font-caption text-caption text-secondary font-medium">Session Super-Admin active</span>
</div>
</div>
<div class="flex items-center gap-sm">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-fixed text-on-primary-fixed font-caption text-caption font-bold uppercase tracking-wider">
<span class="material-symbols-outlined text-sm">verified_user</span>
          Client vérifié
        </span>
<span class="font-caption text-caption text-secondary font-mono">ID: #CLT-${vm.item?.id}</span>
</div>
</div>
</div>

<div class="max-w-4xl mx-auto w-full flex flex-col gap-lg">
<div class="flex flex-col gap-xxs">
<h1 class="font-headline-lg text-headline-lg text-on-surface">Modifier le client</h1>
<p class="font-body-md text-body-md text-secondary">
        Modifiez les informations autorisées de ce compte client. Chaque modification génère une empreinte horodatée dans le registre d'audit administratif de ProcheArtisan.
      </p>
</div>

<div class="flex items-start gap-sm p-md rounded-xl bg-surface-container-low border border-surface-container-highest">
<span class="material-symbols-outlined text-primary text-xl mt-xxs shrink-0">info</span>
<div class="flex flex-col gap-xxs">
<span class="font-label-md text-label-md text-on-surface font-bold">${vm.first_name} ${vm.last_name} (#CLT-${vm.item?.id})</span>
<p class="font-body-sm text-body-sm text-secondary leading-relaxed">
          Les modifications apportées ici prennent effet immédiatement et sont synchronisées en direct sur l'interface et les devis en cours du client.
        </p>
</div>
</div>

<form class="flex flex-col gap-xl" id="clientEditForm" data-submit="${vm.act(($event) => { vm.save(); })}">

<section class="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-surface-container-highest flex flex-col gap-lg">
<div class="flex items-center gap-sm pb-md border-b border-surface-container-highest">
<div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined text-xl">person</span>
</div>
<div class="flex flex-col">
<h2 class="font-title text-title text-on-surface">Informations personnelles</h2>
<p class="font-caption text-caption text-secondary">Identité civile et moyens de contact directs du client.</p>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-lg">

<div class="flex flex-col gap-xxs">
<label class="font-label-md text-label-md text-on-surface flex items-center justify-between" for="firstName">
<span>Prénom <span class="text-error">*</span>
</span>
<span class="font-caption text-caption text-secondary font-normal">Requis</span>
</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-secondary pointer-events-none text-lg">badge</span>
<input class="w-full h-11 pl-xl pr-md rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none font-body-md text-body-md transition-all shadow-sm" id="firstName" name="firstName" required="" type="text" data-value="${vm.first_name ?? ''}" data-input="${vm.act(($event) => { vm.first_name = vm.typed(vm.first_name, $event.target.value); })}">
</div>
<span class="font-caption text-caption text-secondary">Conforme à la pièce d'identité nationale</span>
</div>

<div class="flex flex-col gap-xxs">
<label class="font-label-md text-label-md text-on-surface flex items-center justify-between" for="lastName">
<span>Nom de famille <span class="text-error">*</span>
</span>
<span class="font-caption text-caption text-secondary font-normal">Requis</span>
</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-secondary pointer-events-none text-lg">badge</span>
<input class="w-full h-11 pl-xl pr-md rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none font-body-md text-body-md transition-all shadow-sm" id="lastName" name="lastName" required="" type="text" data-value="${vm.last_name ?? ''}" data-input="${vm.act(($event) => { vm.last_name = vm.typed(vm.last_name, $event.target.value); })}">
</div>
<span class="font-caption text-caption text-secondary">Nom officiel pour l'émission des factures</span>
</div>

<div class="flex flex-col gap-xxs">
<label class="font-label-md text-label-md text-on-surface flex items-center justify-between" for="email">
<span>Adresse e-mail <span class="text-error">*</span>
</span>
<span class="inline-flex items-center gap-xxs px-xs py-0.5 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant font-caption text-caption font-semibold">
<span class="material-symbols-outlined text-xs">verified</span>
                Vérifiée par OTP
              </span>
</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-secondary pointer-events-none text-lg">mail</span>
<input class="w-full h-11 pl-xl pr-xl rounded-lg bg-surface-container-low text-on-surface border border-outline-variant/60 font-body-md text-body-md shadow-sm" id="email" name="email" readonly type="email" value="${vm.item?.email || ''}">
<span class="material-symbols-outlined absolute right-sm text-primary pointer-events-none text-lg">check_circle</span>
</div>
<span class="font-caption text-caption text-secondary flex items-center gap-xxs">
<span class="material-symbols-outlined text-xs">notifications_active</span>
              Un e-mail de notification sera envoyé si l'adresse est modifiée.
            </span>
</div>

<div class="flex flex-col gap-xxs">
<label class="font-label-md text-label-md text-on-surface flex items-center justify-between" for="phone">
<span>Téléphone principal (Bénin) <span class="text-error">*</span>
</span>
<span class="font-caption text-caption text-secondary font-normal">Format local validé</span>
</label>
<div class="flex items-center shadow-sm rounded-lg border border-outline-variant/60 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 bg-surface-container-lowest transition-all">
<div class="flex items-center gap-xxs px-sm py-xs bg-surface-container-low text-on-surface font-label-md text-label-md border-r border-outline-variant/40 rounded-l-lg select-none">
<span class="font-medium text-secondary">🇧🇯 +229</span>
</div>
<input class="w-full h-11 px-sm rounded-r-lg bg-transparent text-on-surface focus:outline-none font-body-md text-body-md" id="phone" name="phone" type="tel" data-value="${vm.phone ?? ''}" data-input="${vm.act(($event) => { vm.phone = vm.typed(vm.phone, $event.target.value); })}">
</div>
<span class="font-caption text-caption text-secondary">Numéro utilisé pour les notifications SMS et WhatsApp de chantier</span>
</div>
</div>
</section>

<section class="hidden bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-surface-container-highest flex-col gap-lg">
<div class="flex items-center gap-sm pb-md border-b border-surface-container-highest">
<div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined text-xl">location_on</span>
</div>
<div class="flex flex-col">
<h2 class="font-title text-title text-on-surface">Localisation géographique</h2>
<p class="font-caption text-caption text-secondary">Périmètre de rattachement pour la mise en relation avec les artisans locaux.</p>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-lg">

<div class="flex flex-col gap-xxs">
<label class="font-label-md text-label-md text-on-surface flex items-center justify-between" for="citySelect">
<span>Ville / Commune <span class="text-error">*</span>
</span>
<span class="font-caption text-caption text-secondary font-normal">Zone d'intervention</span>
</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-secondary pointer-events-none text-lg">apartment</span>
<select class="w-full h-11 pl-xl pr-xl rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none font-body-md text-body-md transition-all shadow-sm appearance-none cursor-pointer" id="citySelect" name="city">
<option selected="" value="cotonou">Cotonou (Littoral, Bénin)</option>
<option value="abomey-calavi">Abomey-Calavi (Atlantique)</option>
<option value="porto-novo">Porto-Novo (Ouémé)</option>
<option value="ouidah">Ouidah (Atlantique)</option>
<option value="parakou">Parakou (Borgou)</option>
<option value="boicon">Bohicon (Zou)</option>
</select>
<span class="material-symbols-outlined absolute right-sm text-secondary pointer-events-none text-lg">expand_more</span>
</div>
<span class="font-caption text-caption text-secondary">Détermine l'algorithme de proximité de recherche</span>
</div>

<div class="hidden">
<label class="font-label-md text-label-md text-on-surface flex items-center justify-between" for="address">
<span>Quartier / Adresse indicative <span class="text-error">*</span>
</span>
<span class="font-caption text-caption text-secondary font-normal">Repère</span>
</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-sm text-secondary pointer-events-none text-lg">signpost</span>
<input class="w-full h-11 pl-xl pr-md rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none font-body-md text-body-md transition-all shadow-sm" id="address" name="address" required="" type="text" value="Haie Vive, Rue 340, Maison Bio">
</div>
<span class="font-caption text-caption text-secondary flex items-center gap-xxs">
<span class="material-symbols-outlined text-xs text-secondary">info</span>
              Ne pas saisir de coordonnées GPS brutes. Privilégier les repères urbains clairs.
            </span>
</div>
</div>
</section>

<section class="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-surface-container-highest flex flex-col gap-lg">
<div class="flex items-center gap-sm pb-md border-b border-surface-container-highest">
<div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary shrink-0">
<span class="material-symbols-outlined text-xl">shield_lock</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-xs">
<h2 class="font-title text-title text-on-surface">Informations du compte</h2>
<span class="inline-flex items-center px-xs py-xxs rounded bg-surface-container-high text-secondary font-caption text-caption font-semibold uppercase tracking-wider">Lecture seule</span>
</div>
<p class="font-caption text-caption text-secondary">Données système gérées par la plateforme et les protocoles de sécurité.</p>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-md">

<div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-xxs border border-surface-container-highest/60">
<span class="font-caption text-caption uppercase text-secondary tracking-wider font-semibold">Type de compte</span>
<div class="flex items-center gap-xs mt-xxs">
<span class="w-2 h-2 rounded-full bg-secondary">
</span>
<span class="font-label-md text-label-md text-on-surface font-bold">Client Particulier</span>
</div>
<span class="font-caption text-caption text-secondary mt-xxs">Rôle applicatif standard</span>
</div>

<div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-xxs border border-surface-container-highest/60">
<span class="font-caption text-caption uppercase text-secondary tracking-wider font-semibold">Date d'inscription</span>
<div class="flex items-center gap-xs mt-xxs">
<span class="material-symbols-outlined text-base text-secondary">calendar_today</span>
<span class="font-label-md text-label-md text-on-surface font-bold">${vm.date(vm.item?.created_at, 'd MMMM y à HH:mm')}</span>
</div>
<span class="font-caption text-caption text-secondary mt-xxs">Création via portail web</span>
</div>

<div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-xxs border border-surface-container-highest/60">
<span class="font-caption text-caption uppercase text-secondary tracking-wider font-semibold">Statut administratif</span>
<div class="flex items-center gap-xs mt-xxs">
<span class="inline-flex items-center gap-xxs px-xs py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-caption text-caption font-bold">
<span class="w-1.5 h-1.5 rounded-full bg-primary">
</span>
                ${vm.account_status === 'suspended' ? 'Suspendu' : 'Actif'}
              </span>
</div>
<span class="font-caption text-caption text-secondary mt-xxs">Aucun litige ou signalement</span>
</div>
</div>

<div class="flex items-start gap-sm p-sm rounded-lg bg-surface-container-high/60 border border-surface-container-highest text-secondary">
<span class="material-symbols-outlined text-base mt-xxs shrink-0">lock</span>
<p class="font-caption text-caption leading-relaxed">
            Le statut du compte (suspension / réactivation) n'est pas modifiable depuis ce formulaire. Utilisez les actions de la <a class="text-primary font-semibold underline hover:text-on-surface transition-colors" href="${vm.path(vm.item ? ['/admin/clients', vm.item.id] : ['/admin/clients'])}">fiche détaillée client</a>.
          </p>
</div>
</section>

<div class="sticky bottom-6 z-30 p-md rounded-xl bg-surface-container-lowest shadow-xl border border-surface-container-highest flex flex-col sm:flex-row items-center justify-between gap-md">
<div class="flex items-center gap-xs text-secondary font-caption text-caption">
<span class="w-2 h-2 rounded-full bg-secondary" id="dirtyIndicator">
</span>
<span id="dirtyText">Prêt pour modification • Formulaire synchronisé</span>
</div>
<div class="flex items-center gap-sm w-full sm:w-auto justify-end">
<a class="px-lg py-xs rounded-lg text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors border border-surface-container-highest text-center" href="${vm.path(vm.item ? ['/admin/clients', vm.item.id] : ['/admin/clients'])}">
            Annuler
          </a>
<button class="px-xl py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md shadow-sm transition-all focus:ring-4 focus:ring-primary/20 flex items-center justify-center gap-xs" id="submitBtn" type="submit">
<span class="material-symbols-outlined text-lg">save</span>
<span>Enregistrer les modifications</span>
</button>
</div>
</div>
</form>
</div>
</div>
</main>`;
