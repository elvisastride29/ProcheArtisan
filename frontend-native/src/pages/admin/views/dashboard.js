// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full max-w-7xl mx-auto">

<div class="flex flex-col xl:flex-row xl:items-end justify-between gap-md mt-lg mb-lg pb-sm border-b border-surface-container-high">
<div>
<div class="flex items-center gap-xs text-secondary font-caption text-caption mb-xxs">
<span class="inline-block w-2 h-2 rounded-full bg-primary animate-pulse">
</span>
<span class="uppercase tracking-widest font-bold text-primary">Supervision &amp; Pilotage Opérationnel</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Tableau de bord</h1>
<p class="font-body-md text-body-md text-secondary mt-xxs">Suivez l'activité et l'état de la plateforme ProcheArtisan.</p>
</div>
<div class="flex flex-wrap items-center gap-xs">
<div class="inline-flex items-center gap-xxs px-xs py-xxs rounded-lg bg-surface-container-lowest text-secondary font-caption text-caption border border-outline-variant/30 shadow-sm">
<span class="material-symbols-outlined text-xs text-primary">schedule</span>
<span>Dernière synchronisation : <strong class="text-on-surface">${vm.syncedAt()}</strong></span>
</div>
<div class="hidden relative inline-flex items-center bg-surface-container-lowest border border-outline-variant/30 rounded-lg p-xxs shadow-sm">
<button class="px-sm py-xxs rounded-md bg-primary text-on-primary font-label-sm text-label-sm font-semibold shadow-xs">Derniers 30 jours</button>
<button class="px-sm py-xxs rounded-md text-secondary hover:text-on-surface font-label-sm text-label-sm font-medium transition-colors">7 jours</button>
<button class="px-sm py-xxs rounded-md text-secondary hover:text-on-surface font-label-sm text-label-sm font-medium transition-colors">Aujourd'hui</button>
</div>
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all shadow-sm" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<span class="material-symbols-outlined text-base">file_download</span>
<span>Exporter</span>
</button>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm border border-surface-container-high mb-xl">
<div class="flex items-center justify-between mb-xs">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-primary text-lg">bolt</span>
<span class="font-label-md text-label-md font-bold text-on-surface uppercase tracking-wider text-xs">Raccourcis Admin &amp; Actions Rapides</span>
</div>
<span class="font-caption text-caption text-secondary">Accès direct aux modules de gestion</span>
</div>
<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-xs">
<a class="flex items-center gap-xs p-xs rounded-lg bg-surface-container-low hover:bg-amber-50 hover:border-amber-300 border border-transparent transition-all group" href="/admin/artisans/pending">
<div class="p-xs rounded bg-amber-100 text-amber-900 group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-lg">verified_user</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-sm text-label-sm font-bold text-on-surface truncate">Valider artisan</span>
<span class="font-caption text-caption text-amber-700 font-semibold">${vm.stats?.artisans_pending || 0} en attente</span>
</div>
</a>
<a class="flex items-center gap-xs p-xs rounded-lg bg-surface-container-low hover:bg-surface-container-high border border-transparent transition-all group" href="/admin/categories">
<div class="p-xs rounded bg-primary-container/15 text-primary group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-lg">add_circle</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-sm text-label-sm font-bold text-on-surface truncate">Ajouter catégorie</span>
<span class="font-caption text-caption text-secondary">Catalogue</span>
</div>
</a>
<a class="flex items-center gap-xs p-xs rounded-lg bg-surface-container-low hover:bg-surface-container-high border border-transparent transition-all group" href="/admin/services">
<div class="p-xs rounded bg-primary-container/15 text-primary group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-lg">post_add</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-sm text-label-sm font-bold text-on-surface truncate">Ajouter service</span>
<span class="font-caption text-caption text-secondary">Prestations</span>
</div>
</a>
<a class="flex items-center gap-xs p-xs rounded-lg bg-surface-container-low hover:bg-surface-container-high border border-transparent transition-all group" href="/admin/requests">
<div class="p-xs rounded bg-secondary-container text-on-secondary-container group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-lg">visibility</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-sm text-label-sm font-bold text-on-surface truncate">Voir demandes</span>
<span class="font-caption text-caption text-secondary">${vm.inProgress()} en cours</span>
</div>
</a>
<a class="flex items-center gap-xs p-xs rounded-lg bg-surface-container-low hover:bg-error-container/40 border border-transparent transition-all group" href="/admin/reviews">
<div class="p-xs rounded bg-error-container text-on-error-container group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-lg">gavel</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-sm text-label-sm font-bold text-on-surface truncate">Modérer avis</span>
<span class="font-caption text-caption text-error font-semibold">${vm.stats?.reviews_hidden || 0} signalements</span>
</div>
</a>
<a class="flex items-center gap-xs p-xs rounded-lg bg-surface-container-low hover:bg-surface-container-high border border-transparent transition-all group" href="/admin/subscriptions">
<div class="p-xs rounded bg-tertiary-container/15 text-tertiary group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-lg">card_membership</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-sm text-label-sm font-bold text-on-surface truncate">Abonnements</span>
<span class="font-caption text-caption text-secondary">${vm.stats?.subscriptions_active || 0} actifs</span>
</div>
</a>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-md mb-xl">
  
  <div class="group relative overflow-hidden rounded-xl bg-surface-container-lowest p-md lg:p-lg shadow-sm hover:shadow-md border border-surface-container-high transition-all duration-300 flex flex-col justify-between">
    <div class="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-primary/5 pointer-events-none group-hover:scale-110 transition-transform">
</div>
    <div>
      <div class="flex items-center justify-between gap-xs mb-xs">
        <span class="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">Artisans Inscrits</span>
        <span class="p-xs rounded-lg bg-primary-container/15 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors flex items-center justify-center shrink-0 shadow-xs">
          <span class="material-symbols-outlined text-lg">engineering</span>
        </span>
      </div>
      <div class="flex flex-wrap items-baseline gap-xs my-xs">
        <span class="font-headline-lg text-headline-lg sm:text-display text-on-surface font-extrabold tracking-tight leading-none">${vm.stats?.artisans_total || 0}</span>
        <span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-container/15 text-primary font-caption text-caption font-bold">
          <span class="material-symbols-outlined text-xs">verified</span>${vm.stats?.artisans_verified || 0} vérifiés
        </span>
      </div>
      <p class="font-caption text-caption text-secondary/80 line-clamp-1 mb-sm">Professionnels certifiés DGI / IFU Bénin</p>
    </div>
    <div class="pt-sm mt-auto border-t border-surface-container-high/60 flex items-center justify-between text-caption text-secondary font-medium">
      <span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-amber-100 text-amber-900 font-bold">
        <span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse">
</span>${vm.stats?.artisans_pending || 0} en attente
      </span>
      <a class="inline-flex items-center gap-xxs font-label-sm text-label-sm text-primary font-bold hover:underline group-hover:translate-x-0.5 transition-transform" href="/admin/artisans">
        <span>Gérer</span>
        <span class="material-symbols-outlined text-xs">arrow_forward</span>
      </a>
    </div>
  </div>

  
  <div class="group relative overflow-hidden rounded-xl bg-surface-container-lowest p-md lg:p-lg shadow-sm hover:shadow-md border border-surface-container-high transition-all duration-300 flex flex-col justify-between">
    <div class="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-secondary-container/20 pointer-events-none group-hover:scale-110 transition-transform">
</div>
    <div>
      <div class="flex items-center justify-between gap-xs mb-xs">
        <span class="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">Clients Enregistrés</span>
        <span class="p-xs rounded-lg bg-secondary-container text-on-secondary-container group-hover:bg-secondary group-hover:text-on-secondary transition-colors flex items-center justify-center shrink-0 shadow-xs">
          <span class="material-symbols-outlined text-lg">groups</span>
        </span>
      </div>
      <div class="flex flex-wrap items-baseline gap-xs my-xs">
        <span class="font-headline-lg text-headline-lg sm:text-display text-on-surface font-extrabold tracking-tight leading-none">${vm.stats?.clients_total || 0}</span>
        <span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-container/15 text-primary font-caption text-caption font-bold">
          <span class="material-symbols-outlined text-xs">group</span>${vm.stats?.clients_total || 0} inscrits
        </span>
      </div>
      <p class="font-caption text-caption text-secondary/80 line-clamp-1 mb-sm">Particuliers &amp; gestionnaires immobiliers</p>
    </div>
    <div class="pt-sm mt-auto border-t border-surface-container-high/60 flex items-center justify-between text-caption text-secondary font-medium">
      <span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-secondary-container/30 text-on-secondary-container font-bold">
        <span class="material-symbols-outlined text-xs text-primary">verified</span>${vm.stats?.clients_total || 0} clients
      </span>
      <a class="inline-flex items-center gap-xxs font-label-sm text-label-sm text-primary font-bold hover:underline group-hover:translate-x-0.5 transition-transform" href="/admin/clients">
        <span>Voir base</span>
        <span class="material-symbols-outlined text-xs">arrow_forward</span>
      </a>
    </div>
  </div>

  
  <div class="group relative overflow-hidden rounded-xl bg-surface-container-lowest p-md lg:p-lg shadow-sm hover:shadow-md border border-surface-container-high transition-all duration-300 flex flex-col justify-between">
    <div class="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-tertiary-container/15 pointer-events-none group-hover:scale-110 transition-transform">
</div>
    <div>
      <div class="flex items-center justify-between gap-xs mb-xs">
        <span class="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">Demandes en Cours</span>
        <span class="p-xs rounded-lg bg-tertiary-container/20 text-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary transition-colors flex items-center justify-center shrink-0 shadow-xs">
          <span class="material-symbols-outlined text-lg">handyman</span>
        </span>
      </div>
      <div class="flex flex-wrap items-baseline gap-xs my-xs">
        <span class="font-headline-lg text-headline-lg sm:text-display text-on-surface font-extrabold tracking-tight leading-none">${vm.inProgress()}</span>
        <span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-tertiary-container/15 text-tertiary font-caption text-caption font-bold">
          <span class="material-symbols-outlined text-xs">task_alt</span>${vm.completionPct()}% terminées
        </span>
      </div>
      <p class="font-caption text-caption text-secondary/80 line-clamp-1 mb-sm">Dépannages, plomberie, électricité, chantiers</p>
    </div>
    <div class="pt-sm mt-auto border-t border-surface-container-high/60 flex items-center justify-between text-caption text-secondary font-medium">
      <span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-secondary-container text-on-secondary-container font-bold">
        <span class="material-symbols-outlined text-xs">pace</span>${vm.stats?.requests_accepted || 0} en intervention
      </span>
      <a class="inline-flex items-center gap-xxs font-label-sm text-label-sm text-primary font-bold hover:underline group-hover:translate-x-0.5 transition-transform" href="/admin/requests">
        <span>Détails</span>
        <span class="material-symbols-outlined text-xs">arrow_forward</span>
      </a>
    </div>
  </div>

  
  <div class="group relative overflow-hidden rounded-xl bg-surface-container-lowest p-md lg:p-lg shadow-sm hover:shadow-md border border-surface-container-high transition-all duration-300 flex flex-col justify-between">
    <div class="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-primary-container/15 pointer-events-none group-hover:scale-110 transition-transform">
</div>
    <div>
      <div class="flex items-center justify-between gap-xs mb-xs">
        <span class="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">Abonnements Actifs</span>
        <span class="p-xs rounded-lg bg-primary-container text-on-primary group-hover:bg-primary transition-colors flex items-center justify-center shrink-0 shadow-xs">
          <span class="material-symbols-outlined text-lg">card_membership</span>
        </span>
      </div>
      <div class="flex flex-wrap items-baseline gap-xs my-xs">
        <span class="font-headline-lg text-headline-lg sm:text-display text-on-surface font-extrabold tracking-tight leading-none">${vm.stats?.subscriptions_active || 0}</span>
        <span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-container/15 text-primary font-caption text-caption font-bold">
          <span class="material-symbols-outlined text-xs">hourglass_bottom</span>${vm.stats?.subscriptions_pending || 0} à activer
        </span>
      </div>
      <p class="font-caption text-caption text-secondary/80 line-clamp-1 mb-sm">Forfait présence &amp; visibilité artisans</p>
    </div>
    <div class="pt-sm mt-auto border-t border-surface-container-high/60 flex items-center justify-between text-caption text-secondary font-medium">
      <span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container-highest text-on-surface font-bold">
        <span class="material-symbols-outlined text-xs text-primary">payments</span>${vm.stats?.subscriptions_active || 0} actifs
      </span>
      <a class="inline-flex items-center gap-xxs font-label-sm text-label-sm text-primary font-bold hover:underline group-hover:translate-x-0.5 transition-transform" href="/admin/subscriptions">
        <span>Abonnements</span>
        <span class="material-symbols-outlined text-xs">arrow_forward</span>
      </a>
    </div>
  </div>
</div>

<section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg mb-xl">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm mb-md pb-sm border-b border-surface-container-high">
<div class="flex items-center gap-xs">
<span class="p-xs rounded-lg bg-error-container text-on-error-container">
<span class="material-symbols-outlined text-xl">warning</span>
</span>
<div>
<h2 class="font-title text-title text-on-surface font-bold">Section Prioritaire : « À Traiter d'Urgence »</h2>
<p class="font-caption text-caption text-secondary">Arbitrages et validations bloquants nécessitant l'intervention immédiate d'un administrateur.</p>
</div>
</div>
<span class="inline-flex items-center gap-xxs px-sm py-xxs rounded-full bg-error-container text-on-error-container font-caption text-caption font-bold">
<span class="w-2 h-2 rounded-full bg-error animate-ping">
</span> ${vm.urgentCount()} actions en suspens
    </span>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-md">

<div class="p-md rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xs">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-amber-100 text-amber-900 font-caption text-caption font-bold uppercase tracking-wider">
<span class="material-symbols-outlined text-sm">badge</span> Agréments
          </span>
<span class="font-headline-sm text-headline-sm font-extrabold text-amber-900">${vm.stats?.artisans_pending || 0}</span>
</div>
<h3 class="font-label-md text-label-md font-bold text-on-surface mb-xxs">Artisans en attente de vérification</h3>
<p class="font-caption text-caption text-secondary mb-md">Dossiers complets avec pièces CNI et IFU Bénin prêts pour agrément officiel.</p>
</div>
<a class="w-full inline-flex items-center justify-center gap-xs px-sm py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-bold transition-colors shadow-xs" href="/admin/artisans/pending">
<span class="material-symbols-outlined text-sm">checklist</span>
<span>Examiner les dossiers</span>
</a>
</div>

<div class="p-md rounded-xl bg-rose-50/70 border border-rose-200 flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xs">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-error-container text-on-error-container font-caption text-caption font-bold uppercase tracking-wider">
<span class="material-symbols-outlined text-sm">report</span> Modération
          </span>
<span class="font-headline-sm text-headline-sm font-extrabold text-error">${vm.stats?.reviews_hidden || 0}</span>
</div>
<h3 class="font-label-md text-label-md font-bold text-on-surface mb-xxs">Avis signalés par des utilisateurs</h3>
<p class="font-caption text-caption text-secondary mb-md">Signalements pour contestation tarifaire hors devis ou propos abusifs.</p>
</div>
<a class="w-full inline-flex items-center justify-center gap-xs px-sm py-xs rounded-lg bg-error hover:bg-red-700 text-on-error font-label-sm text-label-sm font-bold transition-colors shadow-xs" href="/admin/reviews">
<span class="material-symbols-outlined text-sm">gavel</span>
<span>Modérer les avis</span>
</a>
</div>

<div class="p-md rounded-xl bg-orange-50/70 border border-orange-200 flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xs">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-orange-100 text-orange-900 font-caption text-caption font-bold uppercase tracking-wider">
<span class="material-symbols-outlined text-sm">gavel</span> Demandes
          </span>
<span class="font-headline-sm text-headline-sm font-extrabold text-orange-900">${vm.stats?.requests_cancelled || 0}</span>
</div>
<h3 class="font-label-md text-label-md font-bold text-on-surface mb-xxs">Demandes annulées</h3>
<p class="font-caption text-caption text-secondary mb-md">Demandes clôturées par le client ou l’artisan.</p>
</div>
<a class="w-full inline-flex items-center justify-center gap-xs px-sm py-xs rounded-lg bg-on-surface hover:bg-black text-on-primary font-label-sm text-label-sm font-bold transition-colors shadow-xs" href="/admin/requests">
<span class="material-symbols-outlined text-sm">balance</span>
<span>Voir les demandes</span>
</a>
</div>

<div class="p-md rounded-xl bg-sky-50/70 border border-sky-200 flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xs">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-secondary-container text-on-secondary-container font-caption text-caption font-bold uppercase tracking-wider">
<span class="material-symbols-outlined text-sm">hourglass_bottom</span> Relances
          </span>
<span class="font-headline-sm text-headline-sm font-extrabold text-tertiary">${vm.stats?.subscriptions_pending || 0}</span>
</div>
<h3 class="font-label-md text-label-md font-bold text-on-surface mb-xxs">Abonnements en attente</h3>
<p class="font-caption text-caption text-secondary mb-md">Forfaits en attente de paiement ou d’activation.</p>
</div>
<a class="w-full inline-flex items-center justify-center gap-xs px-sm py-xs rounded-lg bg-tertiary hover:bg-tertiary-container text-on-tertiary font-label-sm text-label-sm font-bold transition-colors shadow-xs" href="/admin/subscriptions">
<span class="material-symbols-outlined text-sm">contact_phone</span>
<span>Consulter &amp; Relancer</span>
</a>
</div>
</div>
</section>

<section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg mb-xl">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm mb-md">
<div>
<div class="flex items-center gap-xs">
<span class="p-xxs rounded bg-secondary-container text-on-secondary-container">
<span class="material-symbols-outlined text-lg">assignment_turned_in</span>
</span>
<h2 class="font-title text-title text-on-surface font-bold">Demandes de Prestation — Synthèse par Statut</h2>
</div>
<p class="font-caption text-caption text-secondary">Ventilation globale des ${vm.stats?.requests_total || 0} demandes en cours et archivées sur le cycle de traitement.</p>
</div>
<a class="inline-flex items-center gap-xxs font-label-sm text-label-sm font-bold text-primary hover:underline" href="/admin/requests">
<span>Voir toutes les demandes</span>
<span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>

<div class="w-full h-3 rounded-full bg-surface-container-high overflow-hidden flex mb-lg shadow-inner">
<div class="bg-amber-400 h-full" style="width:${vm.share(vm.stats?.requests_pending || 0)}%" title="En attente">
</div>
<div class="bg-primary h-full" style="width:${vm.share(vm.stats?.requests_accepted || 0)}%" title="Acceptées / En cours">
</div>
<div class="bg-emerald-600 h-full" style="width:${vm.share(vm.stats?.requests_completed || 0)}%" title="Terminées avec succès">
</div>
<div class="bg-secondary h-full" style="width:${vm.share(vm.stats?.requests_rejected || 0)}%" title="Refusées">
</div>
<div class="bg-error h-full" style="width:${vm.share(vm.stats?.requests_cancelled || 0)}%" title="Annulées / Litiges">
</div>
</div>

<div class="grid grid-cols-1 md:grid-cols-5 gap-sm">

<div class="p-sm rounded-lg bg-surface-container-low border border-surface-container-high flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xxs">
<span class="inline-flex items-center gap-xxs font-label-sm text-label-sm text-amber-800 font-bold">
<span class="w-2.5 h-2.5 rounded-full bg-amber-400">
</span> En attente d'artisan
          </span>
<span class="font-caption text-caption text-secondary font-bold">${vm.share(vm.stats?.requests_pending || 0)}%</span>
</div>
<div class="font-headline-sm text-headline-sm font-extrabold text-on-surface">${vm.stats?.requests_pending || 0}</div>
</div>
<div class="mt-xs">
<div class="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
<div class="bg-amber-400 h-full rounded-full" style="width:${vm.share(vm.stats?.requests_pending || 0)}%">
</div>
</div>
<span class="font-caption text-caption text-secondary">Délai de réponse selon l'artisan</span>
</div>
</div>

<div class="p-sm rounded-lg bg-surface-container-low border border-surface-container-high flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xxs">
<span class="inline-flex items-center gap-xxs font-label-sm text-label-sm text-primary font-bold">
<span class="w-2.5 h-2.5 rounded-full bg-primary">
</span> Acceptées / En cours
          </span>
<span class="font-caption text-caption text-secondary font-bold">${vm.share(vm.stats?.requests_accepted || 0)}%</span>
</div>
<div class="font-headline-sm text-headline-sm font-extrabold text-on-surface">${vm.stats?.requests_accepted || 0}</div>
</div>
<div class="mt-xs">
<div class="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
<div class="bg-primary h-full rounded-full" style="width:${vm.share(vm.stats?.requests_accepted || 0)}%">
</div>
</div>
<span class="font-caption text-caption text-secondary mt-xxs block">Intervention sur site</span>
</div>
</div>

<div class="p-sm rounded-lg bg-surface-container-low border border-surface-container-high flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xxs">
<span class="inline-flex items-center gap-xxs font-label-sm text-label-sm text-emerald-800 font-bold">
<span class="w-2.5 h-2.5 rounded-full bg-emerald-600">
</span> Terminées avec succès
          </span>
<span class="font-caption text-caption text-secondary font-bold">${vm.share(vm.stats?.requests_completed || 0)}%</span>
</div>
<div class="font-headline-sm text-headline-sm font-extrabold text-on-surface">${vm.stats?.requests_completed || 0}</div>
</div>
<div class="mt-xs">
<div class="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
<div class="bg-emerald-600 h-full rounded-full" style="width:${vm.share(vm.stats?.requests_completed || 0)}%">
</div>
</div>
<span class="font-caption text-caption text-secondary mt-xxs block">Clôturées &amp; notées</span>
</div>
</div>

<div class="p-sm rounded-lg bg-surface-container-low border border-surface-container-high flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xxs">
<span class="inline-flex items-center gap-xxs font-label-sm text-label-sm text-secondary font-bold">
<span class="w-2.5 h-2.5 rounded-full bg-secondary">
</span> Refusées
          </span>
<span class="font-caption text-caption text-secondary font-bold">${vm.share(vm.stats?.requests_rejected || 0)}%</span>
</div>
<div class="font-headline-sm text-headline-sm font-extrabold text-on-surface">${vm.stats?.requests_rejected || 0}</div>
</div>
<div class="mt-xs">
<div class="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
<div class="bg-secondary h-full rounded-full" style="width:${vm.share(vm.stats?.requests_rejected || 0)}%">
</div>
</div>
<span class="font-caption text-caption text-secondary mt-xxs block">Indisponibilité artisan</span>
</div>
</div>

<div class="p-sm rounded-lg bg-surface-container-low border border-surface-container-high flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xxs">
<span class="inline-flex items-center gap-xxs font-label-sm text-label-sm text-error font-bold">
<span class="w-2.5 h-2.5 rounded-full bg-error">
</span> Annulées / Litiges
          </span>
<span class="font-caption text-caption text-secondary font-bold">${vm.share(vm.stats?.requests_cancelled || 0)}%</span>
</div>
<div class="font-headline-sm text-headline-sm font-extrabold text-on-surface">${vm.stats?.requests_cancelled || 0}</div>
</div>
<div class="mt-xs">
<div class="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
<div class="bg-error h-full rounded-full" style="width:${vm.share(vm.stats?.requests_cancelled || 0)}%">
</div>
</div>
<span class="font-caption text-caption text-error font-medium mt-xxs block">${vm.stats?.requests_cancelled || 0} annulées</span>
</div>
</div>
</div>
</section>

<div class="grid grid-cols-1 lg:grid-cols-2 gap-lg mb-xl">

<div class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-sm">
<div class="flex items-center gap-xs">
<span class="p-xs rounded-lg bg-primary-container/15 text-primary">
<span class="material-symbols-outlined text-xl">engineering</span>
</span>
<div>
<h2 class="font-title text-title text-on-surface font-bold">Répertoire Artisans</h2>
<p class="font-caption text-caption text-secondary">Répartition des statuts d'agrément et d'activité</p>
</div>
</div>
<div class="text-right">
<span class="font-caption text-caption text-secondary uppercase font-semibold">Total</span>
<div class="font-headline-sm text-headline-sm font-extrabold text-on-surface leading-tight">${vm.stats?.artisans_total || 0}</div>
</div>
</div>

<div class="w-full h-3 rounded-full bg-surface-container-high overflow-hidden flex my-md">
<div class="bg-primary h-full" style="width:${vm.artisanShare(vm.stats?.artisans_verified || 0)}%" title="Vérifiés">
</div>
<div class="bg-amber-400 h-full" style="width:${vm.artisanShare(vm.stats?.artisans_pending || 0)}%" title="En attente">
</div>
<div class="bg-error h-full" style="width:${vm.artisanShare(vm.stats?.artisans_suspended || 0)}%" title="Suspendus">
</div>
</div>

<div class="grid grid-cols-3 gap-xs text-center py-xs bg-surface-container-low rounded-lg mb-md">
<div class="p-xs">
<div class="font-caption text-caption text-secondary">Vérifiés &amp; Actifs</div>
<div class="font-label-md text-label-md font-extrabold text-primary">${vm.stats?.artisans_verified || 0}</div>
<span class="font-caption text-caption text-secondary/80">${vm.artisanShare(vm.stats?.artisans_verified || 0)}% du réseau</span>
</div>
<div class="p-xs border-x border-outline-variant/30">
<div class="font-caption text-caption text-secondary">En attente</div>
<div class="font-label-md text-label-md font-extrabold text-amber-700">${vm.stats?.artisans_pending || 0}</div>
<span class="font-caption text-caption text-amber-600 font-medium">À valider</span>
</div>
<div class="p-xs">
<div class="font-caption text-caption text-secondary">Suspendus</div>
<div class="font-label-md text-label-md font-extrabold text-error">${vm.stats?.artisans_suspended || 0}</div>
<span class="font-caption text-caption text-secondary/80">Infractions/Retards</span>
</div>
</div>
<p class="font-caption text-caption text-secondary mb-md">
        Les artisans vérifiés disposent d'un numéro IFU validé par la DGI Bénin et d'un certificat d'agrément technique.
      </p>
</div>
<div class="pt-sm border-t border-surface-container-high flex items-center justify-between">
<span class="font-caption text-caption text-secondary">Dernière mise à jour : ${vm.syncedAt()}</span>
<a class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-bold transition-colors shadow-xs" href="/admin/artisans">
<span class="material-symbols-outlined text-sm">manage_accounts</span>
<span>Gérer les artisans</span>
</a>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-sm">
<div class="flex items-center gap-xs">
<span class="p-xs rounded-lg bg-secondary-container text-on-secondary-container">
<span class="material-symbols-outlined text-xl">groups</span>
</span>
<div>
<h2 class="font-title text-title text-on-surface font-bold">Base Clients</h2>
<p class="font-caption text-caption text-secondary">Comptes particuliers &amp; gestionnaires de biens</p>
</div>
</div>
<div class="text-right">
<span class="font-caption text-caption text-secondary uppercase font-semibold">Total</span>
<div class="font-headline-sm text-headline-sm font-extrabold text-on-surface leading-tight">${vm.stats?.clients_total || 0}</div>
</div>
</div>

<div class="w-full h-3 rounded-full bg-surface-container-high overflow-hidden flex my-md">
<div class="bg-tertiary h-full" style="width:${100}%" title="Clients inscrits">
</div>
</div>
<div class="grid grid-cols-3 gap-xs text-center py-xs bg-surface-container-low rounded-lg mb-md">
<div class="p-xs">
<div class="font-caption text-caption text-secondary">Total</div>
<div class="font-label-md text-label-md font-extrabold text-primary">${vm.stats?.clients_total || 0}</div>
<span class="font-caption text-caption text-secondary/80">Comptes clients</span>
</div>
<div class="p-xs border-x border-outline-variant/30">
<div class="font-caption text-caption text-secondary">Demandes</div>
<div class="font-label-md text-label-md font-extrabold text-tertiary">${vm.stats?.requests_total || 0}</div>
<span class="font-caption text-caption text-secondary/80">Toutes périodes</span>
</div>
<div class="p-xs">
<div class="font-caption text-caption text-secondary">Avis</div>
<div class="font-label-md text-label-md font-extrabold text-on-surface">${vm.stats?.reviews_total || 0}</div>
<span class="font-caption text-caption text-secondary/80">Publiés et masqués</span>
</div>
</div>
<p class="font-caption text-caption text-secondary mb-md">
        Authentification sécurisée et zone prioritaire : Cotonou &amp; Grand Nokoué.
      </p>
</div>
<div class="pt-sm border-t border-surface-container-high flex items-center justify-between">
<span class="font-caption text-caption text-secondary">Comptes particuliers</span>
<a class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-highest hover:bg-surface-variant text-on-surface font-label-sm text-label-sm font-bold transition-colors shadow-xs" href="/admin/clients">
<span class="material-symbols-outlined text-sm">group</span>
<span>Gérer les clients</span>
</a>
</div>
</div>
</div>

<div class="grid grid-cols-1 xl:grid-cols-3 gap-lg mb-xl">

<div class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-sm">
<div class="flex items-center gap-xs">
<span class="p-xs rounded-lg bg-primary-container/15 text-primary">
<span class="material-symbols-outlined text-xl">card_membership</span>
</span>
<h2 class="font-title text-title text-on-surface font-bold">Abonnements Artisans</h2>
</div>
<span class="font-caption text-caption px-xs py-xxs rounded bg-primary-container/20 text-primary font-bold" href="/admin/plans">Plans</span>
</div>

<div class="p-sm rounded-lg bg-secondary-container/30 border border-secondary-container text-on-secondary-container mb-md text-body-sm">
<div class="flex items-start gap-xs">
<span class="material-symbols-outlined text-base text-primary shrink-0 mt-0.5">info</span>
<p class="font-caption text-caption text-secondary leading-snug">
<strong>Rappel commercial :</strong> Concerne uniquement les forfaits mensuels/annuels de présence et de visibilité des artisans sur ProcheArtisan, <em>sans intermédiation financière ni prélèvement sur les devis de prestation</em>.
          </p>
</div>
</div>
<div class="space-y-sm mb-md">
<div class="flex items-center justify-between p-xs rounded bg-surface-container-low">
<div class="flex items-center gap-xs font-label-sm text-label-sm text-on-surface">
<span class="w-2 h-2 rounded-full bg-primary">
</span>
<span>Abonnements actifs</span>
</div>
<span class="font-label-md text-label-md font-extrabold text-primary">${vm.stats?.subscriptions_active || 0}</span>
</div>
<div class="flex items-center justify-between p-xs rounded bg-surface-container-low">
<div class="flex items-center gap-xs font-label-sm text-label-sm text-on-surface">
<span class="w-2 h-2 rounded-full bg-amber-500">
</span>
<span>En cours de renouvellement</span>
</div>
<span class="font-label-md text-label-md font-extrabold text-amber-700">${vm.stats?.subscriptions_pending || 0}</span>
</div>
<div class="flex items-center justify-between p-xs rounded bg-surface-container-low">
<div class="flex items-center gap-xs font-label-sm text-label-sm text-on-surface">
<span class="w-2 h-2 rounded-full bg-error">
</span>
<span>Expirés / Non renouvelés</span>
</div>
<span class="font-label-md text-label-md font-extrabold text-error">${vm.stats?.subscriptions_expired || 0}</span>
</div>
</div>
<div class="p-xs rounded bg-surface-container text-center">
<span class="font-caption text-caption text-secondary">Recouvrement Mobile Money automatique :</span>
<div class="font-label-sm text-label-sm font-bold text-on-surface mt-xxs">MTN MoMo &amp; Moov Money Bénin</div>
</div>
</div>
<div class="mt-md pt-sm border-t border-surface-container-high">
<a class="w-full inline-flex items-center justify-center gap-xs px-md py-xs rounded-lg bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm font-bold transition-colors" href="/admin/subscriptions">
<span>Accéder à la gestion des abonnements</span>
<span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
</div>

<div class="xl:col-span-2 bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg flex flex-col justify-between">
<div>
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm mb-sm">
<div class="flex items-center gap-xs">
<span class="p-xs rounded-lg bg-amber-100 text-amber-900">
<span class="material-symbols-outlined text-xl">star_rate</span>
</span>
<div>
<h2 class="font-title text-title text-on-surface font-bold">Avis Clients &amp; Modération Prioritaire</h2>
<p class="font-caption text-caption text-secondary">Total <strong>${vm.stats?.reviews_total || 0} avis</strong> · Masqués : <strong class="text-primary font-bold">${vm.stats?.reviews_hidden || 0}</strong>
</p>
</div>
</div>
<span class="px-xs py-xxs rounded-full bg-error-container text-on-error-container font-caption text-caption font-bold flex items-center gap-xxs">
<span class="material-symbols-outlined text-xs">report_problem</span> ${vm.stats?.reviews_hidden || 0} avis masqués
        </span>
</div>

<div class="overflow-x-auto mt-sm">
<table class="w-full text-left text-body-sm">
<thead>
<tr class="bg-surface-container-low text-secondary font-label-sm text-label-sm uppercase tracking-wider text-xs">
<th class="py-xs px-sm rounded-l-lg">Note &amp; Commentaire</th>
<th class="py-xs px-sm">Artisan mis en cause</th>
<th class="py-xs px-sm">Déclarant</th>
<th class="py-xs px-sm rounded-r-lg text-right">Action Immédiate</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container-high/60">
${vm.each(vm.flaggedReviews).length ? vm.each(vm.flaggedReviews).map((r, $index) => html`
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="py-sm px-sm max-w-xs">
<div class="flex items-center gap-xxs text-amber-500 mb-xxs">
<span class="material-symbols-outlined text-sm">star</span>
<span class="font-bold text-xs">${r.rating} / 5</span>
</div>
<p class="font-caption text-caption text-on-surface font-medium italic line-clamp-2">${r.comment || 'Sans commentaire'}</p>
</td>
<td class="py-sm px-sm">
<div class="font-label-sm text-label-sm font-bold text-on-surface">${r.service_request?.artisan_profile?.display_name || 'Artisan'}</div>
<span class="font-caption text-caption text-secondary">${r.service_request?.title || 'Demande'}</span>
</td>
<td class="py-sm px-sm">
<div class="font-label-sm text-label-sm text-on-surface font-semibold">${r.author_name || 'Client'}</div>
</td>
<td class="py-sm px-sm text-right">
<a class="px-sm py-xxs rounded bg-error text-on-error hover:bg-red-700 font-label-sm text-label-sm font-bold transition-colors shadow-xs" href="/admin/reviews">Traiter</a>
</td>
</tr>
`) : html`
<tr><td class="py-sm px-sm text-secondary" colspan="4">Aucun avis masqué pour le moment.</td></tr>
`}
</tbody>
</table>
</div>
</div>
<div class="mt-md pt-sm border-t border-surface-container-high flex items-center justify-between">
<span class="font-caption text-caption text-secondary">Conformité Charte de Qualité ProcheArtisan</span>
<a class="inline-flex items-center gap-xxs font-label-sm text-label-sm font-bold text-primary hover:underline" href="/admin/reviews">
<span>Consulter tous les avis</span>
<span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
</div>
</div>

<section class="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-container-high p-lg mb-xl">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm mb-md pb-xs border-b border-surface-container-high">
<div class="flex items-center gap-xs">
<span class="p-xxs rounded bg-primary/10 text-primary">
<span class="material-symbols-outlined text-lg">history</span>
</span>
<h2 class="font-title text-title text-on-surface font-bold">Activité Récente en Direct</h2>
</div>
<div class="flex items-center gap-xs">
<span class="w-2 h-2 rounded-full bg-primary animate-ping">
</span>
<span class="font-caption text-caption text-secondary">Flux des dernières demandes</span>
</div>
</div>
<div class="space-y-sm">
${vm.each(vm.recentRequests).length ? vm.each(vm.recentRequests).map((r, $index) => html`
<div class="flex items-start gap-sm p-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
<div class="p-xs rounded-full bg-tertiary-container/20 text-tertiary mt-xxs shrink-0">
<span class="material-symbols-outlined text-lg">assignment</span>
</div>
<div class="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-xs">
<div>
<div class="font-label-md text-label-md font-bold text-on-surface">${r.title}</div>
<p class="font-caption text-caption text-secondary">
${r.client_name_snapshot || 'Client'} · ${r.artisan_profile?.display_name || 'Artisan'} · ${vm.statusLabel(r.status)} · ${r.city}
</p>
</div>
<a class="font-caption text-caption text-primary font-bold shrink-0" href="/admin/requests/${r.id}">${vm.date(r.created_at, 'd MMM y HH:mm')}</a>
</div>
</div>
`) : html`
<p class="font-caption text-caption text-secondary">Aucune demande récente.</p>
`}
</div>
</section>

<div class="fixed bottom-6 right-6 bg-inverse-surface text-inverse-on-surface px-md py-sm rounded-lg shadow-xl flex items-center gap-sm transform translate-y-24 opacity-0 transition-all duration-300 z-50 pointer-events-none" id="export-toast">
<span class="material-symbols-outlined text-primary-fixed-dim">check_circle</span>
<div>
<div class="font-label-md text-label-md font-bold">Exportation du Tableau de Bord initiée</div>
<div class="font-caption text-caption text-inverse-on-surface/80">Le rapport complet de supervision est en téléchargement.</div>
</div>
</div>

</div>
</main>`;
