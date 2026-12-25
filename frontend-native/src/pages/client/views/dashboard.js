// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full max-w-7xl mx-auto gap-lg">
<div class="flex flex-col xl:flex-row xl:items-end justify-between gap-md mt-lg pb-sm border-b border-surface-container-high">
<div class="flex flex-col gap-xxs">
<div class="flex items-center gap-xs text-secondary font-caption text-caption mb-xxs">
<span class="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span class="uppercase tracking-widest font-bold text-primary">Espace client</span>
</div>
<div class="flex items-center gap-xs flex-wrap">
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Bonjour, ${vm.firstName()}</h1>
${(vm.profileComplete()) ? html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-fixed-dim/40 text-on-primary-fixed font-caption text-caption">
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">verified</span>Compte vérifié</span>
` : html`
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-secondary-container text-on-secondary-container font-caption text-caption">
<span class="material-symbols-outlined text-[14px]">error</span>Profil incomplet</span>
`}
</div>
<p class="font-body-lg text-body-lg text-on-surface-variant">Que souhaitez-vous faire aujourd'hui ?</p>
</div>
<div class="flex flex-wrap items-center gap-sm">
<div class="flex items-center gap-sm px-md py-xs rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container-high">
<span class="material-symbols-outlined text-outline text-[20px]">calendar_today</span>
<div class="flex flex-col text-left">
<span class="font-label-md text-label-md text-on-surface font-semibold">${vm.todayLabel()}</span>
<span class="font-caption text-caption text-outline">Cotonou, Bénin • GMT+1</span>
</div>
</div>
<a class="h-10 px-md inline-flex items-center gap-xs rounded-lg bg-primary text-on-primary font-label-md font-semibold shadow-sm" href="/client/requests/new">
<span class="material-symbols-outlined text-lg">add</span>
<span>Publier une demande</span>
</a>
</div>
</div>
${(vm.error) ? html`
<section class="p-md rounded-xl bg-error-container text-on-error-container flex items-center justify-between gap-sm">
<p class="font-body-sm">${vm.error}</p>
<button class="h-9 px-md rounded-lg bg-on-error-container text-error-container font-label-sm" type="button" data-click="${vm.act(($event) => { vm.reload(); })}">Réessayer</button>
</section>
` : ''}
${(!vm.profileComplete()) ? html`
<section class="p-md rounded-xl bg-secondary-container/40 flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
<div>
<h2 class="font-title text-title font-bold text-on-surface">Complétez votre profil</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">Votre compte reste incomplet tant que les informations obligatoires (notamment le téléphone) ne sont pas renseignées.</p>
</div>
<a class="h-11 px-lg inline-flex items-center rounded-lg bg-primary text-on-primary font-label-md font-semibold shrink-0" href="/client/profile">Compléter mon profil</a>
</section>
` : ''}
<section class="relative overflow-hidden rounded-xl bg-surface-container-lowest p-xl shadow-sm border border-surface-container-high">
<div class="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-primary-fixed-dim/20 pointer-events-none">
</div>
<div class="relative z-10 flex flex-col gap-lg">
<div class="flex flex-col gap-xxs max-w-2xl">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">Trouver un artisan certifié</span>
<h2 class="font-headline-md text-headline-md text-on-surface">Quel artisan recherchez-vous ?</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Trouvez un professionnel qualifié et disponible près de chez vous au Bénin pour tous vos travaux et dépannages.</p>
</div>
<form class="flex flex-col lg:flex-row gap-sm bg-surface-container-low p-xs rounded-xl" data-submit="${vm.act(($event) => { vm.goSearch(); })}">
<div class="flex-1 flex items-center gap-xs px-sm py-xs bg-surface-container-lowest rounded-lg shadow-sm">
<span class="material-symbols-outlined text-primary text-[22px]">handyman</span>
<div class="flex flex-col flex-1 min-w-0">
<label class="font-caption text-caption text-outline font-semibold" for="service-search">Prestation ou métier</label>
<input class="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline/70 focus:outline-none" id="service-search" name="q" placeholder="Ex. Plombier, électricien, climaticien..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); })}">
</div>
</div>
<div class="flex-1 flex items-center gap-xs px-sm py-xs bg-surface-container-lowest rounded-lg shadow-sm">
<span class="material-symbols-outlined text-tertiary text-[22px]">location_on</span>
<div class="flex flex-col flex-1 min-w-0">
<label class="font-caption text-caption text-outline font-semibold" for="zone-search">Localisation géographique</label>
<input class="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline/70 focus:outline-none" id="zone-search" name="city" placeholder="Ex. Cotonou, Abomey-Calavi, Akpakpa..." type="text" data-value="${vm.city ?? ''}" data-input="${vm.act(($event) => { vm.city = vm.typed(vm.city, $event.target.value); })}">
</div>
</div>
<button class="inline-flex items-center justify-center gap-xs px-xl py-md rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all shadow-sm active:scale-[0.99] cursor-pointer" type="submit">
<span class="material-symbols-outlined text-[20px]">search</span>
<span>Rechercher</span>
</button>
</form>
<div class="flex items-center flex-wrap gap-xs pt-xxs">
<span class="font-caption text-caption text-outline font-semibold mr-xs">Suggestions rapides :</span>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer" type="button" data-click="${vm.act(($event) => { vm.suggest('Plombier'); })}">Plombier</button>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer" type="button" data-click="${vm.act(($event) => { vm.suggest('Électricien'); })}">Électricien</button>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer" type="button" data-click="${vm.act(($event) => { vm.suggest('Climaticien'); })}">Climaticien</button>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer" type="button" data-click="${vm.act(($event) => { vm.suggest('Menuisier'); })}">Menuisier</button>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer" type="button" data-click="${vm.act(($event) => { vm.suggest('Peintre'); })}">Peintre</button>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer" type="button" data-click="${vm.act(($event) => { vm.suggest('Carreleur'); })}">Carreleur</button>
<button class="px-sm py-xxs rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer" type="button" data-click="${vm.act(($event) => { vm.suggest('Maçon'); })}">Maçon</button>
</div>
</div>
</section>
<section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md" id="kpi-grid">
<div class="flex flex-col justify-between p-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant font-medium">Demandes en attente</span>
<div class="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-outline">
<span class="material-symbols-outlined text-[20px]">hourglass_top</span>
</div>
</div>
<div class="flex items-baseline justify-between mt-sm">
<span class="font-headline-lg text-headline-lg text-on-surface font-extrabold">${vm.count('pending')}</span>
<span class="inline-flex items-center text-primary font-label-sm text-label-sm font-semibold">En revue</span>
</div>
</div>
<div class="flex flex-col justify-between p-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant font-medium">Demandes acceptées</span>
<div class="w-9 h-9 rounded-lg bg-primary-fixed-dim/30 flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">check_circle</span>
</div>
</div>
<div class="flex items-baseline justify-between mt-sm">
<span class="font-headline-lg text-headline-lg text-primary font-extrabold">${vm.count('accepted')}</span>
<span class="inline-flex items-center text-primary font-label-sm text-label-sm font-semibold">Actives</span>
</div>
</div>
<div class="flex flex-col justify-between p-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant font-medium">Demandes terminées</span>
<div class="w-9 h-9 rounded-lg bg-secondary-container flex items-center justify-center text-secondary">
<span class="material-symbols-outlined text-[20px]">task_alt</span>
</div>
</div>
<div class="flex items-baseline justify-between mt-sm">
<span class="font-headline-lg text-headline-lg text-on-surface font-extrabold">${vm.count('completed')}</span>
<span class="inline-flex items-center text-secondary font-label-sm text-label-sm font-semibold">Clôturées</span>
</div>
</div>
<div class="flex flex-col justify-between p-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant font-medium">Avis publiés</span>
<div class="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
</div>
<div class="flex items-baseline justify-between mt-sm">
<span class="font-headline-lg text-headline-lg text-on-surface font-extrabold">${vm.reviewsCount()}</span>
<span class="inline-flex items-center gap-xxs text-on-surface-variant font-label-sm text-label-sm">
<span class="text-on-surface font-bold">${vm.reviewsAverage()}</span> / 5 ★</span>
</div>
</div>
</section>
<section class="flex flex-col gap-xs">
<span class="font-caption text-caption uppercase tracking-wider text-outline font-semibold">Actions directes</span>
<div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-md">
<a class="flex items-center gap-sm p-md rounded-xl bg-surface-container-lowest shadow-sm hover:bg-surface-container transition-all group border border-surface-container-high" href="/client/requests/new">
<div class="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-[22px]">post_add</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-md text-label-md text-on-surface font-semibold truncate">Publier une demande</span>
<span class="font-caption text-caption text-outline">Besoin ouvert aux artisans</span>
</div>
</a>
<a class="flex items-center gap-sm p-md rounded-xl bg-surface-container-lowest shadow-sm hover:bg-surface-container transition-all group" href="/client/search">
<div class="w-10 h-10 rounded-lg bg-primary-fixed-dim/30 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-[22px]">search</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-md text-label-md text-on-surface font-semibold truncate">Trouver un artisan</span>
<span class="font-caption text-caption text-outline">Explorer les corps d'état</span>
</div>
</a>
<a class="flex items-center gap-sm p-md rounded-xl bg-surface-container-lowest shadow-sm hover:bg-surface-container transition-all group" href="/client/requests">
<div class="w-10 h-10 rounded-lg bg-secondary-container text-secondary flex items-center justify-center group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-[22px]">folder_open</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-md text-label-md text-on-surface font-semibold truncate">Mes demandes</span>
<span class="font-caption text-caption text-outline">Suivre l'avancement</span>
</div>
</a>
<a class="flex items-center gap-sm p-md rounded-xl bg-surface-container-lowest shadow-sm hover:bg-surface-container transition-all group" href="/client/reviews">
<div class="w-10 h-10 rounded-lg bg-surface-container text-on-surface flex items-center justify-center group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-[22px]">rate_review</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-md text-label-md text-on-surface font-semibold truncate">Mes avis</span>
<span class="font-caption text-caption text-outline">Évaluations déposées</span>
</div>
</a>
<a class="flex items-center gap-sm p-md rounded-xl bg-surface-container-lowest shadow-sm hover:bg-surface-container transition-all group" href="/client/profile">
<div class="w-10 h-10 rounded-lg bg-surface-container-high text-on-surface-variant flex items-center justify-center group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-[22px]">manage_accounts</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-md text-label-md text-on-surface font-semibold truncate">Mon profil</span>
<span class="font-caption text-caption text-outline">Adresse &amp; coordonnées</span>
</div>
</a>
</div>
</section>
<div class="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
<div class="lg:col-span-8 flex flex-col gap-lg">
<section class="flex flex-col gap-md rounded-2xl bg-surface-container-lowest p-xl shadow-sm">
<div class="flex items-center justify-between pb-xs">
<div class="flex flex-col">
<h3 class="font-title text-title text-on-surface font-bold">Mes demandes récentes</h3>
<span class="font-caption text-caption text-outline">Suivi en temps réel de vos sollicitations d'artisans</span>
</div>
<a class="inline-flex items-center gap-xxs font-label-md text-label-md text-primary hover:text-primary-container font-semibold group" href="/client/requests">
<span>Voir toutes mes demandes</span>
<span class="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
</a>
</div>
<div class="flex flex-col gap-sm" id="requests-container">
${vm.each(vm.recentRequests()).length ? vm.each(vm.recentRequests()).map((r, $index) => html`
<article class="flex flex-col sm:flex-row sm:items-center justify-between p-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors gap-md">
<div class="flex items-start gap-md">
<div class="w-12 h-12 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm shrink-0">
<span class="material-symbols-outlined text-[26px]">${vm.serviceIcon(r.service?.name)}</span>
</div>
<div class="flex flex-col min-w-0">
<div class="flex items-center gap-xs flex-wrap">
<span class="font-label-md text-label-md text-on-surface font-bold">${vm.artisanName(r)}</span>
<span class="font-caption text-caption text-outline">•</span>
<span class="font-caption text-caption text-on-surface-variant font-medium">${r.service?.name}</span>
</div>
<h4 class="font-body-md text-body-md text-on-surface font-semibold mt-xxs">${r.title}</h4>
<span class="font-caption text-caption text-outline mt-xxs">${vm.date(r.created_at, 'd MMM y')} • ${r.city}</span>
</div>
</div>
<div class="flex items-center justify-between sm:justify-end gap-md shrink-0">
<span class=" ${vm.publicationBadgeClass(r)}">${vm.publicationLabel(r)}</span>
<a class="px-md py-xs rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-semibold transition-colors shadow-sm" href="/client/requests/${r.id}">Détails</a>
</div>
</article>
`) : html`
<p class="font-body-md text-on-surface-variant p-md">Aucune demande pour le moment.</p>
`}
</div>
</section>
<section class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md p-lg rounded-2xl bg-surface-container shadow-sm">
<div class="flex items-start gap-md">
<div class="w-10 h-10 rounded-full bg-primary-fixed-dim/50 text-primary flex items-center justify-center shrink-0 mt-xxs">
<span class="material-symbols-outlined text-[22px]">lightbulb</span>
</div>
<div class="flex flex-col gap-xxs max-w-xl">
<span class="font-label-md text-label-md text-on-surface font-bold">Besoin d'aide pour vos demandes ?</span>
<p class="font-body-md text-body-md text-on-surface-variant">Décrivez clairement votre besoin lorsque vous envoyez une demande. Cela permettra à l'artisan d'établir un devis rapide et précis sans surprise.</p>
</div>
</div>
<a class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-lowest hover:bg-surface-bright text-on-surface font-label-md text-label-md font-semibold transition-colors shadow-sm shrink-0" href="/comment-ca-marche">
<span>Comment ça marche ?</span>
<span class="material-symbols-outlined text-[16px]">open_in_new</span>
</a>
</section>
</div>
<div class="lg:col-span-4 flex flex-col gap-md">
<section class="flex flex-col gap-md rounded-2xl bg-surface-container-lowest p-lg shadow-sm">
<div class="flex items-center justify-between">
<div class="flex flex-col">
<h3 class="font-title text-title text-on-surface font-bold">Artisans recommandés</h3>
<span class="font-caption text-caption text-outline">Vérifiés et proches de vous</span>
</div>
<span class="px-xs py-xxs rounded-md bg-surface-container-low text-outline font-caption text-caption font-semibold">Cotonou &amp; Calavi</span>
</div>
<div class="flex flex-col gap-sm">

${vm.each(vm.artisans).map((a, $index) => html`
<div class="flex flex-col p-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-all gap-sm">
<div class="flex items-start gap-sm">
<div class="relative shrink-0">
${(a.photo_url) ? html`
<img class="w-14 h-14 rounded-lg object-cover shadow-sm" alt="${a.display_name}" src="${vm.url(a.photo_url)}">
` : html`
<div class="w-14 h-14 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">${a.display_name.charAt(0)}</div>
`}
<span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-white${(a.is_online) ? ' bg-emerald-500' : ''}${(!a.is_online) ? ' bg-slate-300' : ''}" title="${a.presence_label || 'Hors ligne'}"></span>
</div>
<div class="flex flex-col min-w-0">
<div class="flex items-center gap-xxs">
<h4 class="font-label-md text-label-md text-on-surface font-bold truncate">${a.display_name}</h4>
${(a.is_verified) ? html`
<span class="material-symbols-outlined text-primary text-[16px]" style="font-variation-settings: 'FILL' 1;" title="Vérifié">verified</span>
` : ''}
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant">${a.category?.name}</span>
<span class="font-caption text-caption font-semibold${(a.is_online) ? ' text-emerald-700' : ''}${(!a.is_online) ? ' text-outline' : ''}">${a.presence_label || 'Hors ligne'}</span>
<div class="flex items-center gap-xs mt-xxs">
<span class="material-symbols-outlined text-outline text-[14px]">pin_drop</span>
<span class="font-caption text-caption text-outline">${a.primary_location?.city} ${a.primary_location?.district}</span>
</div>
</div>
</div>
<div class="flex items-center justify-between pt-xxs">
<div class="inline-flex items-center gap-xxs px-xs py-xxs rounded-md bg-surface-container-lowest text-on-surface font-caption text-caption font-bold shadow-xs">
<span class="material-symbols-outlined text-on-surface text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span>${a.rating_average}</span>
<span class="text-outline font-normal">(${a.reviews_count} avis)</span>
</div>
<a class="px-sm py-xxs rounded-lg bg-surface-container-lowest hover:bg-primary hover:text-on-primary text-primary font-label-sm text-label-sm font-semibold transition-colors shadow-sm" href="/client/artisans/${a.id}">Voir le profil</a>
</div>
</div>
`)}
</div>
<a class="w-full flex items-center justify-center gap-xs py-sm rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md font-semibold transition-colors mt-xs" href="/client/search">
<span>Voir plus d'artisans qualifiés</span>
<span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</section>
<div class="flex items-center gap-md p-md rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-10 h-10 rounded-lg bg-primary-fixed-dim/30 text-primary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[24px]">verified_user</span>
</div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">Garantie d'intervention</span>
<span class="font-caption text-caption text-outline">Identité et qualifications 100% vérifiées par notre équipe au Bénin.</span>
</div>
</div>
</div>
</div>
<footer class="hidden mt-lg p-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-md">
<div class="flex items-center gap-sm">
<div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-outline">
<span class="material-symbols-outlined text-[18px]">tune</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm font-bold text-on-surface">Aperçu interactif des états UX</span>
<span class="font-caption text-caption text-outline">Simulation du cycle de vie client</span>
</div>
</div>
<div class="flex flex-wrap items-center gap-xs">
<button class="px-sm py-xxs rounded-lg bg-primary text-on-primary font-label-sm text-label-sm font-semibold transition-all cursor-pointer shadow-xs" id="btn-state-normal" type="button">Vue active</button>
<button class="px-sm py-xxs rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm font-medium transition-all cursor-pointer" id="btn-state-new" type="button">Nouveau client</button>
<button class="px-sm py-xxs rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm font-medium transition-all cursor-pointer" id="btn-state-empty" type="button">Demandes vides</button>
<button class="px-sm py-xxs rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm font-medium transition-all cursor-pointer" id="btn-state-loading" type="button">Skeleton loader</button>
</div>
</footer>
</div>
</main>`;
