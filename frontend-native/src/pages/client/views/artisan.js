// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full max-w-7xl mx-auto gap-lg mt-lg">
${(vm.artisan) ? html`

<div class="flex flex-wrap items-center justify-between gap-2 text-xs text-secondary">
<div class="flex items-center gap-1.5">
<span class="material-symbols-outlined text-[16px] text-slate-400">verified</span>
<span>Profil vérifié et certifié conforme par la commission ProcheArtisan</span>
</div>
<div class="flex items-center gap-1 font-mono text-[11px] text-slate-400 bg-surface-container-lowest px-2.5 py-1 rounded-md border border-outline-variant/30">
<span>Réf :</span>
<span class="font-semibold text-slate-700">ART-${vm.artisan.id}</span>
</div>
</div>

<section class="bg-surface-container-lowest rounded-xl p-5 sm:p-6 lg:p-7 border border-outline-variant/30/80 shadow-xs">
<div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
<div class="flex flex-col sm:flex-row items-start sm:items-center gap-5 w-full lg:w-auto">

<div class="relative shrink-0">
<img class="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl object-cover ring-1 ring-slate-200 shadow-xs" alt="${vm.artisan.display_name}" src="${vm.url(vm.artisan.photo_url || 'assets/logo.svg')}">
<span class="absolute -bottom-1 -right-1 flex items-center justify-center p-1 bg-surface-container-lowest rounded-full shadow-xs" title="${vm.artisan.presence_label || 'Hors ligne'}">
<span class="w-3.5 h-3.5 rounded-full ring-2 ring-white${(vm.artisan.is_online) ? ' bg-[#0d8a58]' : ''}${(!vm.artisan.is_online) ? ' bg-slate-300' : ''}">
</span>
</span>
</div>

<div class="space-y-1.5 flex-1">
<div class="flex flex-wrap items-center gap-2">
<h1 class="text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface tracking-tight">${vm.artisan.display_name}</h1>
${(vm.artisan.is_verified) ? html`
<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#e8f7f0] text-[#0d8a58] text-xs font-semibold">
<span class="material-symbols-outlined text-[15px]" style="font-variation-settings: 'FILL' 1;">verified</span>
<span>Artisan vérifié</span>
</span>
` : ''}
<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">${vm.artisan.years_of_experience ? vm.artisan.years_of_experience + ' ans d\'expérience' : 'Artisan vérifié'}</span>
<span class="px-2 py-0.5 rounded-md text-xs font-semibold${(vm.artisan.is_online) ? ' bg-emerald-50' : ''}${(vm.artisan.is_online) ? ' text-emerald-700' : ''}${(!vm.artisan.is_online) ? ' bg-slate-100' : ''}${(!vm.artisan.is_online) ? ' text-secondary' : ''}">${vm.artisan.presence_label || 'Hors ligne'}</span>
</div>
<p class="text-sm sm:text-base font-semibold text-slate-700">${vm.artisan.category?.name}</p>
<div class="flex flex-wrap items-center gap-y-1 gap-x-3 pt-1 text-xs sm:text-sm">

<div class="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60 text-amber-700">
<span class="material-symbols-outlined text-[16px] text-amber-500" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-bold">${vm.artisan.rating_average}</span>
<span class="text-amber-600 text-xs">(${vm.artisan.reviews_count} avis certifiés)</span>
</div>
<span class="text-slate-300">•</span>

<div class="flex items-center gap-1 text-slate-600">
<span class="material-symbols-outlined text-[18px] text-[#0d8a58]">location_on</span>
<span class="font-semibold text-slate-800">${vm.locationLabel()}</span>
<span class="text-slate-400 text-xs">Zone d’intervention</span>
</div>
</div>
</div>
</div>

<div class="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full lg:w-auto shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
${((tel) => (tel ? html`
<a class="h-10 px-4 rounded-lg border border-outline-variant/30 bg-surface-container-lowest hover:bg-slate-50 text-slate-700 transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold flex-1 sm:flex-initial" href="${vm.url(tel)}">
<span class="material-symbols-outlined text-[18px]">call</span>
<span>Appeler</span>
</a>
` : ''))(vm.phoneHref())}
<a class="h-10 px-5 rounded-lg bg-[#0d8a58] hover:bg-[#0a7047] text-white transition-colors flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold shadow-xs flex-1 sm:flex-initial" href="#" data-click="${vm.act(($event) => { vm.ask(); $event.preventDefault(); })}">
<span class="material-symbols-outlined text-[18px]">handyman</span>
<span>Demander une prestation</span>
</a>
</div>
</div>
</section>

<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
<div class="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/30/80 shadow-xs flex items-center gap-3.5">
<div class="w-10 h-10 rounded-lg bg-[#e8f7f0] text-[#0d8a58] flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[22px]" style="font-variation-settings: 'FILL' 1;">shield_person</span>
</div>
<div class="min-w-0">
<h4 class="text-sm font-bold text-on-surface leading-snug">Profil vérifié</h4>
<p class="text-xs text-secondary truncate">Identité &amp; registre contrôlés</p>
</div>
</div>
<div class="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/30/80 shadow-xs flex items-center gap-3.5">
<div class="w-10 h-10 rounded-lg bg-[#e8f7f0] text-[#0d8a58] flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[22px]">design_services</span>
</div>
<div class="min-w-0">
<h4 class="text-sm font-bold text-on-surface leading-snug">${(vm.artisan.services || []).length} services renseignés</h4>
<p class="text-xs text-secondary truncate">Prestations avec devis clair</p>
</div>
</div>
<div class="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/30/80 shadow-xs flex items-center gap-3.5">
<div class="w-10 h-10 rounded-lg bg-[#e8f7f0] text-[#0d8a58] flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[22px]" style="font-variation-settings: 'FILL' 1;">recommend</span>
</div>
<div class="min-w-0">
<h4 class="text-sm font-bold text-on-surface leading-snug">Avis clients certifiés</h4>
<p class="text-xs text-secondary truncate">Évaluations post-chantier réels</p>
</div>
</div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

<div class="lg:col-span-8 space-y-6">

<section class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30/80 shadow-xs space-y-4">
<div class="flex items-center gap-2 pb-2 border-b border-slate-100">
<span class="material-symbols-outlined text-[#0d8a58] text-[22px]">badge</span>
<h2 class="text-base sm:text-lg font-bold text-on-surface">À propos de l'artisan</h2>
</div>
<p class="text-sm sm:text-base text-slate-600 leading-relaxed">
${vm.artisan.description || 'Artisan vérifié disponible pour vos interventions.'}
</p>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
<div class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700">
<span class="material-symbols-outlined text-[#0d8a58] text-[18px]">verified_user</span>
<span>Ponctualité garantie</span>
</div>
<div class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700">
<span class="material-symbols-outlined text-[#0d8a58] text-[18px]">inventory_2</span>
<span>Outillage professionnel</span>
</div>
<div class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700">
<span class="material-symbols-outlined text-[#0d8a58] text-[18px]">receipt_long</span>
<span>Sans surcoût caché</span>
</div>
</div>
</section>

<section class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30/80 shadow-xs space-y-4" id="prestations">
<div class="flex items-center justify-between pb-2 border-b border-slate-100">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-[#0d8a58] text-[22px]">build</span>
<h2 class="text-base sm:text-lg font-bold text-on-surface">Services proposés</h2>
</div>
<span class="text-xs text-slate-400 font-medium">${(vm.artisan.services || []).length} prestations vérifiées</span>
</div>
<div class="space-y-3">

${vm.each(vm.artisan.services).map((s, $index) => html`
${(s.is_active) ? html`
<div class="group p-4 rounded-xl border border-outline-variant/30 hover:border-[#0d8a58]/40 hover:bg-slate-50/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div class="flex items-start gap-3.5">
<div class="w-10 h-10 rounded-lg bg-[#e8f7f0] text-[#0d8a58] group-hover:bg-[#0d8a58] group-hover:text-white transition-colors flex items-center justify-center shrink-0 mt-0.5">
<span class="material-symbols-outlined text-[20px]">handyman</span>
</div>
<div>
<h3 class="text-sm sm:text-base font-bold text-on-surface">${s.service.name}</h3>
<p class="text-xs sm:text-sm text-secondary mt-0.5">${s.service.description}</p>
</div>
</div>
<button class="shrink-0 inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-lg bg-slate-100 group-hover:bg-[#0d8a58] text-slate-700 group-hover:text-white text-xs sm:text-sm font-semibold transition-colors" type="button" data-click="${vm.act(($event) => { vm.ask(); })}">
<span>Demander</span>
<span class="material-symbols-outlined text-[16px]">chevron_right</span>
</button>
</div>
` : ''}
`)}
</div>
</section>

<section class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30/80 shadow-xs space-y-4">
<div class="flex items-center gap-2 pb-2 border-b border-slate-100">
<span class="material-symbols-outlined text-[#0d8a58] text-[22px]">near_me</span>
<h2 class="text-base sm:text-lg font-bold text-on-surface">Zone d'intervention</h2>
</div>
<p class="text-xs sm:text-sm text-slate-600">
              Base d'activité : <strong class="text-on-surface">${vm.primaryCity() || 'À confirmer'}</strong>. Zones renseignées par l’artisan :
            </p>
<div class="flex flex-wrap gap-2">
${vm.each(vm.artisan.locations).length ? vm.each(vm.artisan.locations).map((l, $index) => html`
<span class="px-3 py-1 rounded-full text-xs font-semibold shadow-xs${(!l.is_primary) ? ' bg-slate-100' : ''}${(!l.is_primary) ? ' text-slate-700' : ''}${(l.is_primary) ? ' text-white' : ''}" style="background:${l.is_primary ? '#0d8a58' : undefined}">${l.city} ${l.district}</span>
`) : html`
<span class="px-3 py-1 rounded-full bg-[#0d8a58] text-white text-xs font-semibold shadow-xs">${vm.artisan.primary_location?.city} ${vm.artisan.primary_location?.district}</span>
`}
</div>
<div class="p-3.5 rounded-lg bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
<span class="material-symbols-outlined text-[#0d8a58] text-[20px] shrink-0 mt-0.5">info</span>
<p class="text-xs text-slate-600 leading-relaxed">
                L’heure précise et les frais de déplacement éventuels sont convenus directement avec l’artisan.
              </p>
</div>
</section>

<section class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30/80 shadow-xs space-y-4">
<div class="flex items-center justify-between pb-2 border-b border-slate-100">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-[#0d8a58] text-[22px]">photo_library</span>
<h2 class="text-base sm:text-lg font-bold text-on-surface">Quelques réalisations</h2>
</div>
<span class="text-xs text-slate-400 font-medium">Chantiers vérifiés</span>
</div>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">

${vm.each(vm.artisan.achievements).length ? vm.each(vm.artisan.achievements).map((ach, $index) => html`
<div class="group rounded-xl border border-outline-variant/30 overflow-hidden bg-slate-50 flex flex-col">
<div class="aspect-4/3 overflow-hidden relative">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="${ach.title}" src="${vm.url(ach.image_url)}">
</div>
<div class="p-3">
<h4 class="text-xs font-bold text-on-surface">${ach.title}</h4>
<p class="text-[11px] text-secondary mt-0.5">${ach.description}</p>
</div>
</div>
`) : html`
<p class="text-xs text-secondary col-span-full">Aucune réalisation publiée pour le moment.</p>
`}
</div>
</section>

<section class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30/80 shadow-xs space-y-6">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
<div class="flex items-center gap-4">
<div class="px-4 py-3 bg-[#e8f7f0] rounded-xl text-center">
<span class="text-2xl sm:text-3xl font-black text-[#0d8a58] leading-none block">${vm.artisan.rating_average}</span>
<div class="flex items-center justify-center text-amber-500 mt-1">
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
</div>
<div>
<h2 class="text-base sm:text-lg font-bold text-on-surface">Avis clients certifiés</h2>
<p class="text-xs sm:text-sm text-secondary">Basé sur ${vm.artisan.reviews_count} avis vérifiés après interventions réelles.</p>
</div>
</div>
<span class="inline-flex items-center gap-1 text-xs text-[#0d8a58] font-semibold bg-[#e8f7f0] px-2.5 py-1 rounded-md">
<span class="material-symbols-outlined text-[15px]">verified</span>
<span>Avis 100% vérifiés</span>
</span>
</div>

<div class="space-y-4 divide-y divide-slate-100">

${vm.each(vm.artisan.reviews).length ? vm.each(vm.artisan.reviews).map((rv, $index) => html`
<div class="pt-3 space-y-2">
<div class="flex items-center justify-between">
<div class="flex items-center gap-2.5">
<div class="w-8 h-8 rounded-full bg-emerald-100 text-[#0d8a58] font-bold text-xs flex items-center justify-center">${(rv.author_name || 'C').charAt(0)}</div>
<div>
<h4 class="text-xs sm:text-sm font-bold text-on-surface leading-tight">${rv.author_name || 'Client'}</h4>
</div>
</div>
<span class="text-xs text-slate-400">${vm.date(rv.created_at, 'd MMM y')}</span>
</div>
<p class="text-xs font-bold text-amber-600">${rv.rating} / 5</p>
${(rv.comment) ? html`
<p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${rv.comment}</p>
` : ''}
</div>
`) : html`
<p class="text-xs text-secondary pt-3">Aucun avis publié pour le moment.</p>
`}
</div>
</section>
</div>

<div class="lg:col-span-4 space-y-6 lg:sticky lg:top-20">

<div class="bg-surface-container-lowest rounded-xl p-5 border border-outline-variant/30/80 shadow-xs space-y-4">
<div class="flex items-center gap-3 pb-3 border-b border-slate-100">
<img class="w-12 h-12 rounded-lg object-cover ring-1 ring-slate-200" alt="${vm.artisan.display_name}" src="${vm.url(vm.artisan.photo_url || 'assets/logo.svg')}">
<div class="min-w-0">
<h4 class="text-sm font-bold text-on-surface truncate">${vm.artisan.display_name}</h4>
<p class="text-xs text-secondary truncate">${vm.artisan.category?.name}</p>
<div class="flex items-center gap-1 text-xs text-amber-600 font-semibold mt-0.5">
<span class="material-symbols-outlined text-[14px] text-amber-500" style="font-variation-settings: 'FILL' 1;">star</span>
<span>${vm.artisan.rating_average}</span>
<span class="text-slate-400 font-normal">(${vm.artisan.reviews_count} avis)</span>
</div>
</div>
</div>

<div class="p-2.5 rounded-lg bg-[#e8f7f0] flex items-center gap-2 text-xs font-semibold text-[#0d8a58]">
<span class="material-symbols-outlined text-[18px]" style="font-variation-settings: 'FILL' 1;">verified</span>
<span>Artisan certifié ProcheArtisan</span>
</div>

<div class="space-y-2">
<a class="h-10 w-full rounded-lg bg-[#0d8a58] hover:bg-[#0a7047] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-xs" href="#" data-click="${vm.act(($event) => { vm.ask(); $event.preventDefault(); })}">
<span class="material-symbols-outlined text-[18px]">add_task</span>
<span>Demander une prestation</span>
</a>
${((tel) => (tel ? html`
<a class="h-10 w-full rounded-lg border border-outline-variant/30 bg-surface-container-lowest hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2" href="${vm.url(tel)}">
<span class="material-symbols-outlined text-[18px]">call</span>
<span>Appeler l'artisan</span>
</a>
` : ''))(vm.phoneHref())}
</div>
<div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-secondary">
<span class="flex items-center gap-1 text-[#0d8a58] font-semibold">
<span class="material-symbols-outlined text-[14px]">schedule</span>
<span>Réponse en &lt; 2h</span>
</span>
<span>Devis sans engagement</span>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-5 border border-outline-variant/30/80 shadow-xs space-y-4">
<h4 class="text-xs font-bold uppercase tracking-wider text-on-surface flex items-center gap-2">
<span class="material-symbols-outlined text-[#0d8a58] text-[18px]">security</span>
<span>Garanties ProcheArtisan</span>
</h4>
<ul class="space-y-3.5 text-xs">
<li class="flex items-start gap-2.5">
<span class="material-symbols-outlined text-[#0d8a58] text-[18px] shrink-0 mt-0.5">verified</span>
<div>
<h5 class="font-bold text-slate-800">Devis transparent</h5>
<p class="text-secondary text-[11px]">Validation de tarif préalable sans surcoût impromptu.</p>
</div>
</li>
<li class="flex items-start gap-2.5">
<span class="material-symbols-outlined text-[#0d8a58] text-[18px] shrink-0 mt-0.5">badge</span>
<div>
<h5 class="font-bold text-slate-800">Vérification d'identité &amp; APDP</h5>
<p class="text-secondary text-[11px]">Documents légaux et antécédents contrôlés par l'équipe.</p>
</div>
</li>
<li class="flex items-start gap-2.5">
<span class="material-symbols-outlined text-[#0d8a58] text-[18px] shrink-0 mt-0.5">support_agent</span>
<div>
<h5 class="font-bold text-slate-800">Assistance client 6j/7</h5>
<p class="text-secondary text-[11px]">Équipe locale basée à Cotonou joignable par téléphone et WhatsApp.</p>
</div>
</li>
</ul>
</div>

<div class="bg-gradient-to-br from-emerald-50 to-teal-50/50 rounded-xl p-4 border border-emerald-100 space-y-2" id="contact-box">
<div class="flex items-center gap-2 text-xs font-bold text-[#0d8a58]">
<span class="material-symbols-outlined text-[18px]">headset_mic</span>
<span>Besoin d'aide ou urgence ?</span>
</div>
<p class="text-[11px] text-slate-600">
              Notre équipe d'assistance ProcheArtisan vous aide à planifier votre intervention plomberie sans frais de mise en relation.
            </p>
<div class="pt-1 flex items-center gap-2">
<a class="px-2.5 py-1 rounded-md bg-[#0d8a58] text-white text-xs font-semibold hover:bg-[#0a7047] transition-colors inline-flex items-center gap-1" href="/contact">
<span class="material-symbols-outlined text-[14px]">mail</span>
<span>Contacter l’équipe</span>
</a>
<span class="text-[11px] text-secondary">8h - 19h (Lun - Sam)</span>
</div>
</div>
</div>
</div>
` : (vm.error) ? html`
<section class="p-xl rounded-xl border border-error-container bg-surface-container-lowest text-center">
<h2 class="font-title text-on-surface">${vm.error}</h2>
<a class="inline-flex mt-md h-10 px-md items-center rounded-lg bg-primary text-on-primary font-label-md" href="/client/search">Retour à la recherche</a>
</section>
` : html`
<p class="p-8 text-secondary">Chargement du profil…</p>
`}
</div>
</main>`;
