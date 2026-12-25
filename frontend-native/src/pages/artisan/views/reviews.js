// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto bg-background px-xl py-lg w-full">
<div class="flex flex-col w-full space-y-xl">



<div class="flex flex-col md:flex-row md:items-center justify-between gap-md">
<div>
<div class="inline-flex items-center gap-xs px-sm py-[2px] rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm mb-xs">
<span class="material-symbols-outlined text-[16px] text-primary">verified_user</span>
<span>Tableau de bord Artisan</span>
<span class="text-outline">/</span>
<span class="font-bold text-on-surface">Avis clients certifiés</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Mes avis</h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-xxs">
        Découvrez les retours vérifiés de vos clients sur les prestations terminées et gérez votre réputation.
      </p>
</div>
<div class="flex items-center gap-sm">
<div class="flex items-center gap-xs bg-surface-container-lowest px-md py-xs rounded-lg shadow-sm text-on-surface-variant">
<span class="w-2.5 h-2.5 rounded-full bg-primary animate-pulse">
</span>
<span class="font-label-sm text-label-sm text-on-surface">Visibilité publique : <strong class="text-primary font-bold">Optimale (${vm.average()}★)</strong>
</span>
</div>

</div>
</div>

<div class="bg-surface-container-lowest rounded-xl shadow-sm p-xl flex flex-col xl:flex-row gap-2xl items-stretch">

<div class="flex flex-col justify-between xl:w-72 shrink-0 pr-0 xl:pr-xl bg-surface-container-low/50 xl:bg-transparent p-lg xl:p-0 rounded-xl">
<div>
<span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">Votre note globale</span>
<div class="flex items-baseline gap-xs mt-xs">
<span class="font-display text-display text-on-surface font-bold tracking-tight">${vm.average()}</span>
<span class="font-headline-sm text-headline-sm text-outline">/ 5</span>
</div>
<div class="flex items-center gap-xxs mt-xs text-[#f59e0b]">
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &quot;FILL&quot; 1;">star</span>
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &quot;FILL&quot; 1;">star</span>
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &quot;FILL&quot; 1;">star</span>
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &quot;FILL&quot; 1;">star</span>
<span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &quot;FILL&quot; 1;">star_half</span>
</div>
<p class="font-label-md text-label-md text-on-surface font-semibold mt-xs">Basée sur ${vm.reviews.length} avis clients</p>
</div>
<div class="mt-lg pt-md bg-surface-container-low p-md rounded-lg">
<div class="flex items-start gap-xs">
<span class="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">shield</span>
<p class="font-caption text-caption text-on-surface leading-tight">
<span class="font-bold text-primary">100% avis authentiques :</span> Seuls les clients ayant réglé une prestation finalisée sur ProcheArtisan peuvent laisser une évaluation.
          </p>
</div>
</div>
</div>

<div class="flex-1 flex flex-col justify-center space-y-sm">
<h2 class="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider mb-xs">
        Répartition des évaluations
      </h2>

<div class="flex items-center gap-md">
<span class="font-label-sm text-label-sm text-on-surface w-14 shrink-0 font-medium">5 étoiles</span>
<div class="flex-1 h-3 bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-primary rounded-full transition-all duration-500" style="width:${vm.pctRating(5)}%">
</div>
</div>
<div class="w-24 shrink-0 text-right flex justify-end items-center gap-xs">
<span class="font-label-sm text-label-sm font-bold text-on-surface">${vm.countRating(5)}</span>
<span class="font-caption text-caption text-outline">(${vm.pctRating(5)}%)</span>
</div>
</div>

<div class="flex items-center gap-md">
<span class="font-label-sm text-label-sm text-on-surface w-14 shrink-0 font-medium">4 étoiles</span>
<div class="flex-1 h-3 bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-primary-fixed-dim rounded-full transition-all duration-500" style="width:${vm.pctRating(4)}%">
</div>
</div>
<div class="w-24 shrink-0 text-right flex justify-end items-center gap-xs">
<span class="font-label-sm text-label-sm font-bold text-on-surface">${vm.countRating(4)}</span>
<span class="font-caption text-caption text-outline">(${vm.pctRating(4)}%)</span>
</div>
</div>

<div class="flex items-center gap-md">
<span class="font-label-sm text-label-sm text-on-surface w-14 shrink-0 font-medium">3 étoiles</span>
<div class="flex-1 h-3 bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-[#f59e0b] rounded-full transition-all duration-500" style="width:${vm.pctRating(3)}%">
</div>
</div>
<div class="w-24 shrink-0 text-right flex justify-end items-center gap-xs">
<span class="font-label-sm text-label-sm font-bold text-on-surface">${vm.countRating(3)}</span>
<span class="font-caption text-caption text-outline">(${vm.pctRating(3)}%)</span>
</div>
</div>

<div class="flex items-center gap-md">
<span class="font-label-sm text-label-sm text-on-surface w-14 shrink-0 font-medium">2 étoiles</span>
<div class="flex-1 h-3 bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-[#f97316] rounded-full transition-all duration-500" style="width:${vm.pctRating(2)}%">
</div>
</div>
<div class="w-24 shrink-0 text-right flex justify-end items-center gap-xs">
<span class="font-label-sm text-label-sm font-bold text-on-surface">${vm.countRating(2)}</span>
<span class="font-caption text-caption text-outline">(${vm.pctRating(2)}%)</span>
</div>
</div>

<div class="flex items-center gap-md">
<span class="font-label-sm text-label-sm text-on-surface w-14 shrink-0 font-medium">1 étoile</span>
<div class="flex-1 h-3 bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-outline-variant rounded-full transition-all duration-500" style="width:${vm.pctRating(1)}%">
</div>
</div>
<div class="w-24 shrink-0 text-right flex justify-end items-center gap-xs">
<span class="font-label-sm text-label-sm font-bold text-on-surface">${vm.countRating(1)}</span>
<span class="font-caption text-caption text-outline">(${vm.pctRating(1)}%)</span>
</div>
</div>
</div>

<div class="xl:w-80 shrink-0 bg-surface-container-low p-lg rounded-xl flex flex-col justify-center space-y-md">
<span class="font-label-sm text-label-sm text-outline uppercase tracking-wider font-bold">Critères d'évaluation</span>
<div class="space-y-xs">
<div class="flex items-center justify-between font-label-sm text-label-sm">
<span class="text-on-surface-variant flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px] text-primary">task_alt</span> Qualité du travail
          </span>
<span class="font-bold text-on-surface">${vm.average()} / 5</span>
</div>
<div class="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full bg-primary" style="width:${vm.scorePct()}%">
</div>
</div>
</div>
<div class="space-y-xs">
<div class="flex items-center justify-between font-label-sm text-label-sm">
<span class="text-on-surface-variant flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px] text-primary">schedule</span> Ponctualité &amp; Délais
          </span>
<span class="font-bold text-on-surface">${vm.average()} / 5</span>
</div>
<div class="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full bg-primary" style="width:${vm.scorePct()}%">
</div>
</div>
</div>
<div class="space-y-xs">
<div class="flex items-center justify-between font-label-sm text-label-sm">
<span class="text-on-surface-variant flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px] text-primary">chat</span> Clarté &amp; Communication
          </span>
<span class="font-bold text-on-surface">${vm.average()} / 5</span>
</div>
<div class="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full bg-primary" style="width:${vm.scorePct()}%">
</div>
</div>
</div>
<div class="space-y-xs">
<div class="flex items-center justify-between font-label-sm text-label-sm">
<span class="text-on-surface-variant flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px] text-primary">cleaning_services</span> Propreté du chantier
          </span>
<span class="font-bold text-on-surface">${vm.average()} / 5</span>
</div>
<div class="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full bg-primary" style="width:${vm.scorePct()}%">
</div>
</div>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl shadow-sm p-md flex flex-col lg:flex-row items-center justify-between gap-md">

<div class="relative w-full lg:w-96">
<span class="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
<input class="w-full h-11 pl-10 pr-md rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all" id="reviewSearchInput" placeholder="Rechercher dans mes avis (client, mot-clé, prestation)..." type="text" data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.page = 1; })}">
</div>

<div class="flex flex-wrap items-center gap-xs w-full lg:w-auto justify-start lg:justify-end">

<div class="inline-flex p-xxs bg-surface-container-low rounded-lg overflow-x-auto max-w-full" id="ratingFilterGroup">
<button class="px-sm py-xs rounded-md font-label-sm whitespace-nowrap${(vm.rating === null) ? ' bg-surface-container-lowest' : ''}${(vm.rating === null) ? ' font-bold' : ''}" type="button" data-click="${vm.act(($event) => { vm.setRating(null); })}">Toutes (${vm.reviews.length})</button>
${vm.each([5,4,3,2,1]).map((n, $index) => html`
<button class="px-sm py-xs rounded-md font-label-sm whitespace-nowrap${(vm.rating === n) ? ' bg-surface-container-lowest' : ''}${(vm.rating === n) ? ' font-bold' : ''}" type="button" data-click="${vm.act(($event) => { vm.setRating(n); })}">${n} ★ (${vm.countRating(n)})</button>
`)}
</div>

<div class="relative">
<select class="h-11 px-md pr-8 rounded-lg bg-surface-container-low text-on-surface font-label-sm text-label-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer" aria-label="Trier les avis" id="sortSelector" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.page = 1; })}">
<option value="recent">Plus récents d'abord</option>
<option value="oldest">Plus anciens</option>
<option value="highest">Note la plus haute</option>
<option value="lowest">Note la plus basse</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-outline text-[18px] pointer-events-none">expand_more</span>
</div>

<button class="h-11 px-sm rounded-lg hover:bg-surface-container text-outline hover:text-on-surface font-label-sm text-label-sm transition-colors flex items-center gap-xxs" title="Réinitialiser les filtres" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<span class="material-symbols-outlined text-[18px]">restart_alt</span>
<span class="hidden xl:inline">Réinitialiser</span>
</button>
</div>
</div>

<div class="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm px-xs">
<span id="reviewsCountLabel">Affichage de ${vm.pageItems.length} avis sur ${vm.filtered.length}</span>
<span class="text-outline">Mise à jour synchronisée en temps réel</span>
</div>

<div class="space-y-md" id="reviewsContainer">
${vm.each(vm.pageItems).length ? vm.each(vm.pageItems).map((rv, $index) => html`
<article class="review-item bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all p-lg flex flex-col md:flex-row gap-lg items-start">
<div class="flex items-center md:flex-col md:items-start gap-md md:w-56 shrink-0">
<div class="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary-fixed text-on-primary-fixed font-bold flex items-center justify-center">${vm.initialsOf(rv.author_name)}</div>
<div>
<h3 class="font-title text-title text-on-surface font-semibold leading-tight">${rv.author_name || 'Client'}</h3>
<div class="mt-xs inline-flex items-center gap-xxs px-xs py-[2px] rounded bg-surface-container-low text-primary font-caption font-semibold">
<span class="material-symbols-outlined text-[13px]">verified</span><span>Client vérifié</span>
</div>
</div>
</div>
<div class="flex-1 min-w-0 flex flex-col space-y-sm">
<div class="flex items-center justify-between gap-sm">
<div class="flex text-[#f59e0b]">${vm.each(vm.stars(rv.rating)).map((s, $index) => html` <span class="material-symbols-outlined text-[18px]" style="font-variation-settings:${'FILL ' + (s <= rv.rating ? 1 : 0)}">star</span> `)}</div>
<span class="font-caption text-caption text-outline">${vm.date(rv.created_at, 'd MMM y')}</span>
</div>
<p class="font-body-md text-on-surface-variant">${rv.comment || 'Sans commentaire.'}</p>
${(rv.service_request) ? html`
<a class="text-primary hover:underline font-label-sm font-semibold" href="/artisan/requests/${rv.service_request.id}">Voir la demande liée</a>
` : ''}
</div>
</article>
`) : html`
<p class="p-xl text-on-surface-variant bg-surface-container-lowest rounded-xl">Aucun avis pour le moment.</p>
`}
<div class="flex items-center gap-1 pt-md">
<button class="px-2.5 py-1 rounded-md border" type="button" ${(vm.page <= 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page - 1); })}">Précédent</button>
${vm.each(vm.pages()).map((p, $index) => html`
<button class="px-3 py-1 rounded-md${(p === vm.page) ? ' bg-primary' : ''}${(p === vm.page) ? ' text-on-primary' : ''}" type="button" data-click="${vm.act(($event) => { vm.goPage(p); })}">${p}</button>
`)}
<button class="px-2.5 py-1 rounded-md border" type="button" ${(vm.page >= vm.lastPage()) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page + 1); })}">Suivant</button>
</div>

<div class="hidden bg-surface-container-lowest rounded-xl shadow-sm p-2xl text-center flex flex-col items-center justify-center" id="noResultsBlock">
<div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mb-md text-outline">
<span class="material-symbols-outlined text-[32px]">filter_list_off</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">Aucun avis ne correspond à vos filtres</h3>
<p class="font-body-md text-body-md text-on-surface-variant max-w-md mt-xs">
      Essayez de modifier votre mot-clé ou réinitialisez le sélecteur d'étoiles pour afficher à nouveau vos avis.
    </p>
<button class="mt-lg px-lg py-xs rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm flex items-center gap-xs" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
<span class="material-symbols-outlined text-[18px]">refresh</span>
<span>Réinitialiser les filtres</span>
</button>
</div>



<div class="fixed inset-0 bg-on-surface/40 backdrop-blur-sm z-50 hidden flex items-center justify-center p-md" id="reportModalBackdrop">
<div class="bg-surface-container-lowest w-full max-w-lg rounded-xl shadow-xl overflow-hidden transform transition-all duration-200 scale-95 opacity-0" id="reportModalCard">

<div class="px-xl py-lg bg-surface-container-low flex items-center justify-between">
<div class="flex items-center gap-sm">
<div class="w-9 h-9 rounded-full bg-error-container text-error flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[20px]">flag</span>
</div>
<div>
<h2 class="font-headline-sm text-headline-sm text-on-surface font-bold">Signaler cet avis</h2>
<p class="font-caption text-caption text-outline">Prestation : <span class="font-mono text-on-surface font-semibold" id="modalRequestRef">#PA-000000</span>
</p>
</div>
</div>
<button class="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-outline hover:text-on-surface transition-colors" type="button">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
</div>

<form class="p-xl space-y-md" id="reportForm">

<div class="bg-surface-container-low p-sm rounded-lg flex items-start gap-xs">
<span class="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">verified_user</span>
<p class="font-caption text-caption text-on-surface-variant leading-normal">
            L'avis sera examiné par l'équipe de modération de ProcheArtisan sous 48h. Les avis authentiques reflétant l'expérience client ne peuvent pas être supprimés uniquement en raison d'une note basse.
          </p>
</div>

<div class="font-label-sm text-label-sm text-on-surface font-semibold">
          Auteur de l'avis : <span class="text-primary font-bold" id="modalAuthorName">Client</span>
</div>

<div class="space-y-xs">
<label class="font-label-sm text-label-sm text-on-surface font-bold block mb-xxs">
            Motif du signalement <span class="text-error">*</span>
</label>
<label class="flex items-center gap-sm p-sm rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors">
<input class="w-4 h-4 text-primary accent-primary focus:ring-primary cursor-pointer" name="report_reason" required="" type="radio" value="inappropriate">
<span class="font-body-sm text-body-sm text-on-surface">Contenu inapproprié ou diffamatoire</span>
</label>
<label class="flex items-center gap-sm p-sm rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors">
<input class="w-4 h-4 text-primary accent-primary focus:ring-primary cursor-pointer" name="report_reason" type="radio" value="insult">
<span class="font-body-sm text-body-sm text-on-surface">Insulte, menaces ou propos offensants</span>
</label>
<label class="flex items-center gap-sm p-sm rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors">
<input class="w-4 h-4 text-primary accent-primary focus:ring-primary cursor-pointer" name="report_reason" type="radio" value="off_topic">
<span class="font-body-sm text-body-sm text-on-surface">Avis ne concernant pas la prestation réalisée</span>
</label>
<label class="flex items-center gap-sm p-sm rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors">
<input class="w-4 h-4 text-primary accent-primary focus:ring-primary cursor-pointer" name="report_reason" type="radio" value="other">
<span class="font-body-sm text-body-sm text-on-surface">Autre motif</span>
</label>
</div>

<div>
<label class="font-label-sm text-label-sm text-on-surface font-bold block mb-xs" for="reportDetails">
            Précisions complémentaires <span class="text-outline font-normal">(facultatif)</span>
</label>
<textarea class="w-full p-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all resize-none" id="reportDetails" placeholder="Précisez la raison de votre signalement pour guider l'équipe de modération..." rows="3">
</textarea>
</div>

<div class="pt-sm flex items-center justify-end gap-sm">
<button class="px-lg py-xs rounded-lg text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors" type="button">
            Annuler
          </button>
<button class="px-lg py-xs rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm flex items-center gap-xs" id="submitReportBtn" type="submit">
<span class="material-symbols-outlined text-[18px]">send</span>
<span>Envoyer le signalement</span>
</button>
</div>
</form>
</div>
</div>

<div class="fixed bottom-6 right-6 z-50 bg-inverse-surface text-inverse-on-surface px-lg py-md rounded-xl shadow-xl transform transition-all duration-300 translate-y-20 opacity-0 flex items-center gap-sm max-w-md pointer-events-none" id="toastAlert">
<span class="material-symbols-outlined text-primary-fixed text-[22px] shrink-0" id="toastIcon">check_circle</span>
<p class="font-body-sm text-body-sm leading-tight flex-1" id="toastMessage">Action confirmée.</p>
</div>


</div>
</div>
</main>`;
