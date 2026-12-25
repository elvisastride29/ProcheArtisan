// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 h-screen overflow-y-auto flex flex-col bg-surface min-w-0">
<header class="hidden sticky top-0 z-20 bg-surface-container-lowest/95 backdrop-blur-xl border-b border-surface-container px-6 lg:px-8 py-4 flex items-center justify-between shrink-0 shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
<div class="flex items-center gap-3">
<label class="lg:hidden flex items-center justify-center p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface cursor-pointer" for="sidebar-toggle">
<span class="material-symbols-outlined">menu</span>
</label>
<div class="flex items-center gap-3">
<h2 class="text-headline-sm font-headline-sm text-on-surface hidden sm:inline">Mes services</h2>
<div class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant">
<span class="material-symbols-outlined text-[16px]">verified</span>
<span class="text-label-sm font-label-sm">Profil vérifié</span>
</div>
</div>
</div>
<div class="flex items-center gap-4">
<a class="relative p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors flex items-center justify-center" href="#">
<span class="material-symbols-outlined text-[22px]">notifications</span>
<span class="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-error ring-2 ring-surface-container-lowest">
</span>
</a>
<div class="flex items-center gap-3 pl-2">
<div class="flex flex-col text-right hidden md:flex">
<span class="text-label-md font-label-md text-on-surface leading-tight">Jean K. Dossou</span>
<span class="text-caption font-caption text-on-surface-variant">Plomberie &amp; Sanitaire</span>
</div>
<img class="w-8 h-8 rounded-full object-cover" alt="Profile" src="https://lh3.googleusercontent.com/aida/AEtjO1VBj28j9SdeFPWTGUJu1gzUXW4V251DhhwS-sXvNOOwHiuOsjPRor32RaH37-rwEkogZfpVIebGagtQV1BjF1A7f9qvuvHdq7i7eN-DNYw6XybG3TNTCOLHgw4jg6xUmXXwn_jSI3XF7ME1BVZJ8KbXFks96S4WTe1tvYkC53Y6iLqZhEc9k8Sg86J_4ZxOkNIMky9LCNSe9tf4613ZlNnV64OD3NP_bNTM8PAhoGp6TFZUzsOJPyxESLQ">
</div>
</div>
</header>
<div class="flex-1 p-6 lg:p-8 flex flex-col gap-8 pb-16">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-container-lowest p-6 lg:p-8 rounded-xl shadow-sm">
<div class="flex flex-col gap-1.5">
<div class="flex items-center gap-3">
<h1 class="text-headline-md lg:text-headline-lg font-headline-md lg:font-headline-lg text-on-surface">Mes services</h1>
<span class="px-2.5 py-0.5 rounded-full text-caption font-caption bg-surface-container-high text-on-surface-variant font-medium">${vm.offers.length} prestations</span>
</div>
<p class="text-body-md font-body-md text-on-surface-variant max-w-2xl">Présentez clairement les prestations que vous proposez aux clients pour maximiser vos opportunités de devis.</p>
${(vm.quotaHint()) ? html`
<p class="text-caption font-caption text-on-surface-variant">${vm.quotaHint()}</p>
` : ''}
${(vm.atLimit()) ? html`
<p class="text-body-sm text-on-surface-variant">Quota atteint. <a class="text-primary font-semibold" href="/artisan/subscription">Passer en Premium</a> pour des services illimités.</p>
` : ''}
</div>
<div class="flex items-center gap-3 self-start sm:self-auto">
<button class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary transition-all shadow-sm hover:shadow active:scale-[0.99] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" type="button" ${(vm.atLimit()) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.openAdd(); })}">
<span class="material-symbols-outlined text-[20px]">add</span>
<span class="text-label-md font-label-md font-semibold">Ajouter un service</span>
</button>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
<div class="flex flex-col justify-between p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between mb-4">
<span class="text-label-md font-label-md text-on-surface-variant">Total des services</span>
<div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface">
<span class="material-symbols-outlined text-[22px]">home_repair_service</span>
</div>
</div>
<div class="flex items-baseline gap-2">
<span class="text-display font-display text-on-surface leading-none">${vm.offers.length}</span>
<span class="text-caption font-caption text-on-surface-variant">enregistrés</span>
</div>
<div class="mt-4 pt-3 flex items-center gap-2 text-caption font-caption text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-lg">
<span class="material-symbols-outlined text-[16px] text-tertiary">category</span>
<span>Répartis sur ${vm.offers.length} prestation(s)</span>
</div>
</div>
<div class="flex flex-col justify-between p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between mb-4">
<span class="text-label-md font-label-md text-on-surface-variant">Services actifs</span>
<div class="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant">
<span class="material-symbols-outlined text-[22px]">check_circle</span>
</div>
</div>
<div class="flex items-baseline gap-2">
<span class="text-display font-display text-primary leading-none">${vm.activeCount()}</span>
<span class="text-caption font-caption text-on-surface-variant">visibles en ligne</span>
</div>
<div class="mt-4 pt-3 flex items-center gap-2 text-caption font-caption text-on-primary-fixed-variant bg-primary-fixed/40 px-3 py-1.5 rounded-lg">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse">
</span>
<span>Consultables en direct par les clients</span>
</div>
</div>
<div class="flex flex-col justify-between p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between mb-4">
<span class="text-label-md font-label-md text-on-surface-variant">Services inactifs</span>
<div class="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary">
<span class="material-symbols-outlined text-[22px]">pause_circle</span>
</div>
</div>
<div class="flex items-baseline gap-2">
<span class="text-display font-display text-secondary leading-none">${vm.inactiveCount()}</span>
<span class="text-caption font-caption text-on-surface-variant">en pause temporaire</span>
</div>
<div class="mt-4 pt-3 flex items-center gap-2 text-caption font-caption text-on-surface-variant bg-surface-container-high px-3 py-1.5 rounded-lg">
<span class="material-symbols-outlined text-[16px]">visibility_off</span>
<span>Masqué dans les résultats de recherche</span>
</div>
</div>
</div>
<div class="flex items-center gap-3 px-4 py-3 rounded-lg bg-surface-container-low text-on-surface-variant">
<span class="material-symbols-outlined text-[20px] text-primary">info</span>
<span class="text-body-sm font-body-sm">Les services avec le statut <strong class="font-semibold text-primary">Actif</strong> sont immédiatement proposés aux particuliers de votre zone lors d'une recherche d'artisan ou de demande de devis instantané.</span>
</div>
<div class="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-lowest shadow-sm">
<div class="relative flex-1 min-w-[260px]">
<span class="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-on-surface-variant">search</span>
<input class="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface text-on-surface placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest transition-all text-body-md font-body-md outline-none focus:ring-2 focus:ring-primary/20" id="service-search" name="service_q" placeholder="Rechercher un service par titre ou mot-clé..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); })}">
</div>
<div class="flex flex-wrap items-center gap-3">
<div class="relative min-w-[170px]">
<select class="w-full appearance-none pl-3 pr-9 py-2.5 rounded-lg bg-surface text-on-surface text-label-md font-label-md cursor-pointer outline-none focus:ring-2 focus:ring-primary/20">
<option value="">Toutes les catégories</option>
<option value="plomberie">Plomberie sanitaire</option>
<option value="depannage">Dépannage &amp; Tuyauterie</option>
<option value="installation">Installation d'équipements</option>
<option value="renovation">Travaux &amp; Rénovation</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant pointer-events-none">expand_more</span>
</div>
<div class="flex items-center p-1 rounded-lg bg-surface">
<button class="px-3 py-1.5 rounded text-label-sm${(vm.status === '') ? ' bg-surface-container-lowest' : ''}${(vm.status === '') ? ' font-semibold' : ''}" type="button" data-click="${vm.act(($event) => { vm.status = ''; })}">Tous</button>
<button class="px-3 py-1.5 rounded text-label-sm${(vm.status === 'active') ? ' bg-surface-container-lowest' : ''}" type="button" data-click="${vm.act(($event) => { vm.status = 'active'; })}">Actifs (${vm.activeCount()})</button>
<button class="px-3 py-1.5 rounded text-label-sm${(vm.status === 'inactive') ? ' bg-surface-container-lowest' : ''}" type="button" data-click="${vm.act(($event) => { vm.status = 'inactive'; })}">Inactifs (${vm.inactiveCount()})</button>
</div>
<div class="relative min-w-[150px]">
<select class="w-full appearance-none pl-3 pr-9 py-2.5 rounded-lg bg-surface text-on-surface text-label-md font-label-md cursor-pointer outline-none focus:ring-2 focus:ring-primary/20">
<option value="recent">Plus récent</option>
<option value="ancien">Plus ancien</option>
<option value="az">Nom : A à Z</option>
<option value="demandes">Plus demandés</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant pointer-events-none">sort</span>
</div>
</div>
</div>
<div class="flex flex-col gap-4">
${(vm.error) ? html` <p class="text-sm text-error">${vm.error}</p> ` : ''}
${(vm.showAdd) ? html`
<div class="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col sm:flex-row gap-3 items-end">
<select class="flex-1 h-11 px-sm rounded-lg" name="new_service" data-value="${vm.selected ?? ''}" data-change="${vm.act(($event) => { vm.selected = vm.typed(vm.selected, $event.target.value); })}">
<option value="${0}">Choisir un service du catalogue</option>
${vm.each(vm.available()).map((s, $index) => html` <option value="${s.id}">${s.name}</option> `)}
</select>
<button class="h-11 px-5 rounded-lg bg-primary text-on-primary font-semibold" type="button" data-click="${vm.act(($event) => { vm.add(); })}">Ajouter</button>
<button class="h-11 px-4 rounded-lg border" type="button" data-click="${vm.act(($event) => { vm.showAdd = false; })}">Fermer</button>
</div>
` : ''}
${vm.each(vm.filtered()).length ? vm.each(vm.filtered()).map((o, $index) => html`
<div class="flex flex-col lg:flex-row lg:items-center justify-between p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all gap-6">
<div class="flex items-start gap-4 min-w-0">
<div class="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant shrink-0 mt-0.5">
<span class="material-symbols-outlined text-[26px]">home_repair_service</span>
</div>
<div class="flex flex-col gap-1.5 min-w-0">
<div class="flex flex-wrap items-center gap-2.5">
<h3 class="text-title font-title text-on-surface leading-tight">${o.service.name}</h3>
${(o.is_active) ? html`
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-caption font-caption bg-primary-fixed text-on-primary-fixed-variant font-semibold">Actif</span>
` : html`
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-caption font-caption bg-surface-container-high">Inactif</span>
`}
</div>
<p class="text-body-md font-body-md text-on-surface-variant line-clamp-2">${o.service.description || 'Prestation visible selon le statut.'}</p>
</div>
</div>
<div class="flex items-center justify-end gap-2 shrink-0">
<label class="relative inline-flex items-center cursor-pointer mr-2">
<input class="sr-only peer" type="checkbox" ${(o.is_active) ? html`checked` : ''} data-change="${vm.act(($event) => { vm.toggle(o); })}">
<div class="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
<span class="ml-2 text-label-sm hidden xl:inline">${o.is_active ? 'En ligne' : 'Masqué'}</span>
</label>
</div>
</div>
`) : html`
<p class="p-6 rounded-xl bg-surface-container-lowest text-on-surface-variant">Aucun service pour le moment. Ajoutez une prestation du catalogue.</p>
`}
<div class="flex flex-col sm:flex-row items-start gap-4 p-6 rounded-xl bg-surface-container-low border-0 shadow-xs">
<div class="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined text-[24px]">verified_user</span>
</div>
<div class="flex flex-col gap-1">
<h4 class="text-label-md font-label-md text-on-surface font-semibold">Principe de conservation historique</h4>
<p class="text-body-sm font-body-sm text-on-surface-variant leading-relaxed">La désactivation ou la suppression d'un service ne supprime jamais l'historique de vos demandes antérieures déjà associées à ce service. Vos clients déjà en cours d'échange conservent leurs devis, échanges et détails en toute transparence.</p>
</div>
</div>
<div class="p-4 rounded-xl bg-surface-container-lowest shadow-sm">
<details class="group">
<summary class="flex items-center justify-between cursor-pointer list-none py-1 text-label-sm font-label-sm text-on-surface-variant hover:text-primary">
<span class="flex items-center gap-2">
<span class="material-symbols-outlined text-[18px]">view_quilt</span>Aperçu de l'état vide &amp; guide de démarrage pour un nouvel artisan</span>
<span class="material-symbols-outlined text-[18px] transition-transform group-open:rotate-180">expand_more</span>
</summary>
<div class="mt-6 p-8 rounded-xl bg-surface-container-low flex flex-col items-center text-center max-w-xl mx-auto">
<div class="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant mb-4">
<span class="material-symbols-outlined text-[32px]">handyman</span>
</div>
<h4 class="text-headline-sm font-headline-sm text-on-surface mb-2">Aucun service configuré pour le moment</h4>
<p class="text-body-md font-body-md text-on-surface-variant mb-6">Ajoutez vos prestations de référence avec leurs descriptions détaillées. Les particuliers de votre secteur géographique pourront ainsi trouver votre profil plus facilement.</p>
<button class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-label-md font-label-md font-semibold shadow-sm transition-all cursor-pointer" type="button" data-click="${vm.act(($event) => { vm.openAdd(); })}">
<span class="material-symbols-outlined text-[20px]">add</span>Ajouter mon premier service</button>
</div>
</details>
</div>
</div>
</div>
</main>`;
