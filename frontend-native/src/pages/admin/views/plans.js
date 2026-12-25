// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
<div class="flex flex-col w-full">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-xs mb-md">
<div class="flex items-center gap-xs text-secondary font-label-sm text-label-sm">
<span>ABONNEMENTS</span>
<span class="material-symbols-outlined text-sm text-outline-variant">chevron_right</span>
<span class="text-primary font-bold">PLANS</span>
</div>
<div class="flex items-center gap-xs text-secondary font-caption text-caption">
<span class="material-symbols-outlined text-sm text-primary">verified</span>
<span>Offres de visibilité pour les artisans professionnels</span>
</div>
</div>

<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-md pb-lg">
<div>
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Plans d'abonnement</h1>
<p class="font-body-md text-body-md text-secondary mt-xxs">
        Présentez clairement les offres proposées aux artisans et gérez leur disponibilité.
      </p>
</div>
<div class="flex items-center gap-sm shrink-0">
<a class="h-10 px-md rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors shadow-sm inline-flex items-center gap-xs" href="/admin/subscriptions">
<span class="material-symbols-outlined text-lg">card_membership</span>
<span>Voir les abonnements</span>
</a>
<button class="h-10 px-md rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-all shadow-sm inline-flex items-center gap-xs" type="button" data-click="${vm.act(($event) => { vm.showForm = !vm.showForm; })}">
<span class="material-symbols-outlined text-lg">${vm.showForm ? 'close' : 'add'}</span>
<span>${vm.showForm ? 'Fermer' : 'Nouveau plan'}</span>
</button>
</div>
</div>

${(vm.error) ? html`
<div class="mb-lg p-md rounded-xl bg-error-container text-on-error-container font-body-sm">${vm.error}</div>
` : ''}

<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-md mb-lg">
<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-caption text-caption text-secondary uppercase font-semibold tracking-wider">Plans créés</span>
<div class="w-8 h-8 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span class="material-symbols-outlined text-lg">loyalty</span>
</div>
</div>
<div class="mt-sm">
<div class="font-headline-lg text-headline-lg text-on-surface">${vm.items.length}</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Offres référencées</p>
</div>
</div>
<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-caption text-caption text-primary uppercase font-semibold tracking-wider">En vente</span>
<div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">check_circle</span>
</div>
</div>
<div class="mt-sm">
<div class="font-headline-lg text-headline-lg text-primary">${vm.activeCount()}</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Visibles pour les artisans</p>
</div>
</div>
<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-caption text-caption text-secondary uppercase font-semibold tracking-wider">Retirés</span>
<div class="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
<span class="material-symbols-outlined text-lg">pause_circle</span>
</div>
</div>
<div class="mt-sm">
<div class="font-headline-lg text-headline-lg text-on-surface">${vm.inactiveCount()}</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Plus proposés à la vente</p>
</div>
</div>
<div class="bg-surface-container-lowest p-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-caption text-caption text-tertiary uppercase font-semibold tracking-wider">À partir de</span>
<div class="w-8 h-8 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary">
<span class="material-symbols-outlined text-lg">payments</span>
</div>
</div>
<div class="mt-sm">
<div class="font-headline-lg text-headline-lg text-on-surface">${vm.lowestPriceLabel()}</div>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Prix du plan le plus accessible</p>
</div>
</div>
</div>

${(vm.showForm) ? html`
<form class="bg-surface-container-lowest rounded-xl shadow-sm p-lg mb-lg grid grid-cols-1 sm:grid-cols-2 gap-md" data-submit="${vm.act(($event) => { vm.add(); })}">
<div class="sm:col-span-2">
<h2 class="font-title text-title text-on-surface font-bold">Créer un nouveau plan</h2>
<p class="font-body-sm text-body-sm text-secondary mt-xxs">Renseignez le nom, le tarif et la durée. L'identifiant interne est généré automatiquement.</p>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm font-semibold" for="plan-name">Nom du plan</label>
<input class="h-11 px-md rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" id="plan-name" name="name" placeholder="Ex. Visibilité Premium" data-value="${vm.name ?? ''}" data-input="${vm.act(($event) => { vm.name = vm.typed(vm.name, $event.target.value); vm.onNameChange($event.target.value); })}"/>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm font-semibold" for="plan-price">Prix (XOF)</label>
<input class="h-11 px-md rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" id="plan-price" name="price" type="number" min="0" data-value="${vm.price_amount ?? ''}" data-input="${vm.act(($event) => { vm.price_amount = vm.typed(vm.price_amount, $event.target.value); })}"/>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm font-semibold" for="plan-days">Durée (jours)</label>
<input class="h-11 px-md rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" id="plan-days" name="days" type="number" min="1" data-value="${vm.duration_days ?? ''}" data-input="${vm.act(($event) => { vm.duration_days = vm.typed(vm.duration_days, $event.target.value); })}"/>
</div>
<div class="flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm font-semibold" for="plan-currency">Devise</label>
<input class="h-11 px-md rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" id="plan-currency" name="cur" data-value="${vm.currency ?? ''}" data-input="${vm.act(($event) => { vm.currency = vm.typed(vm.currency, $event.target.value); })}"/>
</div>
<div class="sm:col-span-2 flex flex-col gap-xxs">
<label class="font-label-sm text-label-sm font-semibold" for="plan-desc">Description</label>
<input class="h-11 px-md rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" id="plan-desc" name="desc" placeholder="Avantages visibles par l'artisan" data-value="${vm.description ?? ''}" data-input="${vm.act(($event) => { vm.description = vm.typed(vm.description, $event.target.value); })}"/>
</div>
<div class="sm:col-span-2 flex items-center justify-end gap-sm">
<button class="h-11 px-md rounded-lg bg-surface-container-high text-on-surface font-label-md" type="button" data-click="${vm.act(($event) => { vm.showForm = false; })}">Annuler</button>
<button class="h-11 px-lg rounded-lg bg-primary text-on-primary font-label-md font-semibold" type="submit">Enregistrer le plan</button>
</div>
</form>
` : ''}

<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-md">
${vm.each(vm.items).length ? vm.each(vm.items).map((p, $index) => html`
<article class="bg-surface-container-lowest rounded-xl shadow-sm p-lg flex flex-col gap-md border border-transparent hover:border-primary/20 transition-all">
<div class="flex items-start justify-between gap-sm">
<div class="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[22px]">workspace_premium</span>
</div>
${(p.is_active) ? html`
<span class="inline-flex items-center gap-xxs px-sm py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption font-bold uppercase tracking-wider">En vente</span>
` : html`
<span class="inline-flex items-center gap-xxs px-sm py-xxs rounded-full bg-surface-container-high text-secondary font-caption text-caption font-bold uppercase tracking-wider">Retiré</span>
`}
</div>
<div>
<h2 class="font-title text-title text-on-surface font-bold">${p.name}</h2>
<p class="font-body-sm text-body-sm text-secondary mt-xxs min-h-10">${p.description || 'Aucune description renseignée.'}</p>
</div>
<div class="pt-sm border-t border-surface-container-high flex items-end justify-between gap-sm">
<div>
<div class="font-headline-sm text-headline-sm text-primary font-bold tracking-tight">${vm.formatPrice(p)}</div>
<p class="font-caption text-caption text-secondary">${vm.durationLabel(p.duration_days)}</p>
</div>
${(p.is_active) ? html`
<button class="h-10 px-md rounded-lg bg-error-container text-on-error-container font-label-sm font-semibold hover:bg-error hover:text-on-error transition-colors" type="button" data-click="${vm.act(($event) => { vm.deactivate(p); })}">Retirer</button>
` : ''}
</div>
</article>
`) : html`
<div class="md:col-span-2 xl:col-span-3 bg-surface-container-lowest rounded-xl shadow-sm p-xl text-center">
<div class="w-14 h-14 mx-auto mb-md rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-[28px]">loyalty</span>
</div>
<h2 class="font-title text-title font-bold">Aucun plan pour le moment</h2>
<p class="font-body-sm text-secondary mt-xxs">Créez une première offre pour que les artisans puissent souscrire.</p>
<button class="mt-md h-10 px-md rounded-lg bg-primary text-on-primary font-label-md" type="button" data-click="${vm.act(($event) => { vm.showForm = true; })}">Nouveau plan</button>
</div>
`}
</div>
</div>
</main>
`;
