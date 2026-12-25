// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
${(vm.item) ? html`
<div class="flex flex-col w-full">

<div class="flex flex-wrap items-center justify-between gap-md mb-lg">
<div class="flex items-center gap-xs text-secondary font-label-sm text-label-sm">
<span class="hover:text-primary transition-colors cursor-pointer">GESTION DES UTILISATEURS</span>
<span class="material-symbols-outlined text-sm text-outline-variant">chevron_right</span>
<a class="hover:text-primary transition-colors" href="/admin/clients">CLIENTS</a>
<span class="material-symbols-outlined text-sm text-outline-variant">chevron_right</span>
<span class="text-on-surface font-semibold">DÉTAIL CLIENT (#CLT-${vm.item.id})</span>
</div>
<div class="flex items-center gap-sm">
<div class="flex items-center gap-xs px-sm py-xxs rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse">
</span>
<span>Grand Nokoué opérationnel (Bénin)</span>
</div>

<div class="hidden relative inline-block text-left">
<select class="text-caption font-label-sm bg-surface-container-lowest text-on-surface-variant py-xxs px-xs rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer" id="stateSwitchSelect">
<option selected="" value="active">État : Actif (Réel)</option>
<option value="suspended">État : Compte Suspendu</option>
<option value="empty">État : Zéro Demande</option>
</select>
</div>
</div>
</div>

<div class="mb-md">
<a class="inline-flex items-center gap-xs text-secondary hover:text-primary font-label-md text-label-md transition-colors group" href="/admin/clients">
<span class="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
<span>Retour aux clients</span>
</a>
</div>

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm mb-lg">
<div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-lg">
<div class="flex flex-col sm:flex-row items-start sm:items-center gap-md">

<div class="relative w-20 h-20 rounded-xl overflow-hidden bg-primary/10 flex items-center justify-center shrink-0 shadow-sm">
<span class="font-headline-md text-headline-md font-bold text-primary">${vm.initialsOf()}</span>
<span class="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-primary ring-2 ring-surface-container-lowest" title="En ligne">
</span>
</div>
<div class="flex flex-col">
<div class="flex flex-wrap items-center gap-xs mb-xxs">
<h1 class="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">${vm.item.first_name} ${vm.item.last_name}</h1>
<span class="font-mono font-label-sm text-label-sm text-secondary bg-surface-container-high px-xs py-xxs rounded">#CLT-${vm.item.id}</span>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">verified</span>
<span>Client vérifié</span>
</span>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold" id="accountStatusBadge">
<span class="w-1.5 h-1.5 rounded-full bg-primary">
</span>
<span id="accountStatusText">${vm.statusLabel()}</span>
</span>
</div>
<div class="flex flex-wrap items-center gap-x-lg gap-y-xs text-body-sm text-secondary mt-xs">
<div class="inline-flex items-center gap-xxs shrink-0">
<span class="material-symbols-outlined text-base text-primary">mail</span>
<span class="text-on-surface select-all">${vm.item.email}</span>
</div>
<div class="inline-flex items-center gap-xxs shrink-0">
<span class="material-symbols-outlined text-base text-primary">phone</span>
<span class="text-on-surface font-medium font-mono select-all">${vm.item.phone || '—'}</span>
</div>
<div class="inline-flex items-center gap-xxs shrink-0">
<span class="material-symbols-outlined text-base text-primary">location_on</span>
<span>Bénin</span>
</div>
<div class="inline-flex items-center gap-xxs shrink-0">
<span class="material-symbols-outlined text-base text-secondary">calendar_month</span>
<span>Inscrit le ${vm.date(vm.item.created_at, 'dd MMM yyyy')}</span>
</div>
</div>
</div>
</div>

<div class="flex items-center gap-xs shrink-0 pt-xs lg:pt-0">
<a class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-md text-label-md transition-colors shadow-sm" href="/admin/clients/${vm.item.id}/edit">
<span class="material-symbols-outlined text-lg">edit</span>
<span>Modifier</span>
</a>
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-error-container hover:bg-error/20 text-on-error-container font-label-md text-label-md transition-colors shadow-sm" id="mainSuspendBtn" type="button" data-click="${vm.act(($event) => { vm.toggleAccount(); })}">
<span class="material-symbols-outlined text-lg">lock</span>
<span id="mainSuspendLabel">${vm.item.account_status === 'active' ? 'Suspendre le compte' : 'Réactiver le compte'}</span>
</button>

<div class="relative">
<button class="p-xs rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors" aria-label="Menu options">
<span class="material-symbols-outlined">more_vert</span>
</button>
<div class="hidden absolute right-0 mt-xs w-56 rounded-xl bg-surface-container-lowest shadow-xl py-xs z-30" id="quickAdminMenu">
<a class="flex items-center gap-xs px-md py-xs text-body-sm text-on-surface hover:bg-surface-container-low" href="${vm.url('mailto:' + vm.item.email)}">
<span class="material-symbols-outlined text-base text-secondary">mail</span>
<span>Envoyer un e-mail</span>
</a>
<a class="flex items-center gap-xs px-md py-xs text-body-sm text-on-surface hover:bg-surface-container-low" href="https://wa.me/22997241832" target="_blank">
<span class="material-symbols-outlined text-base text-primary">chat</span>
<span>Message WhatsApp</span>
</a>
<button class="w-full flex items-center gap-xs px-md py-xs text-body-sm text-on-surface hover:bg-surface-container-low text-left">
<span class="material-symbols-outlined text-base text-secondary">history_edu</span>
<span>Exporter audit d'activité</span>
</button>
<div class="h-px bg-surface-container my-xxs">
</div>
<button class="w-full flex items-center gap-xs px-md py-xs text-body-sm text-secondary hover:bg-surface-container-low text-left">
<span class="material-symbols-outlined text-base">lock_reset</span>
<span>Réinitialiser mot de passe</span>
</button>
</div>
</div>
</div>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mb-lg">

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm relative overflow-hidden flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">Total Demandes</span>
<div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
<span class="material-symbols-outlined">assignment</span>
</div>
</div>
<div class="mt-sm flex items-baseline gap-xs">
<span class="font-display text-display font-extrabold text-on-surface leading-none" id="kpiTotalDemandes">${vm.requestsCount}</span>
<span class="inline-flex items-center gap-xxs text-caption font-semibold text-primary">
<span class="material-symbols-outlined text-sm">trending_up</span>
<span>+2 ce trimestre</span>
</span>
</div>
<div class="w-full bg-surface-container h-1.5 rounded-full mt-md overflow-hidden">
<div class="bg-primary h-full rounded-full" style="width: 100%">
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm relative overflow-hidden flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">En cours</span>
<div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-tertiary">
<span class="material-symbols-outlined">pending_actions</span>
</div>
</div>
<div class="mt-sm flex items-baseline gap-xs">
<span class="font-display text-display font-extrabold text-on-surface leading-none" id="kpiEnCours">2</span>
<span class="text-caption font-medium text-secondary">1 attente, 1 acceptée</span>
</div>
<div class="w-full bg-surface-container h-1.5 rounded-full mt-md overflow-hidden">
<div class="bg-tertiary h-full rounded-full" style="width: 25%">
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm relative overflow-hidden flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">Terminées</span>
<div class="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">task_alt</span>
</div>
</div>
<div class="mt-sm flex items-baseline gap-xs">
<span class="font-display text-display font-extrabold text-on-surface leading-none" id="kpiTerminees">9</span>
<span class="inline-flex items-center gap-xxs text-caption font-semibold text-primary">
<span class="material-symbols-outlined text-sm">check_circle</span>
<span>91% succès</span>
</span>
</div>
<div class="w-full bg-surface-container h-1.5 rounded-full mt-md overflow-hidden">
<div class="bg-primary h-full rounded-full" style="width: 75%">
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm relative overflow-hidden flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">Avis Publiés</span>
<div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-amber-500">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
</div>
<div class="mt-sm flex items-baseline gap-xs">
<span class="font-display text-display font-extrabold text-on-surface leading-none" id="kpiAvis">${vm.item.reviews_count || 0}</span>
<div class="flex items-center gap-xxs text-caption font-semibold text-on-surface">
<span class="material-symbols-outlined text-amber-500 text-sm" style="font-variation-settings: 'FILL' 1;">star</span>
<span>4.8 / 5 accordée</span>
</div>
</div>
<div class="w-full bg-surface-container h-1.5 rounded-full mt-md overflow-hidden">
<div class="bg-amber-500 h-full rounded-full" style="width: 96%">
</div>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-xs shadow-sm mb-lg">
<nav class="flex flex-wrap items-center gap-xs" role="tablist">
<button class="tab-btn flex items-center gap-xs px-md py-xs rounded-lg font-label-md text-label-md transition-all${(vm.tab === 'overview') ? ' bg-primary' : ''}${(vm.tab === 'overview') ? ' text-on-primary' : ''}${(vm.tab === 'overview') ? ' font-bold' : ''}${(vm.tab === 'overview') ? ' shadow-sm' : ''}${(vm.tab !== 'overview') ? ' text-on-surface-variant' : ''}" type="button" role="tab" data-click="${vm.act(($event) => { vm.tab = 'overview'; })}">
<span class="material-symbols-outlined text-lg">dashboard</span>
<span>Vue d'ensemble</span>
</button>
<button class="tab-btn flex items-center gap-xs px-md py-xs rounded-lg font-label-md text-label-md transition-all${(vm.tab === 'demandes') ? ' bg-primary' : ''}${(vm.tab === 'demandes') ? ' text-on-primary' : ''}${(vm.tab === 'demandes') ? ' font-bold' : ''}${(vm.tab === 'demandes') ? ' shadow-sm' : ''}${(vm.tab !== 'demandes') ? ' text-on-surface-variant' : ''}" type="button" role="tab" data-click="${vm.act(($event) => { vm.tab = 'demandes'; })}">
<span class="material-symbols-outlined text-lg">assignment</span>
<span>Demandes</span>
<span class="px-xs py-xxs rounded-full bg-surface-container-high text-on-surface font-caption text-caption font-semibold">${vm.requestsCount}</span>
</button>
<button class="tab-btn flex items-center gap-xs px-md py-xs rounded-lg font-label-md text-label-md transition-all${(vm.tab === 'avis') ? ' bg-primary' : ''}${(vm.tab === 'avis') ? ' text-on-primary' : ''}${(vm.tab === 'avis') ? ' font-bold' : ''}${(vm.tab === 'avis') ? ' shadow-sm' : ''}${(vm.tab !== 'avis') ? ' text-on-surface-variant' : ''}" type="button" role="tab" data-click="${vm.act(($event) => { vm.tab = 'avis'; })}">
<span class="material-symbols-outlined text-lg">star</span>
<span>Avis publiés</span>
<span class="px-xs py-xxs rounded-full bg-surface-container-high text-on-surface font-caption text-caption font-semibold">${vm.item.reviews_count || 0}</span>
</button>
<button class="tab-btn flex items-center gap-xs px-md py-xs rounded-lg font-label-md text-label-md transition-all${(vm.tab === 'securite') ? ' bg-primary' : ''}${(vm.tab === 'securite') ? ' text-on-primary' : ''}${(vm.tab === 'securite') ? ' font-bold' : ''}${(vm.tab === 'securite') ? ' shadow-sm' : ''}${(vm.tab !== 'securite') ? ' text-on-surface-variant' : ''}" type="button" role="tab" data-click="${vm.act(($event) => { vm.tab = 'securite'; })}">
<span class="material-symbols-outlined text-lg">shield</span>
<span>Compte &amp; Sécurité</span>
</button>
</nav>
</div>

<div class="w-full">

<div class="tab-content${(vm.tab !== 'overview') ? ' hidden' : ''}" id="tab-overview">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-lg">

<div class="lg:col-span-7 flex flex-col gap-lg">

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm">
<div class="flex items-center justify-between mb-md">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">person</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Informations personnelles &amp; Coordonnées</h2>
</div>
<span class="text-caption font-semibold uppercase px-xs py-xxs rounded bg-surface-container-low text-secondary">Profil vérifié</span>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-md text-body-md">
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-caption text-caption text-secondary block mb-xxs">Prénom</span>
<span class="font-semibold text-on-surface">${vm.item.first_name}</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-caption text-caption text-secondary block mb-xxs">Nom de famille</span>
<span class="font-semibold text-on-surface">${vm.item.last_name}</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low sm:col-span-2">
<div class="flex items-center justify-between">
<div>
<span class="font-caption text-caption text-secondary block mb-xxs">Adresse E-mail</span>
<span class="font-semibold text-on-surface select-all">${vm.item.email}</span>
</div>
<span class="inline-flex items-center gap-xxs text-caption text-primary font-semibold">
<span class="material-symbols-outlined text-sm">check_circle</span>
<span>Vérifiée</span>
</span>
</div>
</div>
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-caption text-caption text-secondary block mb-xxs">Téléphone principal</span>
<div class="flex items-center justify-between gap-xs">
<span class="font-semibold text-on-surface font-mono select-all">${vm.item.phone || '—'}</span>
<span class="material-symbols-outlined text-base text-primary shrink-0" title="Numéro OTP vérifié">verified</span>
</div>
</div>
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-caption text-caption text-secondary block mb-xxs">Téléphone alternatif</span>
<span class="font-semibold text-on-surface font-mono select-all">—</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-caption text-caption text-secondary block mb-xxs">Ville / Commune</span>
<span class="font-semibold text-on-surface">Non renseignée</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-caption text-caption text-secondary block mb-xxs">Quartier &amp; Adresse</span>
<span class="font-semibold text-on-surface">Non renseignée</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low sm:col-span-2">
<span class="font-caption text-caption text-secondary block mb-xxs">Canaux de contact</span>
<div class="flex items-center gap-xs mt-xxs">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-surface-container text-on-surface font-label-sm text-label-sm">
<span class="material-symbols-outlined text-base text-primary">mail</span>
                    ${vm.item.email}
                  </span>
${(vm.item.phone) ? html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-surface-container text-on-surface font-label-sm text-label-sm">
<span class="material-symbols-outlined text-base text-secondary">call</span>
                    ${vm.item.phone}
                  </span>
` : ''}
</div>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm">
<div class="flex items-center justify-between mb-md">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">pie_chart</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Synthèse de l'activité</h2>
</div>
<span class="font-label-sm text-label-sm text-secondary">Historique complet</span>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-lg items-center">

<div class="flex flex-col items-center">
<div class="relative w-40 h-40 flex items-center justify-center">
<svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">

<circle class="text-surface-container" cx="18" cy="18" fill="none" r="15.915" stroke="currentColor" stroke-width="3">
</circle>

<circle class="text-primary" cx="18" cy="18" fill="none" r="15.915" stroke="currentColor" stroke-dasharray="75 25" stroke-dashoffset="0" stroke-width="3.5">
</circle>

<circle class="text-tertiary" cx="18" cy="18" fill="none" r="15.915" stroke="currentColor" stroke-dasharray="8.3 91.7" stroke-dashoffset="-75" stroke-width="3.5">
</circle>

<circle class="text-amber-500" cx="18" cy="18" fill="none" r="15.915" stroke="currentColor" stroke-dasharray="8.3 91.7" stroke-dashoffset="-83.3" stroke-width="3.5">
</circle>

<circle class="text-error" cx="18" cy="18" fill="none" r="15.915" stroke="currentColor" stroke-dasharray="8.4 91.6" stroke-dashoffset="-91.6" stroke-width="3.5">
</circle>
</svg>
<div class="absolute inset-0 flex flex-col items-center justify-center text-center">
<span class="font-display text-headline-lg font-extrabold text-on-surface leading-none">${vm.requestsCount}</span>
<span class="font-caption text-caption text-secondary uppercase font-semibold mt-xxs">Demandes</span>
</div>
</div>
<div class="mt-xs text-caption text-secondary font-medium">${vm.completionPct()}% terminées</div>
</div>
<div class="flex flex-col gap-xs">
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs">
<span class="w-3 h-3 rounded-full bg-primary"></span>
<span class="font-label-md text-label-md text-on-surface">Terminées</span>
</div>
<span class="font-bold text-on-surface">${vm.countStatus('completed')} (${vm.shareStatus('completed')}%)</span>
</div>
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs">
<span class="w-3 h-3 rounded-full bg-tertiary"></span>
<span class="font-label-md text-label-md text-on-surface">Acceptées</span>
</div>
<span class="font-bold text-on-surface">${vm.countStatus('accepted')} (${vm.shareStatus('accepted')}%)</span>
</div>
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs">
<span class="w-3 h-3 rounded-full bg-amber-500"></span>
<span class="font-label-md text-label-md text-on-surface">En attente</span>
</div>
<span class="font-bold text-on-surface">${vm.countStatus('pending')} (${vm.shareStatus('pending')}%)</span>
</div>
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs">
<span class="w-3 h-3 rounded-full bg-error"></span>
<span class="font-label-md text-label-md text-on-surface">Annulées</span>
</div>
<span class="font-bold text-on-surface">${vm.countStatus('cancelled')} (${vm.shareStatus('cancelled')}%)</span>
</div>
<div class="flex items-center justify-between pt-xs text-caption text-secondary">
<span>Avis rédigés :</span>
<span class="font-bold text-primary">${vm.reviewsCount} avis</span>
</div>
</div>
</div>
</div>
</div>

<div class="lg:col-span-5 flex flex-col gap-lg">

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm">
<div class="flex items-center justify-between mb-md">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">history</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Activité récente</h2>
</div>
<span class="material-symbols-outlined text-secondary text-base">filter_list</span>
</div>

<div class="relative pl-6 space-y-md before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-surface-container">
${vm.each(vm.requests.slice(0, 6)).length ? vm.each(vm.requests.slice(0, 6)).map((r, $index) => html`
<div class="relative group">
<div class="absolute -left-6 top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-surface-container-lowest"></div>
<div class="flex flex-col">
<div class="flex items-center justify-between">
<a class="font-label-md text-label-md font-semibold text-on-surface" href="/admin/requests/${r.id}">${r.title}</a>
<span class="font-caption text-caption text-secondary">${vm.date(r.created_at, 'd MMM y HH:mm')}</span>
</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">
                    ${vm.requestLabel(r.status)} · ${r.service?.name || 'Service'} · ${r.city}
                  </p>
</div>
</div>
`) : html`
<p class="font-body-sm text-secondary">Aucune activité récente.</p>
`}
<div class="relative group">
<div class="absolute -left-6 top-1 w-3 h-3 rounded-full bg-secondary ring-4 ring-surface-container-lowest"></div>
<div class="flex flex-col">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md font-semibold text-on-surface">Compte créé</span>
<span class="font-caption text-caption text-secondary">${vm.date(vm.item.created_at, 'd MMM y HH:mm')}</span>
</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Inscription client sur ProcheArtisan.</p>
</div>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm">
<div class="flex items-center gap-xs mb-md">
<div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">bolt</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Actions rapides</h2>
</div>
<div class="flex flex-col gap-xs">
<button class="w-full flex items-center justify-between p-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors text-left group" type="button" href="/admin/clients/${vm.item.id}/edit">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-primary text-lg">edit_note</span>
<span class="font-label-md text-label-md text-on-surface">Modifier les informations du client</span>
</div>
<span class="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">chevron_right</span>
</button>
<button class="w-full flex items-center justify-between p-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors text-left group" type="button" data-click="${vm.act(($event) => { vm.tab = 'demandes'; })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-tertiary text-lg">visibility</span>
<span class="font-label-md text-label-md text-on-surface">Consulter toutes ses demandes (${vm.requestsCount})</span>
</div>
<span class="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">chevron_right</span>
</button>
<button class="w-full flex items-center justify-between p-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors text-left group" type="button" data-click="${vm.act(($event) => { vm.tab = 'avis'; })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-amber-500 text-lg">rate_review</span>
<span class="font-label-md text-label-md text-on-surface">Examiner ses avis rédigés (${vm.reviewsCount})</span>
</div>
<span class="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">chevron_right</span>
</button>
<button class="w-full flex items-center justify-between p-sm rounded-lg bg-error-container/40 hover:bg-error-container text-on-error-container transition-colors text-left group" type="button" data-click="${vm.act(($event) => { vm.toggleAccount(); })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-error text-lg">block</span>
<span class="font-label-md text-label-md font-semibold">${vm.item.account_status === 'suspended' ? 'Réactiver le client' : 'Suspendre temporairement le client'}</span>
</div>
<span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">chevron_right</span>
</button>
</div>
</div>
</div>
</div>
</div>

<div class="tab-content${(vm.tab !== 'demandes') ? ' hidden' : ''}" id="tab-demandes">
<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm mb-lg">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Demandes de services du client</h2>
<p class="font-body-sm text-body-sm text-secondary">Historique des ${vm.requestsCount} sollicitations adressées aux artisans.</p>
</div>
<div class="flex items-center gap-xs">
<div class="relative">
<input class="h-9 pl-8 pr-xs rounded-lg bg-surface-container-low text-on-surface text-body-sm placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-primary w-48" placeholder="Filtrer demande..." type="search">
<span class="material-symbols-outlined absolute left-2 top-2 text-secondary text-sm">search</span>
</div>
<select class="h-9 px-xs rounded-lg bg-surface-container-low text-on-surface text-caption font-semibold focus:outline-none">
<option value="all">Tous les statuts</option>
<option value="pending">En attente (1)</option>
<option value="accepted">Acceptée (1)</option>
<option value="completed">Terminée (9)</option>
<option value="cancelled">Annulée (1)</option>
</select>
</div>
</div>

<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low text-secondary font-label-sm text-label-sm uppercase tracking-wider">
<th class="p-sm rounded-l-lg">ID &amp; Service</th>
<th class="p-sm">Artisan sollicité</th>
<th class="p-sm">Date &amp; Ville</th>
<th class="p-sm">Statut</th>
<th class="p-sm">Montant devis</th>
<th class="p-sm rounded-r-lg text-right">Action</th>
</tr>
</thead>
<tbody class="font-body-sm text-body-sm divide-y divide-surface-container" id="demandesTableBody">
${vm.each(vm.requests).length ? vm.each(vm.requests).map((r, $index) => html`
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="p-sm">
<div class="font-mono font-semibold text-on-surface">#DEM-${r.id}</div>
<div class="text-secondary text-caption">${r.title}</div>
</td>
<td class="p-sm">
<div class="font-semibold text-on-surface">${r.artisan_profile?.display_name || 'Artisan'}</div>
<span class="text-caption text-secondary">${r.service?.name}</span>
</td>
<td class="p-sm">
<div class="text-on-surface">${vm.date(r.created_at, 'd MMM y')}</div>
<div class="text-caption text-secondary">${r.city}</div>
</td>
<td class="p-sm">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container-high text-on-surface font-caption font-semibold">${vm.requestLabel(r.status)}</span>
</td>
<td class="p-sm font-semibold text-on-surface">—</td>
<td class="p-sm text-right">
<a class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary font-label-sm text-label-sm transition-colors" href="/admin/requests/${r.id}">Voir</a>
</td>
</tr>
`) : html`
<tr><td class="p-sm text-secondary" colspan="6">Aucune demande.</td></tr>
`}
</tbody>
</table>
</div>
<div class="flex items-center justify-between mt-md pt-sm text-caption text-secondary">
<span>Affichage de ${vm.requests.length} demande${vm.requests.length > 1 ? 's' : ''} récente${vm.requests.length > 1 ? 's' : ''}</span>
<div class="flex items-center gap-xs">
<button class="px-xs py-xxs rounded bg-surface-container text-on-surface disabled:opacity-50" disabled="">Précédent</button>
<button class="px-xs py-xxs rounded bg-surface-container-high text-on-surface font-bold">1</button>
<button class="px-xs py-xxs rounded bg-surface-container text-on-surface">2</button>
<button class="px-xs py-xxs rounded bg-surface-container text-on-surface">Suivant</button>
</div>
</div>
</div>
</div>

<div class="tab-content${(vm.tab !== 'avis') ? ' hidden' : ''}" id="tab-avis">
<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm mb-lg">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Avis et évaluations déposés</h2>
<p class="font-body-sm text-body-sm text-secondary">${vm.reviewsCount} retours laissés après prestations.</p>
</div>
<div class="flex items-center gap-xs px-sm py-xxs rounded-lg bg-surface-container-low text-on-surface">
<span class="text-caption font-semibold text-secondary">Note moyenne attribuée :</span>
<div class="flex items-center gap-xxs text-amber-500 font-bold text-label-md">
<span class="material-symbols-outlined text-base" style="font-variation-settings: 'FILL' 1;">star</span>
<span>${vm.avgRating()} / 5</span>
</div>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
${vm.each(vm.reviews).length ? vm.each(vm.reviews).map((r, $index) => html`
<div class="p-md rounded-xl bg-surface-container-low flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xs">
<div>
<h3 class="font-label-md text-label-md font-bold text-on-surface">${r.service_request?.artisan_profile?.display_name || 'Artisan'}</h3>
<span class="font-caption text-caption text-secondary">${r.service_request?.title}</span>
</div>
<div class="flex items-center gap-xxs text-amber-500">
<span class="material-symbols-outlined text-sm">star</span>
<span class="font-bold text-caption text-on-surface">${r.rating}</span>
</div>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant italic">« ${r.comment || 'Sans commentaire'} »</p>
</div>
<div class="flex items-center justify-between pt-xs mt-sm text-caption text-secondary">
<span>Publié le ${vm.date(r.created_at, 'd MMMM y')}</span>
<span class="text-primary font-semibold">${r.moderation_status}</span>
</div>
</div>
`) : html`
<p class="font-body-sm text-secondary">Aucun avis pour ce client.</p>
`}
</div>
</div>
</div>

<div class="tab-content${(vm.tab !== 'securite') ? ' hidden' : ''}" id="tab-securite">
<div class="grid grid-cols-1 lg:grid-cols-2 gap-lg">

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm">
<div class="flex items-center gap-xs mb-md">
<div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">fingerprint</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Sécurité du compte client</h2>
</div>
<div class="space-y-sm">
<div class="p-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<div>
<span class="font-label-md text-label-md text-on-surface block">Statut du compte</span>
<span class="font-caption text-caption text-secondary">${vm.statusLabel()}</span>
</div>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<div>
<span class="font-label-md text-label-md text-on-surface block">Inscription</span>
<span class="font-caption text-caption text-secondary">${vm.date(vm.item.created_at, 'd MMMM y à HH:mm')}</span>
</div>
<span class="material-symbols-outlined text-secondary">event</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<div>
<span class="font-label-md text-label-md text-on-surface block">E-mail</span>
<span class="font-caption text-caption text-secondary">${vm.item.email}</span>
</div>
</div>
</div>
<div class="mt-lg pt-md flex flex-wrap gap-xs">
<button class="px-md py-xs rounded-lg bg-error-container/50 hover:bg-error-container text-on-error-container font-label-md text-label-md transition-colors shadow-sm" type="button" data-click="${vm.act(($event) => { vm.toggleAccount(); })}">
              ${vm.item.account_status === 'suspended' ? 'Réactiver le compte' : 'Suspendre le compte'}
            </button>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm">
<div class="flex items-center gap-xs mb-md">
<div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">policy</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Conformité &amp; Données (APDP Bénin)</h2>
</div>
<div class="space-y-sm">
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-label-md text-label-md text-on-surface block font-semibold">Consentement aux conditions de service</span>
<span class="font-caption text-caption text-secondary block mt-xxs">Accepté le ${vm.date(vm.item.created_at, 'd MMMM y')} lors de la création du compte.</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-label-md text-label-md text-on-surface block font-semibold">Consentement communication marketing</span>
<span class="font-caption text-caption text-secondary block mt-xxs">Autorisé : Alertes SMS ponctuelles pour statut de devis &amp; bons plans artisans locaux du Grand Nokoué.</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-label-md text-label-md text-on-surface block font-semibold">Droits d'accès et de rectification</span>
<span class="font-caption text-caption text-secondary block mt-xxs">Aucune demande d'effacement ou de restriction de données en cours pour ce compte.</span>
</div>
</div>
<div class="hidden mt-lg pt-md">
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors" type="button">
<span class="material-symbols-outlined text-base">download</span>
<span>Télécharger l'archive des données (ZIP/JSON)</span>
</button>
</div>
</div>
</div>
</div>
</div>

<div class="hidden fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/50 backdrop-blur-sm p-md" id="suspendModal">
<div class="bg-surface-container-lowest rounded-xl max-w-lg w-full p-lg shadow-xl animate-scale-in">
<div class="flex items-center justify-between mb-md">
<div class="flex items-center gap-xs text-error">
<div class="w-9 h-9 rounded-lg bg-error-container flex items-center justify-center">
<span class="material-symbols-outlined text-lg">warning</span>
</div>
<h3 class="font-headline-sm text-headline-sm font-bold text-on-surface" id="modalTitle">Suspendre ce compte client ?</h3>
</div>
<button class="p-xxs rounded-lg hover:bg-surface-container text-secondary">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<p class="font-body-md text-body-md text-secondary mb-md">
        La suspension empêchera immédiatement <strong>${vm.fullName()}</strong> de soumettre de nouvelles demandes et de contacter les artisans. Ses demandes en cours seront gelées.
      </p>
<form class="space-y-md" id="suspendForm" data-submit="${vm.act(($event) => { ; })}">
<div>
<label class="block font-label-md text-label-md text-on-surface font-semibold mb-xs" for="suspendReason">
            Motif administratif obligatoire <span class="text-error">*</span>
</label>
<select class="w-full h-11 px-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary mb-xs" id="suspendReason" required="">
<option disabled="" selected="" value="">Sélectionnez une raison conforme...</option>
<option value="non_respect_cgu">Non-respect répété des conditions d'utilisation</option>
<option value="signalement_artisan">Comportement inapproprié signalé par un artisan</option>
<option value="tentative_fraude">Suspicion d'usurpation ou fausses demandes</option>
<option value="defaut_paiement">Litige de règlement avéré sur prestation terminée</option>
<option value="autre">Autre motif d'arbitrage administratif</option>
</select>
</div>
<div>
<label class="block font-label-md text-label-md text-on-surface font-semibold mb-xs" for="suspendNotes">
            Notes d'audit interne (Visibles uniquement par les super-administrateurs)
          </label>
<textarea class="w-full p-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary" id="suspendNotes" placeholder="Précisez les références d'incidents, signalements ou échanges préalables..." rows="3">
</textarea>
</div>
<div class="p-xs rounded-lg bg-surface-container-low text-caption text-secondary flex items-start gap-xs">
<span class="material-symbols-outlined text-base text-primary shrink-0">info</span>
<span>Cette action générera un enregistrement d'audit conforme avec l'ID admin <strong>Marc Houessou</strong> et enverra une notification courtoise au client.</span>
</div>
<div class="flex items-center justify-end gap-xs pt-xs">
<button class="px-md py-xs rounded-lg bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors" type="button">
            Annuler
          </button>
<button class="px-md py-xs rounded-lg bg-error text-on-error font-label-md text-label-md font-bold hover:bg-error/90 transition-colors shadow-sm" type="submit">
            Confirmer la suspension
          </button>
</div>
</form>
</div>
</div>

<div class="hidden fixed bottom-6 right-6 z-50 flex items-center gap-xs px-md py-sm rounded-xl bg-on-surface text-surface shadow-xl animate-bounce" id="toastNotification">
<span class="material-symbols-outlined text-primary-fixed" id="toastIcon">check_circle</span>
<span class="font-label-md text-label-md font-medium" id="toastMessage">Action enregistrée avec succès</span>
</div>
</div>
` : (vm.error) ? html`
<p class="p-lg text-error">${vm.error}</p>
` : html`
<p class="p-lg text-secondary">Chargement…</p>
`}
</main>`;
