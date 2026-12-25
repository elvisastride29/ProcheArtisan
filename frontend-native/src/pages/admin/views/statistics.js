// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full">

<div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-sm mb-lg">
<div class="flex items-center gap-xs text-secondary font-label-sm text-label-sm">
<span class="hover:text-on-surface cursor-pointer transition-colors">ANALYSE</span>
<span class="text-outline-variant">/</span>
<span class="text-primary font-bold">STATISTIQUES</span>
</div>

<div class="hidden flex items-center gap-xs p-xxs bg-surface-container-high rounded-lg self-end md:self-auto">
<button class="px-xs py-xxs rounded font-label-sm text-label-sm bg-surface-container-lowest text-primary shadow-sm font-semibold transition-all" id="state-btn-real">
        Données réelles
      </button>
<button class="px-xs py-xxs rounded font-label-sm text-label-sm text-secondary hover:text-on-surface transition-all" id="state-btn-empty">
        État vide
      </button>
<button class="px-xs py-xxs rounded font-label-sm text-label-sm text-secondary hover:text-error transition-all" id="state-btn-error">
        Erreur API
      </button>
</div>
</div>

<div class="flex flex-col xl:flex-row items-start xl:items-end justify-between gap-md mb-xl">
<div class="flex flex-col gap-xxs">
<div class="flex items-center gap-xs">
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Statistiques &amp; Pilotage</h1>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption font-semibold">
<span class="material-symbols-outlined text-xs">verified</span> Live metrics
        </span>
</div>
<p class="font-body-md text-body-md text-secondary max-w-2xl">
        Analysez l'activité globale, la dynamique d'adoption, les performances des artisans et les flux de services certifiés au Bénin.
      </p>
</div>

<div class="flex flex-wrap items-center gap-xs w-full xl:w-auto">

<div class="relative">
<select class="appearance-none bg-surface-container-lowest text-on-surface font-label-md text-label-md px-sm py-xs pr-xl rounded-lg shadow-sm focus:outline-none cursor-pointer hover:bg-surface-container-low transition-colors">
<option value="today">Aujourd'hui</option>
<option value="7d">7 derniers jours</option>
<option selected="" value="30d">30 derniers jours</option>
<option value="3m">3 derniers mois</option>
<option value="6m">6 derniers mois</option>
<option value="12m">12 derniers mois</option>
<option value="custom">Période personnalisée...</option>
</select>
<span class="material-symbols-outlined absolute right-xs top-1/2 -translate-y-1/2 pointer-events-none text-secondary text-sm">expand_more</span>
</div>

<div class="relative">
<select class="appearance-none bg-surface-container-lowest text-on-surface font-label-md text-label-md px-sm py-xs pr-xl rounded-lg shadow-sm focus:outline-none cursor-pointer hover:bg-surface-container-low transition-colors">
<option selected="" value="all">Toutes les zones (Bénin)</option>
<option value="cotonou">Cotonou (Littoral)</option>
<option value="calavi">Abomey-Calavi (Atlantique)</option>
<option value="portonovo">Porto-Novo (Ouémé)</option>
<option value="parakou">Parakou &amp; Nord</option>
</select>
<span class="material-symbols-outlined absolute right-xs top-1/2 -translate-y-1/2 pointer-events-none text-secondary text-sm">location_on</span>
</div>

<button class="flex items-center gap-xs px-sm py-xs rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:bg-primary-container transition-all active:scale-[0.98]" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
<span class="material-symbols-outlined text-sm">file_download</span>
<span>Exporter rapport</span>
</button>
</div>
</div>

<div class="flex flex-col gap-xl" id="dashboard-nominal-state">

<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-md">

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
<div class="flex items-start justify-between">
<div>
<span class="font-caption text-caption text-secondary uppercase tracking-wider block font-semibold">Total Utilisateurs</span>
<div class="flex items-baseline gap-xs mt-xxs">
<span class="font-display text-display text-on-surface">${vm.usersTotal()}</span>
<span class="inline-flex items-center text-primary font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-xs">arrow_upward</span> +14.2%
              </span>
</div>
</div>
<div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined">group</span>
</div>
</div>
<div class="flex items-center gap-xs mt-md pt-xs bg-surface-container-low/50 rounded-lg p-xs">
<div class="flex items-center gap-xxs text-secondary font-caption text-caption">
<span class="w-2 h-2 rounded-full bg-secondary">
</span>
<strong class="text-on-surface">${vm.stats?.clients_total || 0}</strong> Clients
          </div>
<span class="text-outline-variant">•</span>
<div class="flex items-center gap-xxs text-secondary font-caption text-caption">
<span class="w-2 h-2 rounded-full bg-primary">
</span>
<strong class="text-on-surface">${vm.stats?.artisans_verified || 0}</strong> Artisans certifiés
          </div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
<div class="flex items-start justify-between">
<div>
<span class="font-caption text-caption text-secondary uppercase tracking-wider block font-semibold">Demandes Récentes</span>
<div class="flex items-baseline gap-xs mt-xxs">
<span class="font-display text-display text-on-surface">${vm.stats?.requests_total || 0}</span>
<span class="inline-flex items-center text-primary font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-xs">arrow_upward</span> +18.5%
              </span>
</div>
</div>
<div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined">assignment_turned_in</span>
</div>
</div>
<div class="flex items-center justify-between mt-md pt-xs bg-surface-container-low/50 rounded-lg p-xs">
<span class="font-caption text-caption text-secondary">Complétion : <strong class="text-on-surface">${vm.stats?.requests_completed || 0} clôturées</strong>
</span>
<span class="font-label-sm text-label-sm px-xs py-xxs rounded bg-primary/10 text-primary font-bold">${vm.pct(vm.stats?.requests_completed || 0, vm.stats?.requests_total || 0)}%</span>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
<div class="flex items-start justify-between">
<div>
<span class="font-caption text-caption text-secondary uppercase tracking-wider block font-semibold">Indice de Confiance</span>
<div class="flex items-baseline gap-xs mt-xxs">
<span class="font-display text-display text-on-surface">4.78</span>
<span class="text-secondary font-title text-title">/ 5.0</span>
</div>
</div>
<div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-amber-500">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
</div>
<div class="flex items-center justify-between mt-md pt-xs bg-surface-container-low/50 rounded-lg p-xs">
<span class="font-caption text-caption text-secondary">${vm.stats?.reviews_total || 0} avis</span>
<span class="inline-flex items-center gap-xxs font-label-sm text-label-sm px-xs py-xxs rounded bg-error-container text-on-error-container font-semibold">
<span class="material-symbols-outlined text-xs">flag</span> ${vm.stats?.reviews_hidden || 0} en modération
          </span>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
<div class="flex items-start justify-between">
<div>
<span class="font-caption text-caption text-secondary uppercase tracking-wider block font-semibold">Abonnements Actifs</span>
<div class="flex items-baseline gap-xs mt-xxs">
<span class="font-display text-display text-on-surface">${vm.stats?.subscriptions_active || 0}</span>
<span class="text-secondary font-body-sm text-body-sm">/ ${vm.stats?.artisans_total || 0} profils</span>
</div>
</div>
<div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-tertiary">
<span class="material-symbols-outlined">badge</span>
</div>
</div>
<div class="flex items-center justify-between mt-md pt-xs bg-surface-container-low/50 rounded-lg p-xs">
<span class="font-caption text-caption text-secondary">Taux : <strong class="text-on-surface">82.6%</strong>
</span>
<span class="font-label-sm text-label-sm text-primary font-bold">${vm.stats?.subscriptions_active || 0} abonnements actifs</span>
</div>
</div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-md">

<div class="lg:col-span-8 bg-surface-container-lowest rounded-xl p-lg shadow-sm flex flex-col justify-between">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm mb-md">
<div>
<h2 class="font-title text-title text-on-surface">Évolution des Inscriptions</h2>
<p class="font-caption text-caption text-secondary">Nouveaux comptes certifiés par semaine (30 derniers jours)</p>
</div>
<div class="flex items-center gap-md">
<div class="flex items-center gap-xs font-label-sm text-label-sm">
<span class="w-3 h-3 rounded-full bg-primary">
</span>
<span class="text-on-surface">Clients</span>
</div>
<div class="flex items-center gap-xs font-label-sm text-label-sm">
<span class="w-3 h-3 rounded-full bg-secondary">
</span>
<span class="text-on-surface">Artisans</span>
</div>
</div>
</div>

<div class="relative w-full h-64 sm:h-72 mt-xs">
<svg class="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 240">
<defs>
<linearGradient id="clientGrad" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" stop-color="#006a42" stop-opacity="0.25">
</stop>
<stop offset="100%" stop-color="#006a42" stop-opacity="0.0">
</stop>
</linearGradient>
<linearGradient id="artisanGrad" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" stop-color="#565e74" stop-opacity="0.15">
</stop>
<stop offset="100%" stop-color="#565e74" stop-opacity="0.0">
</stop>
</linearGradient>
</defs>

<line stroke="#e5eeff" stroke-dasharray="4 4" stroke-width="1" x1="0" x2="600" y1="40" y2="40">
</line>
<line stroke="#e5eeff" stroke-dasharray="4 4" stroke-width="1" x1="0" x2="600" y1="90" y2="90">
</line>
<line stroke="#e5eeff" stroke-dasharray="4 4" stroke-width="1" x1="0" x2="600" y1="140" y2="140">
</line>
<line stroke="#e5eeff" stroke-width="1" x1="0" x2="600" y1="190" y2="190">
</line>

<path d="M 30,170 C 130,150 200,95 280,80 C 370,60 460,90 570,30 L 570,190 L 30,190 Z" fill="url(#clientGrad)">
</path>
<path d="M 30,170 C 130,150 200,95 280,80 C 370,60 460,90 570,30" fill="none" stroke="#006a42" stroke-linecap="round" stroke-width="3">
</path>

<path d="M 30,182 C 140,175 220,150 300,140 C 380,130 460,138 570,110 L 570,190 L 30,190 Z" fill="url(#artisanGrad)">
</path>
<path d="M 30,182 C 140,175 220,150 300,140 C 380,130 460,138 570,110" fill="none" stroke="#565e74" stroke-dasharray="6 3" stroke-linecap="round" stroke-width="2.5">
</path>

<circle class="cursor-pointer transition-transform hover:scale-125" cx="280" cy="80" fill="#006a42" r="5">
</circle>
<circle class="cursor-pointer transition-transform hover:scale-125" cx="570" cy="30" fill="#006a42" r="6">
</circle>
<circle class="cursor-pointer transition-transform hover:scale-125" cx="570" cy="110" fill="#565e74" r="5">
</circle>
</svg>

<div class="absolute right-4 top-2 bg-inverse-surface text-inverse-on-surface px-xs py-xxs rounded shadow-md font-caption text-caption flex items-center gap-xs">
<span class="w-1.5 h-1.5 rounded-full bg-primary-fixed">
</span>
<span>Semaine 5 : <strong>+148 clients</strong>, <strong>+34 artisans</strong>
</span>
</div>
</div>

<div class="flex justify-between items-center text-secondary font-caption text-caption pt-xs border-t border-surface-container">
<span>Sem 01 (1-7 Avr)</span>
<span>Sem 02 (8-14 Avr)</span>
<span>Sem 03 (15-21 Avr)</span>
<span>Sem 04 (22-28 Avr)</span>
<span>Sem 05 (En cours)</span>
</div>
</div>

<div class="lg:col-span-4 bg-surface-container-lowest rounded-xl p-lg shadow-sm flex flex-col justify-between">
<div>
<h2 class="font-title text-title text-on-surface">Statuts des Demandes</h2>
<p class="font-caption text-caption text-secondary">Répartition sur un total de 342 demandes</p>
</div>

<div class="flex items-center justify-center relative my-sm">
<svg class="w-44 h-44 transform -rotate-90" viewBox="0 0 120 120">

<circle cx="60" cy="60" fill="none" r="48" stroke="#eff4ff" stroke-width="16">
</circle>

<circle cx="60" cy="60" fill="none" r="48" stroke="#006a42" stroke-dasharray="236.4 301.5" stroke-dashoffset="0" stroke-linecap="round" stroke-width="16">
</circle>

<circle cx="60" cy="60" fill="none" r="48" stroke="#007bb9" stroke-dasharray="28 301.5" stroke-dashoffset="-239" stroke-linecap="round" stroke-width="16">
</circle>

<circle cx="60" cy="60" fill="none" r="48" stroke="#e5a000" stroke-dasharray="21 301.5" stroke-dashoffset="-270" stroke-linecap="round" stroke-width="16">
</circle>

<circle cx="60" cy="60" fill="none" r="48" stroke="#ba1a1a" stroke-dasharray="16 301.5" stroke-dashoffset="-293" stroke-linecap="round" stroke-width="16">
</circle>
</svg>
<div class="absolute flex flex-col items-center justify-center pointer-events-none">
<span class="font-headline-md text-headline-md text-on-surface leading-none">78%</span>
<span class="font-caption text-caption text-secondary">Succès</span>
</div>
</div>

<div class="flex flex-col gap-xs pt-xs">
<div class="flex items-center justify-between text-body-sm">
<div class="flex items-center gap-xs font-label-sm text-label-sm">
<span class="w-2.5 h-2.5 rounded-full bg-primary">
</span>
<span class="text-on-surface">Terminées</span>
</div>
<span class="font-semibold text-on-surface">268 <span class="text-secondary font-normal text-caption">(78.4%)</span>
</span>
</div>
<div class="flex items-center justify-between text-body-sm">
<div class="flex items-center gap-xs font-label-sm text-label-sm">
<span class="w-2.5 h-2.5 rounded-full bg-tertiary-container">
</span>
<span class="text-on-surface">Acceptées / En cours</span>
</div>
<span class="font-semibold text-on-surface">32 <span class="text-secondary font-normal text-caption">(9.3%)</span>
</span>
</div>
<div class="flex items-center justify-between text-body-sm">
<div class="flex items-center gap-xs font-label-sm text-label-sm">
<span class="w-2.5 h-2.5 rounded-full bg-amber-500">
</span>
<span class="text-on-surface">En attente d'artisan</span>
</div>
<span class="font-semibold text-on-surface">24 <span class="text-secondary font-normal text-caption">(7.0%)</span>
</span>
</div>
<div class="flex items-center justify-between text-body-sm">
<div class="flex items-center gap-xs font-label-sm text-label-sm">
<span class="w-2.5 h-2.5 rounded-full bg-error">
</span>
<span class="text-on-surface">Refusées / Annulées</span>
</div>
<span class="font-semibold text-on-surface">18 <span class="text-secondary font-normal text-caption">(5.3%)</span>
</span>
</div>
</div>
</div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-2 gap-md">

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-sm">
<div>
<h2 class="font-title text-title text-on-surface">Artisans par métier</h2>
<p class="font-caption text-caption text-secondary">Répartition des profils artisans par catégorie</p>
</div>
<a class="font-label-sm text-label-sm text-primary hover:underline flex items-center gap-xxs" href="/admin/categories">
              Toutes les catégories <span class="material-symbols-outlined text-xs">arrow_forward</span>
</a>
</div>
<div class="flex flex-col gap-md mt-md">
${vm.each(vm.categoryBreakdown()).length ? vm.each(vm.categoryBreakdown()).map((c, $index) => html`
<div class="flex flex-col gap-xxs">
<div class="flex justify-between items-center text-body-sm">
<span class="font-label-md text-label-md text-on-surface">${c.name}</span>
<span class="font-semibold text-on-surface">${c.count} artisans <span class="text-secondary font-normal text-caption">(${vm.categoryShare(c.count)}%)</span></span>
</div>
<div class="w-full bg-surface-container rounded-full h-2 overflow-hidden">
<div class="bg-primary h-full rounded-full" style="width:${vm.categoryShare(c.count)}%"></div>
</div>
</div>
`) : html`
<p class="text-secondary font-body-sm">Aucune donnée.</p>
`}
</div>
</div>
<div class="mt-lg p-xs bg-surface-container-low rounded-lg flex items-center justify-between text-secondary font-caption text-caption">
<span>${vm.artisans.length} artisans analysés</span>
<span class="text-primary font-bold">${vm.stats?.artisans_verified || 0} vérifiés</span>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-sm">
<div>
<h2 class="font-title text-title text-on-surface">Satisfaction globale</h2>
<p class="font-caption text-caption text-secondary">Avis publiés sur la plateforme</p>
</div>
<div class="flex items-center gap-xxs px-xs py-xxs rounded bg-amber-500/10 text-amber-600 font-label-sm text-label-sm font-bold">
<span class="material-symbols-outlined text-xs" style="font-variation-settings: 'FILL' 1;">star</span> ${vm.stats?.reviews_published || vm.stats?.reviews_total || 0} avis
            </div>
</div>
<div class="flex flex-col gap-xs mt-md">
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<span class="font-label-md text-on-surface">Avis publiés</span>
<span class="font-bold">${vm.stats?.reviews_published || 0}</span>
</div>
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<span class="font-label-md text-on-surface">Avis masqués</span>
<span class="font-bold">${vm.stats?.reviews_hidden || 0}</span>
</div>
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<span class="font-label-md text-on-surface">Total</span>
<span class="font-bold">${vm.stats?.reviews_total || 0}</span>
</div>
</div>
</div>
</div>
</div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-md">

<div class="lg:col-span-7 bg-surface-container-lowest rounded-xl p-lg shadow-sm flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-md">
<div>
<h2 class="font-title text-title text-on-surface">Top Artisans les plus sollicités</h2>
<p class="font-caption text-caption text-secondary">Performances opérationnelles et retours usagers</p>
</div>
<a class="font-label-sm text-label-sm text-primary hover:underline flex items-center gap-xxs" href="/admin/artisans">
              Annuaire complet <span class="material-symbols-outlined text-xs">arrow_forward</span>
</a>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead>
<tr class="bg-surface-container-low font-caption text-caption text-secondary uppercase">
<th class="py-xs px-sm rounded-l-lg">Artisan</th>
<th class="py-xs px-xs text-center">Demandes</th>
<th class="py-xs px-xs text-center">Clôturées</th>
<th class="py-xs px-xs text-center">Note</th>
<th class="py-xs px-sm rounded-r-lg text-right">Acceptation</th>
</tr>
</thead>
<tbody>
${vm.each(vm.topArtisans()).length ? vm.each(vm.topArtisans()).map((a, $index) => html`
<tr class="border-t border-surface-container-high">
<td class="py-sm px-sm">
<div class="flex items-center gap-sm">
<div class="w-9 h-9 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center">${vm.artisanInitial(a)}</div>
<div>
<div class="font-label-md font-bold">${a.display_name}</div>
<div class="font-caption text-caption text-secondary">${a.category?.name || '—'}</div>
</div>
</div>
</td>
<td class="py-sm px-xs text-center">${a.reviews_count}</td>
<td class="py-sm px-xs text-center">${a.reviews_count}</td>
<td class="py-sm px-xs text-center">${a.rating_average}</td>
<td class="py-sm px-sm text-right">
<a class="text-primary font-label-sm font-bold" href="/admin/artisans/${a.id}">Fiche</a>
</td>
</tr>
`) : html`
<tr><td class="py-sm px-sm text-secondary" colspan="5">Aucun artisan.</td></tr>
`}
</tbody>
</table>
</div>
</div>
<div class="pt-xs flex items-center justify-between text-secondary font-caption text-caption">
<span>Critère d'excellence : Min. 15 missions &amp; Note ≥ 4.5</span>
<span class="font-semibold text-primary">Badge "Artisan de Confiance" activé</span>
</div>
</div>

<div class="lg:col-span-5 bg-surface-container-lowest rounded-xl p-lg shadow-sm flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-sm">
<div>
<h2 class="font-title text-title text-on-surface">Dynamique par Zone</h2>
<p class="font-caption text-caption text-secondary">Concentration géographique au Bénin</p>
</div>
<span class="material-symbols-outlined text-secondary">map</span>
</div>

<div class="flex flex-col gap-sm mt-xs">
${vm.each(vm.cityBreakdown()).length ? vm.each(vm.cityBreakdown()).map((c, $index) => html`
<div class="p-xs rounded-lg bg-surface-container-low flex flex-col gap-xxs">
<div class="flex items-center justify-between font-label-md text-label-md">
<span class="text-on-surface font-bold flex items-center gap-xxs">
<span class="w-2 h-2 rounded-full bg-primary"></span> ${c.city}
                </span>
<span class="text-primary font-bold">${c.count} artisans</span>
</div>
<div class="flex items-center justify-between text-caption font-caption text-secondary">
<span>Part : ${vm.cityShare(c.count)}%</span>
</div>
</div>
`) : html`
<p class="text-secondary font-body-sm">Aucune zone renseignée.</p>
`}
</div>
</div>
<div class="mt-md pt-xs flex items-center gap-xs text-secondary font-caption text-caption">
<span class="material-symbols-outlined text-xs text-primary">insights</span>
<span>Répartition basée sur la zone principale des artisans.</span>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm">
<div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-md pb-md border-b border-surface-container">
<div class="flex flex-col">
<div class="flex items-center gap-xs">
<h2 class="font-title text-title text-on-surface">Dynamique des Abonnements &amp; Cotisations SaaS</h2>
<span class="px-xs py-xxs rounded bg-primary/10 text-primary font-label-sm text-label-sm font-bold">${vm.stats?.subscriptions_active || 0} actifs</span>
</div>
<p class="font-caption text-caption text-secondary">Supervision des formules souscrites par les professionnels référencés</p>
</div>
<a class="px-sm py-xs rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-surface-container hover:text-primary transition-colors flex items-center gap-xs" href="/admin/subscriptions">
<span>Gérer les abonnements</span>
<span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-lg mt-md">
<div class="p-md rounded-xl bg-surface-container-low flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xxs">
<span class="font-label-md text-label-md text-on-surface font-bold">Actifs</span>
</div>
<div class="flex items-baseline gap-xxs my-xs">
<span class="font-headline-md text-headline-md text-on-surface">${vm.stats?.subscriptions_active || 0}</span>
<span class="font-body-sm text-body-sm text-secondary">abonnements</span>
</div>
</div>
</div>
<div class="p-md rounded-xl bg-surface-container-low flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xxs">
<span class="font-label-md text-label-md text-on-surface font-bold">En attente</span>
</div>
<div class="flex items-baseline gap-xxs my-xs">
<span class="font-headline-md text-headline-md text-on-surface">${vm.stats?.subscriptions_pending || 0}</span>
<span class="font-body-sm text-body-sm text-secondary">abonnements</span>
</div>
</div>
</div>
<div class="p-md rounded-xl bg-surface-container-low flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xxs">
<span class="font-label-md text-label-md text-on-surface font-bold">Expirés</span>
</div>
<div class="flex items-baseline gap-xxs my-xs">
<span class="font-headline-md text-headline-md text-on-surface">${vm.stats?.subscriptions_expired || 0}</span>
<span class="font-body-sm text-body-sm text-secondary">abonnements</span>
</div>
</div>
</div>
</div>
<div class="p-md rounded-xl bg-surface-container-high/40 flex flex-col justify-between">
<div>
<div class="flex items-center gap-xs text-primary font-label-md text-label-md font-bold mb-xs">
<span class="material-symbols-outlined text-base">shield_with_heart</span>
<span>Charte d'Éthique &amp; Neutralité</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
<strong>Plateforme 100% neutre :</strong> Les cotisations financent exclusivement l'infrastructure de vérification et les outils de gestion. Aucun pourcentage ni commission n'est prélevé sur les prestations effectuées entre clients et artisans.
            </p>
</div>
<div class="mt-md pt-xs flex items-center gap-xs font-caption text-caption text-secondary">
<span class="material-symbols-outlined text-sm text-primary">check_circle</span>
<span>Règlement Mobile Money &amp; Cartes supporté</span>
</div>
</div>
</div>

<div class="hidden flex flex-col items-center justify-center py-3xl bg-surface-container-lowest rounded-xl shadow-sm p-xl text-center" id="dashboard-empty-state">
<div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-secondary mb-md">
<span class="material-symbols-outlined text-3xl">query_stats</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface mb-xxs">Aucune donnée sur cette période</h3>
<p class="font-body-md text-body-md text-secondary max-w-md mb-lg">
      Aucune demande ni enregistrement d'artisan n'a été répertorié avec les filtres sélectionnés. Modifiez l'intervalle ou la zone géographique.
    </p>
<button class="px-md py-xs rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:bg-primary-container transition-all">
      Réinitialiser les filtres
    </button>
</div>

<div class="hidden flex flex-col items-center justify-center py-3xl bg-surface-container-lowest rounded-xl shadow-sm p-xl text-center" id="dashboard-error-state">
<div class="w-16 h-16 rounded-full bg-error-container flex items-center justify-center text-error mb-md">
<span class="material-symbols-outlined text-3xl">cloud_off</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface mb-xxs">Impossible de joindre le service d'analyse</h3>
<p class="font-body-md text-body-md text-secondary max-w-md mb-lg">
      L'API de télémétrie de Cotonou a renvoyé un code 503 temporaire. Le serveur d'agrégation effectue une reconnexion automatique.
    </p>
<button class="px-md py-xs rounded-lg bg-error text-on-error font-label-md text-label-md shadow-sm hover:opacity-90 transition-all flex items-center gap-xs">
<span class="material-symbols-outlined text-sm">refresh</span>
<span>Réessayer la synchronisation</span>
</button>
</div>
</div>
</main>`;
