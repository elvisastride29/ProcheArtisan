// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
${(vm.item) ? html`
<div class="space-y-4">
<div>
<a class="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-brand-700 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-2xs transition-colors group" href="/admin/artisans">
<i class="fa-solid fa-chevron-left text-[10px] text-slate-400 group-hover:-translate-x-0.5 transition-transform"></i>
<span>← Retour aux artisans</span>
</a>
</div>
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 sm:p-6">
<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
<div class="flex flex-col sm:flex-row items-start sm:items-center gap-5">
<div class="relative shrink-0 cursor-pointer" data-click="${vm.act(($event) => { vm.openPreview(vm.item.photo_url, 'Photo complète — ' + vm.item.display_name); })}">
${(vm.item.photo_url) ? html`
<img class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-2 ring-emerald-500/30 shadow-xs" alt="${vm.item.display_name}" src="${vm.url(vm.item.photo_url)}"/>
` : html`
<div class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-slate-100 text-slate-700 font-extrabold text-xl flex items-center justify-center ring-2 ring-emerald-500/30 shadow-xs">${vm.initialsOf()}</div>
`}
<span class="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full ring-2 ring-white${(vm.isOnline()) ? ' bg-emerald-500' : ''}${(!vm.isOnline()) ? ' bg-slate-300' : ''}" title="${vm.presenceLabel()}"></span>
${(vm.item.verification_status === 'verified') ? html`
<span class="absolute -bottom-1 -right-1 bg-brand-500 text-white p-1 rounded-lg text-xs shadow-xs" title="Artisan vérifié">
<i class="fa-solid fa-circle-check text-xs"></i>
</span>
` : ''}
</div>
<div class="space-y-1.5">
<div class="flex flex-wrap items-center gap-2.5">
<h2 class="text-xl sm:text-2xl font-extrabold text-dark-900 tracking-tight">${vm.item.display_name}</h2>
<span class="px-2.5 py-0.5 font-mono text-xs font-bold text-slate-500 bg-slate-100 rounded-md border border-slate-200">#ART-${vm.item.id}</span>
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
<span class="w-2 h-2 rounded-full bg-emerald-600"></span> ${vm.label(vm.item.verification_status)}
</span>
</div>
<p class="text-sm font-semibold text-slate-700 flex items-center gap-2">
<span>${vm.item.category?.name || 'Catégorie non renseignée'}</span>
</p>
<div class="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500">
<span class="flex items-center gap-1.5">
<i class="fa-solid fa-location-dot text-slate-400"></i>
<strong>${vm.city()}</strong>
</span>
<span class="flex items-center gap-1.5 text-amber-600 font-semibold">
<i class="fa-solid fa-star text-amber-500"></i> ${vm.item.rating_average} <span class="text-slate-500 font-normal">(${vm.item.reviews_count} avis clients)</span>
</span>
<span class="flex items-center gap-1.5">
<i class="fa-regular fa-calendar-check text-slate-400"></i> Inscrit le ${vm.inscribedOn()}
</span>
<span class="flex items-center gap-1.5 font-semibold${(vm.isOnline()) ? ' text-emerald-700' : ''}${(!vm.isOnline()) ? ' text-slate-500' : ''}">
<span class="w-2 h-2 rounded-full${(vm.isOnline()) ? ' bg-emerald-500' : ''}${(!vm.isOnline()) ? ' bg-slate-300' : ''}"></span>
${vm.presenceLabel()}
</span>
</div>
</div>
</div>
<div class="flex flex-wrap lg:flex-col xl:flex-row items-center gap-2 shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-100">
${(vm.item.verification_status === 'pending') ? html`
<input class="h-10 px-3 rounded-lg border border-slate-300 text-xs w-full xl:w-56" placeholder="Motif de refus (facultatif)" data-value="${vm.reason ?? ''}" data-input="${vm.act(($event) => { vm.reason = vm.typed(vm.reason, $event.target.value); })}"/>
<button class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 shadow-2xs" type="button" data-click="${vm.act(($event) => { vm.run('verify'); })}">
<i class="fa-solid fa-circle-check"></i>
<span>Valider</span>
</button>
<button class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 shadow-2xs" type="button" data-click="${vm.act(($event) => { vm.run('reject'); })}">
<i class="fa-solid fa-xmark"></i>
<span>Refuser</span>
</button>
` : ''}
${(vm.item.verification_status === 'verified') ? html`
<button class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 transition-colors shadow-2xs" type="button" data-click="${vm.act(($event) => { vm.confirmSuspend = true; })}">
<i class="fa-solid fa-ban text-rose-600"></i>
<span>Suspendre l'artisan</span>
</button>
` : ''}
${(vm.item.verification_status === 'rejected') ? html`
<button class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-brand-600 rounded-lg" type="button" data-click="${vm.act(($event) => { vm.run('reopen'); })}">Remettre en attente</button>
` : ''}
${(vm.item.verification_status === 'suspended') ? html`
<button class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-brand-600 rounded-lg" type="button" data-click="${vm.act(($event) => { vm.run('restore'); })}">Réactiver</button>
` : ''}
${(vm.error) ? html`
<p class="text-rose-700 text-xs w-full">${vm.error}</p>
` : ''}
</div>
</div>
</div>
</div>
<div class="border-b border-slate-200 bg-white rounded-xl shadow-2xs px-2 sm:px-4 overflow-x-auto select-none">
<nav class="flex space-x-1 sm:space-x-4 min-w-max text-xs font-semibold">
<button class=" ${vm.tabClass('overview')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'overview'; })}">
<i class="fa-solid fa-layer-group text-brand-600"></i> Vue d’ensemble
</button>
<button class=" ${vm.tabClass('profile')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'profile'; })}">
<i class="fa-solid fa-id-card text-slate-400"></i> Profil professionnel
</button>
<button class=" ${vm.tabClass('services')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'services'; })}">
<i class="fa-solid fa-screwdriver-wrench text-slate-400"></i> Services
<span class="px-1.5 py-0.2 text-[10px] rounded-full bg-slate-100 text-slate-600">${vm.item.services?.length || 0}</span>
</button>
<button class=" ${vm.tabClass('achievements')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'achievements'; })}">
<i class="fa-regular fa-image text-slate-400"></i> Réalisations
<span class="px-1.5 py-0.2 text-[10px] rounded-full bg-slate-100 text-slate-600">${vm.item.achievements?.length || 0}</span>
</button>
<button class=" ${vm.tabClass('zones')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'zones'; })}">
<i class="fa-solid fa-map-location-dot text-slate-400"></i> Zones (${vm.item.locations?.length || 0})
</button>
</nav>
</div>

${(vm.tab === 'overview') ? html`
<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
<div class="lg:col-span-2 space-y-6">
<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
<div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
<div class="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-1">Services actifs</div>
<div class="text-2xl font-extrabold text-dark-900">${vm.activeServicesCount()}</div>
<div class="text-[11px] text-brand-700 font-medium mt-0.5">${vm.item.category?.name || '—'}</div>
</div>
<div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
<div class="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-1">Réalisations</div>
<div class="text-2xl font-extrabold text-dark-900">${vm.item.achievements?.length || 0}</div>
<div class="text-[11px] text-emerald-700 font-medium mt-0.5">Galerie professionnelle</div>
</div>
<div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
<div class="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-1">Demandes totales</div>
<div class="text-2xl font-extrabold text-dark-900">${vm.requests.length}</div>
<div class="text-[11px] text-slate-500 mt-0.5">${vm.completedCount()} terminées</div>
</div>
<div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
<div class="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-1">Note moyenne</div>
<div class="text-2xl font-extrabold text-amber-600 flex items-center gap-1">${vm.item.rating_average} <i class="fa-solid fa-star text-xs"></i></div>
<div class="text-[11px] text-slate-500 mt-0.5">${vm.item.reviews_count} avis</div>
</div>
</div>
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-3">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<h3 class="font-bold text-dark-900 text-sm flex items-center gap-2">
<i class="fa-solid fa-clipboard-check text-brand-600"></i> Dernières demandes (${vm.requests.length})
</h3>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left text-xs">
<thead>
<tr class="text-slate-400 font-bold border-b border-slate-100 text-[11px]">
<th class="pb-2 font-medium">RÉFÉRENCE</th>
<th class="pb-2 font-medium">CLIENT</th>
<th class="pb-2 font-medium">PRESTATION</th>
<th class="pb-2 font-medium">DATE</th>
<th class="pb-2 font-medium text-right">STATUT</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-100 font-medium">
${vm.each(vm.requests.slice(0, 8)).length ? vm.each(vm.requests.slice(0, 8)).map((r, $index) => html`
<tr>
<td class="py-2.5 font-mono text-slate-500">
<a class="hover:text-brand-700" href="/admin/requests/${r.id}">#DEM-${r.id}</a>
</td>
<td class="py-2.5 text-dark-900">${r.client_name_snapshot || 'Client'} <span class="text-[10px] text-slate-400">(${r.city})</span></td>
<td class="py-2.5 text-slate-700">${r.service?.name || r.title}</td>
<td class="py-2.5 text-slate-500">${vm.date(r.created_at, 'd MMM y')}</td>
<td class="py-2.5 text-right">
<span class="px-2 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-700 rounded-full">${vm.requestLabel(r.status)}</span>
</td>
</tr>
`) : html`
<tr><td class="py-3 text-slate-500" colspan="5">Aucune demande pour cet artisan.</td></tr>
`}
</tbody>
</table>
</div>
</div>
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<div>
<h3 class="font-bold text-dark-900 text-sm flex items-center gap-2">
<i class="fa-solid fa-star text-amber-500"></i> Évaluations &amp; Retours d'expérience
</h3>
<span class="text-xs text-slate-500">${vm.item.rating_average} / 5 sur ${vm.item.reviews_count} avis</span>
</div>
</div>
<div class="space-y-3">
${vm.each(vm.reviews.slice(0, 4)).length ? vm.each(vm.reviews.slice(0, 4)).map((r, $index) => html`
<div class="p-3 bg-slate-50 rounded-lg border border-slate-100 text-xs space-y-1.5">
<div class="flex items-center justify-between">
<div class="flex items-center gap-2">
<span class="font-bold text-dark-900">${r.author_name || 'Client'}</span>
</div>
<div class="flex items-center text-amber-500 text-[11px]">
${vm.each(vm.stars(r.rating)).map((s, $index) => html`
<i class="fa-solid fa-star"></i>
`)}
<span class="text-slate-400 text-[10px] ml-1.5">${vm.date(r.created_at, 'd MMM y')}</span>
</div>
</div>
<p class="text-slate-600 italic">${r.comment || 'Aucun commentaire.'}</p>
</div>
`) : html`
<p class="text-xs text-slate-500">Aucun avis pour le moment.</p>
`}
</div>
</div>
</div>
<div class="space-y-6">
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-3.5">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<h3 class="font-bold text-dark-900 text-sm flex items-center gap-2">
<i class="fa-solid fa-file-shield text-brand-600"></i> Contrôle &amp; Conformité
</h3>
${(vm.item.completeness.is_ready_for_validation) ? html`
<span class="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded-full">Dossier complet</span>
` : html`
<span class="px-2 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 rounded-full">Dossier incomplet</span>
`}
</div>
<ul class="space-y-2.5 text-xs">
<li class="flex items-start justify-between gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
<div class="font-bold text-dark-900">Catégorie professionnelle</div>
${(vm.item.completeness.has_category) ? html`
<span class="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">Renseignée</span>
` : html`
<span class="text-[10px] font-semibold text-slate-600 bg-slate-200 px-1.5 py-0.5 rounded">Manquante</span>
`}
</li>
<li class="flex items-start justify-between gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
<div class="font-bold text-dark-900">Service actif</div>
${(vm.item.completeness.has_active_service) ? html`
<span class="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">Oui</span>
` : html`
<span class="text-[10px] font-semibold text-slate-600 bg-slate-200 px-1.5 py-0.5 rounded">Non</span>
`}
</li>
<li class="flex items-start justify-between gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
<div class="font-bold text-dark-900">Zone principale</div>
${(vm.item.completeness.has_primary_location) ? html`
<span class="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">Oui</span>
` : html`
<span class="text-[10px] font-semibold text-slate-600 bg-slate-200 px-1.5 py-0.5 rounded">Non</span>
`}
</li>
</ul>
</div>
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-3">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<h3 class="font-bold text-dark-900 text-sm flex items-center gap-2">
<i class="fa-solid fa-credit-card text-brand-600"></i> Abonnement
</h3>
</div>
${(vm.subscription) ? html`
<div class="p-3 bg-brand-50/50 rounded-lg border border-brand-200/60 space-y-1.5 text-xs">
<div class="flex items-center justify-between">
<span class="text-slate-500">Formule :</span>
<span class="font-bold text-dark-900">${vm.subscription.plan?.name || '—'}</span>
</div>
<div class="flex items-center justify-between">
<span class="text-slate-500">Statut :</span>
<span class="font-bold text-brand-800">${vm.subscription.status}</span>
</div>
<div class="flex items-center justify-between">
<span class="text-slate-500">Échéance :</span>
<span class="font-semibold text-dark-900">${vm.date(vm.subscription.ends_at, 'd MMMM y')}</span>
</div>
</div>
<a class="block text-xs text-brand-600 font-semibold hover:text-brand-800 text-center pt-1" href="/admin/subscriptions">Voir les abonnements →</a>
` : html`
<p class="text-xs text-slate-500">Aucun abonnement enregistré.</p>
`}
</div>
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-3">
<h3 class="font-bold text-dark-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
<i class="fa-solid fa-user-lock text-brand-600"></i> Compte utilisateur
</h3>
<div class="space-y-1.5 text-xs">
<div class="flex justify-between py-1 border-b border-slate-50">
<span class="text-slate-400">ID utilisateur :</span>
<span class="font-mono font-bold text-dark-900">#USR-${vm.item.user?.id || '—'}</span>
</div>
<div class="flex justify-between py-1 border-b border-slate-50">
<span class="text-slate-400">E-mail :</span>
<span class="font-semibold text-dark-900">${vm.item.user?.email || '—'}</span>
</div>
<div class="flex justify-between py-1">
<span class="text-slate-400">Téléphone :</span>
<span class="font-mono text-dark-900">${vm.item.contact_phone || vm.item.user?.phone || '—'}</span>
</div>
</div>
</div>
</div>
</div>
` : ''}

${(vm.tab === 'profile') ? html`
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<h3 class="font-bold text-dark-900 text-sm flex items-center gap-2">
<i class="fa-solid fa-address-card text-brand-600"></i> Profil professionnel
</h3>
<a class="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1" href="/artisans/${vm.item.id}" target="_blank">
Voir profil public <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
</a>
</div>
<p class="text-xs text-slate-600 leading-relaxed">${vm.item.description || 'Aucune description professionnelle renseignée.'}</p>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
<button class="text-left rounded-lg border border-slate-200 overflow-hidden bg-slate-50 hover:border-brand-300" type="button" ${(!vm.item.photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(vm.item.photo_url, 'Photo complète — ' + vm.item.display_name); })}">
<div class="px-2.5 py-2 text-[10px] uppercase font-bold text-slate-500 tracking-wider">Photo complète</div>
${(vm.item.photo_url) ? html`
<img class="w-full h-40 object-cover" src="${vm.url(vm.item.photo_url)}" alt="${vm.item.display_name}"/>
` : html`
<div class="h-24 flex items-center justify-center text-xs text-slate-400">Non fournie</div>
`}
</button>
<button class="text-left rounded-lg border border-slate-200 overflow-hidden bg-slate-50 hover:border-brand-300" type="button" ${(!vm.item.cip_photo_url) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openPreview(vm.item.cip_photo_url, 'Carte CIP — ' + vm.item.display_name); })}">
<div class="px-2.5 py-2 text-[10px] uppercase font-bold text-slate-500 tracking-wider">Carte CIP</div>
${(vm.item.cip_photo_url) ? html`
<img class="w-full h-40 object-cover" src="${vm.url(vm.item.cip_photo_url)}" alt="Carte CIP"/>
` : html`
<div class="h-24 flex items-center justify-center text-xs text-rose-500 font-semibold">CIP manquante</div>
`}
</button>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
<div class="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
<span class="text-slate-400 font-medium block text-[10px] uppercase">Expérience</span>
<span class="font-bold text-dark-900">${vm.item.years_of_experience != null ? vm.item.years_of_experience + ' ans' : '—'}</span>
</div>
<div class="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
<span class="text-slate-400 font-medium block text-[10px] uppercase">Téléphone professionnel</span>
<span class="font-mono font-bold text-dark-900">${vm.item.contact_phone || vm.item.user?.phone || '—'}</span>
</div>
<div class="p-2.5 bg-slate-50 rounded-lg border border-slate-100 sm:col-span-2">
<span class="text-slate-400 font-medium block text-[10px] uppercase">E-mail</span>
<span class="font-bold text-dark-900">${vm.item.user?.email || '—'}</span>
</div>
<div class="p-2.5 bg-slate-50 rounded-lg border border-slate-100 sm:col-span-2">
<span class="text-slate-400 font-medium block text-[10px] uppercase">Adresse / zone principale</span>
<span class="font-semibold text-dark-900">${vm.primaryLocation()}</span>
</div>
${(vm.item.specialties?.length) ? html`
<div class="p-2.5 bg-slate-50 rounded-lg border border-slate-100 sm:col-span-2">
<span class="text-slate-400 font-medium block text-[10px] uppercase mb-1">Spécialités</span>
<div class="flex flex-wrap gap-1.5">
${vm.each(vm.item.specialties).map((s, $index) => html`
<span class="px-2 py-0.5 bg-white text-slate-700 rounded text-[11px] border border-slate-200">${s}</span>
`)}
</div>
</div>
` : ''}
</div>
</div>
` : ''}

${(vm.tab === 'services') ? html`
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-3">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<h3 class="font-bold text-dark-900 text-sm flex items-center gap-2">
<i class="fa-solid fa-wrench text-brand-600"></i> Services déclarés (${vm.item.services?.length || 0})
</h3>
</div>
<div class="divide-y divide-slate-100 text-xs">
${vm.each(vm.item.services).length ? vm.each(vm.item.services).map((s, $index) => html`
<div class="py-2.5 flex items-center justify-between gap-3">
<div class="font-bold text-dark-900">${s.service.name}</div>
${(s.is_active) ? html`
<span class="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">En ligne</span>
` : html`
<span class="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">Inactif</span>
`}
</div>
`) : html`
<p class="py-2.5 text-slate-500">Aucun service déclaré.</p>
`}
</div>
</div>
` : ''}

${(vm.tab === 'achievements') ? html`
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-3">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<h3 class="font-bold text-dark-900 text-sm flex items-center gap-2">
<i class="fa-regular fa-images text-brand-600"></i> Réalisations (${vm.item.achievements?.length || 0})
</h3>
</div>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
${vm.each(vm.item.achievements).length ? vm.each(vm.item.achievements).map((a, $index) => html`
<div class="group border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
<div class="h-28 overflow-hidden relative">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="${a.title}" src="${vm.url(a.image_url)}"/>
${(a.service?.name) ? html`
<span class="absolute top-1.5 right-1.5 bg-dark-900/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded backdrop-blur-xs">${a.service?.name}</span>
` : ''}
</div>
<div class="p-2.5">
<div class="font-bold text-dark-900 text-xs truncate">${a.title}</div>
<div class="text-[10px] text-slate-500 flex items-center justify-between mt-1">
<span>${vm.date(a.completed_on, 'MMM y')}</span>
<span class="text-emerald-600 font-semibold">${a.publication_status}</span>
</div>
</div>
</div>
`) : html`
<p class="text-xs text-slate-500 sm:col-span-3">Aucune réalisation publiée.</p>
`}
</div>
</div>
` : ''}

${(vm.tab === 'zones') ? html`
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-3">
<h3 class="font-bold text-dark-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
<i class="fa-solid fa-map-pin text-brand-600"></i> Périmètre d'intervention
</h3>
<div class="text-xs space-y-2">
<div>
<span class="text-slate-500 block text-[11px] mb-1 font-semibold">Zone principale :</span>
<span class="inline-block px-2.5 py-1 bg-brand-50 text-brand-800 rounded-md font-bold border border-brand-200">${vm.primaryLocation()}</span>
</div>
${(vm.secondaryLocations().length) ? html`
<div>
<span class="text-slate-500 block text-[11px] mb-1 font-semibold">Zones secondaires :</span>
<div class="flex flex-wrap gap-1.5">
${vm.each(vm.secondaryLocations()).map((loc, $index) => html`
<span class="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[11px]">${loc.city}${loc.district ? ' · ' + loc.district : ''}</span>
`)}
</div>
</div>
` : ''}
</div>
</div>
` : ''}

${(vm.confirmSuspend) ? html`
<div class="fixed inset-0 z-50 overflow-y-auto bg-dark-900/60 backdrop-blur-xs flex items-center justify-center p-4">
<div class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-5">
<div class="flex items-start gap-4">
<div class="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
<i class="fa-solid fa-triangle-exclamation text-lg"></i>
</div>
<div class="space-y-1">
<h3 class="text-base font-bold text-dark-900">Suspendre l'accès de l'artisan ${vm.item.display_name} ?</h3>
<p class="text-xs text-slate-500 leading-relaxed">Cette action masquera la fiche publique et bloquera la réception de nouvelles demandes.</p>
</div>
</div>
<div class="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
<button class="px-4 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50" type="button" data-click="${vm.act(($event) => { vm.confirmSuspend = false; })}">Annuler</button>
<button class="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg" type="button" data-click="${vm.act(($event) => { vm.run('suspend'); })}">Confirmer la suspension</button>
</div>
</div>
</div>
` : ''}
${(vm.previewUrl) ? html`
<div class="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4" data-click="${vm.act(($event) => { vm.closePreview(); })}">
<div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden" data-click="${vm.act(($event) => { $event.stopPropagation(); })}">
<div class="flex items-center justify-between px-4 py-3 border-b border-slate-200">
<h3 class="text-sm font-bold text-dark-900">${vm.previewTitle}</h3>
<button class="p-1.5 rounded hover:bg-slate-100 text-slate-500" type="button" data-click="${vm.act(($event) => { vm.closePreview(); })}"><i class="fa-solid fa-xmark"></i></button>
</div>
<img class="w-full max-h-[75vh] object-contain bg-slate-50" src="${vm.url(vm.previewUrl)}" alt="${vm.previewTitle}"/>
</div>
</div>
` : ''}
` : (vm.error) ? html`
<p class="p-lg text-error">${vm.error}</p>
` : html`
<p class="p-lg text-secondary">Chargement…</p>
`}
</main>
`;
