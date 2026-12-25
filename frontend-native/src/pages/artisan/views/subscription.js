// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 bg-background px-xl py-lg w-full">
<div class="flex flex-col w-full">

<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-md mb-xl">
<div class="flex flex-col">
<div class="flex items-center gap-xs font-label-sm text-label-sm text-secondary mb-xxs">
<span>Espace Artisan</span>
<span class="material-symbols-outlined text-[14px]">chevron_right</span>
<span class="text-primary font-semibold">Mon abonnement</span>
</div>
${(vm.error) ? html` <p class="text-error mb-md">${vm.error}</p> ` : ''}
<h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Mon abonnement</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Gérez votre formule, votre visibilité régionale et vos justificatifs de paiement.</p>
</div>

<div class="flex flex-wrap items-center gap-sm">
<div class="inline-flex items-center gap-xs px-sm py-xs rounded-xl bg-surface-container-lowest shadow-sm">
<span class="flex h-2.5 w-2.5 relative">
<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75">
</span>
<span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary">
</span>
</span>
<span class="font-label-sm text-label-sm text-on-surface">Statut : <strong class="text-primary">${vm.statusLabel(vm.current?.status)}</strong>
</span>
</div>
${(vm.current?.ends_at && !vm.isFree(vm.current?.plan)) ? html`
<div class="inline-flex items-center gap-xs px-sm py-xs rounded-xl bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px] text-tertiary">calendar_today</span>
<span>Prochain renouvellement : <strong class="text-on-surface">${vm.date(vm.current?.ends_at, 'd MMMM y')}</strong>
</span>
</div>
` : html`
<div class="inline-flex items-center gap-xs px-sm py-xs rounded-xl bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px] text-tertiary">calendar_today</span>
<span>Formule <strong class="text-on-surface">${vm.isFree(vm.current?.plan) ? 'sans engagement' : 'en cours'}</strong></span>
</div>
`}
</div>
</div>

<div class="relative overflow-hidden rounded-xl bg-surface-container-lowest p-md lg:p-lg mb-xl shadow-sm">
<div class="absolute left-0 top-0 bottom-0 w-1.5 bg-primary">
</div>
<div class="flex items-start gap-md">
<div class="p-xs rounded-lg bg-surface-container text-primary shrink-0 flex items-center justify-center">
<span class="material-symbols-outlined text-[24px]">verified_user</span>
</div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider mb-xxs">Transparence des transactions directes</span>
<p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
<strong>À propos des prestations :</strong> Votre abonnement ProcheArtisan concerne uniquement votre présence, vos outils de mise en relation et votre visibilité auprès des particuliers et entreprises au Bénin. Le règlement de vos prestations s'effectue <strong>100% en direct avec vos clients</strong>, sans commission intermédiaire ni retenue sur vos devis.
        </p>
</div>
</div>
</div>

<div class="grid grid-cols-1 xl:grid-cols-12 gap-lg mb-2xl">

<div class="xl:col-span-8 flex flex-col justify-between rounded-xl bg-surface-container-lowest p-lg lg:p-xl shadow-sm">
<div>
<div class="flex flex-wrap items-start justify-between gap-md pb-md">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Formule en cours</span>
<div class="flex items-center gap-sm mt-xxs">
<span class="font-headline-md text-headline-md text-on-surface font-bold">${vm.current?.plan?.name || "Aucune formule"}</span>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary text-on-primary font-caption text-caption font-semibold">
<span class="material-symbols-outlined text-[14px]">check_circle</span>
                Actif
              </span>
</div>
</div>
<div class="text-right">
${(vm.current?.plan?.compare_at_amount) ? html`
<span class="font-body-sm text-secondary line-through block">${vm.formatFcfa(vm.current?.plan?.compare_at_amount, vm.displayCurrency(vm.current?.plan))}</span>
` : ''}
<span class="font-headline-md text-headline-md text-primary font-extrabold tracking-tight">${vm.priceLabel(vm.current?.plan)}</span>
<span class="font-body-sm text-body-sm text-secondary block">${vm.isFree(vm.current?.plan) ? 'pour toujours' : '/ mois TTC'}</span>
</div>
</div>

<div class="grid grid-cols-2 md:grid-cols-4 gap-md p-md rounded-lg bg-surface-container mb-lg">
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary uppercase font-semibold">Début d'effet</span>
<span class="font-label-md text-label-md text-on-surface mt-xxs">${vm.date(vm.current?.starts_at, 'd MMM y')}</span>
</div>
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary uppercase font-semibold">Renouvellement</span>
<span class="font-label-md text-label-md text-on-surface mt-xxs">${vm.date(vm.current?.ends_at, 'd MMM y')}</span>
</div>
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary uppercase font-semibold">Fréquence</span>
<span class="font-label-md text-label-md text-on-surface mt-xxs">Mensuelle auto</span>
</div>
<div class="flex flex-col">
<span class="font-caption text-caption text-secondary uppercase font-semibold">Mode de paiement</span>
<span class="font-label-md text-label-md text-on-surface mt-xxs flex items-center gap-xxs">
<span class="material-symbols-outlined text-[16px] text-primary">smartphone</span>
              MTN / Moov Money
            </span>
</div>
</div>

<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-bold mb-sm">Fonctionnalités actives incluses :</span>
<div class="grid grid-cols-1 md:grid-cols-2 gap-y-xs gap-x-lg">
${vm.each(vm.currentFeatures()).length ? vm.each(vm.currentFeatures()).map((feature, $index) => html`
<div class="flex items-start gap-xs">
<span class="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">check</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">${feature}</span>
</div>
`) : html`
<div class="flex items-start gap-xs">
<span class="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">check</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Profil visible après vérification</span>
</div>
`}
</div>
</div>
</div>

<div class="flex flex-wrap items-center justify-between gap-md pt-lg mt-lg bg-surface-container-low rounded-lg p-md">
<div class="flex flex-wrap items-center gap-sm">
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm" type="button" data-click="${vm.act(($event) => { vm.modal = 'change'; })}">
<span class="material-symbols-outlined text-[18px]">swap_horiz</span>
<span>Changer de formule</span>
</button>
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors" type="button" data-click="${vm.act(($event) => { vm.subscribe(); })}">
<span class="material-symbols-outlined text-[18px]">autorenew</span>
<span>Renouveler par anticipation</span>
</button>
</div>
<button class="font-label-sm text-label-sm text-secondary hover:text-error transition-colors underline decoration-dotted" type="button" data-click="${vm.act(($event) => { vm.modal = 'cancel'; })}">
          Annuler le renouvellement automatique
        </button>
</div>
</div>

<div class="xl:col-span-4 flex flex-col justify-between rounded-xl bg-surface-container-lowest p-lg lg:p-xl shadow-sm">
<div>
<div class="flex items-center justify-between mb-md">
<span class="font-title text-title text-on-surface font-bold">Consommation &amp; Quotas</span>
<span class="p-xxs rounded-md bg-secondary-container text-on-secondary-container">
<span class="material-symbols-outlined text-[20px]">analytics</span>
</span>
</div>

<div class="flex flex-col mb-md">
<div class="flex justify-between items-center mb-xxs">
<span class="font-label-sm text-label-sm text-on-surface">Photos de chantiers</span>
<span class="font-caption text-caption text-secondary font-bold">${vm.quotaLabel(vm.usage?.achievements?.used || 0, vm.usage?.achievements?.max)}</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container overflow-hidden">
<div class="h-full bg-primary rounded-full" style="width:${vm.quotaPercent(vm.usage?.achievements?.used || 0, vm.usage?.achievements?.max)}%"></div>
</div>
<span class="font-caption text-caption text-on-surface-variant mt-xxs">${vm.remainingLabel(vm.usage?.achievements?.used || 0, vm.usage?.achievements?.max, 'réalisations')}</span>
</div>

<div class="flex flex-col mb-md">
<div class="flex justify-between items-center mb-xxs">
<span class="font-label-sm text-label-sm text-on-surface">Demandes clients reçues</span>
<span class="font-caption text-caption text-primary font-bold">${vm.quotaLabel(vm.usage?.requests_month?.used || 0, vm.usage?.requests_month?.max)}</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container overflow-hidden">
<div class="h-full bg-tertiary rounded-full" style="width:${vm.quotaPercent(vm.usage?.requests_month?.used || 0, vm.usage?.requests_month?.max)}%"></div>
</div>
<span class="font-caption text-caption text-on-surface-variant mt-xxs">${vm.remainingLabel(vm.usage?.requests_month?.used || 0, vm.usage?.requests_month?.max, 'demandes')}</span>
</div>

<div class="flex items-center gap-md p-sm rounded-lg bg-surface-container mt-md">
<svg class="w-14 h-14 shrink-0 text-primary" viewBox="0 0 36 36">
<path class="text-surface-dim" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3.5">
</path>
<path class="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="88, 100" stroke-linecap="round" stroke-width="3.5">
</path>
<text class="font-label-sm text-[8px] font-bold" fill="#006a42" text-anchor="middle" x="18" y="21">88%</text>
</svg>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface font-bold">Indice de visibilité local</span>
<span class="font-caption text-caption text-on-surface-variant">Votre profil apparaît dans 88% des requêtes plomberie du littoral.</span>
</div>
</div>
</div>

<div class="mt-lg pt-md">
<div class="flex items-center gap-xs text-secondary font-caption text-caption">
<span class="material-symbols-outlined text-[16px]">lock</span>
<span>Facturation cryptée conforme PCI-DSS / FedaPay &amp; Kkiapay</span>
</div>
</div>
</div>
</div>

<div class="flex flex-col mb-2xl">
<div class="flex flex-col mb-lg">
<span class="font-label-sm text-label-sm text-primary uppercase tracking-wider font-semibold">Évolution du compte</span>
<h2 class="font-headline-md text-headline-md text-on-surface font-bold">Toutes nos formules d'abonnement</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Adaptez votre présence digitale selon la croissance de votre entreprise artisanale.</p>
</div>
<div class="grid grid-cols-1 lg:grid-cols-2 gap-lg items-stretch max-w-5xl">
${vm.each(vm.plans).map((p, $index) => html`
<div class="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-lg shadow-sm hover:shadow-md transition-shadow relative${(!vm.isFree(p)) ? ' ring-2' : ''}${(!vm.isFree(p)) ? ' ring-primary' : ''}">
${(!vm.isFree(p)) ? html`
<span class="absolute -top-3 right-6 bg-primary text-on-primary font-caption uppercase font-bold tracking-wider px-sm py-xxs rounded-full">Recommandé</span>
` : ''}
<div>
<div class="flex items-center justify-between mb-sm">
<span class="font-title text-title text-on-surface font-bold">${p.name}</span>
${(vm.isCurrent(p)) ? html` <span class="px-xs py-xxs rounded bg-primary text-on-primary font-caption">Actuel</span> ` : ''}
</div>
<p class="font-body-sm text-on-surface-variant mb-md">${p.description}</p>
<div class="flex items-baseline gap-xxs mb-lg flex-wrap">
${(p.compare_at_amount) ? html`
<span class="font-body-md text-secondary line-through">${vm.formatFcfa(p.compare_at_amount, vm.displayCurrency(p))}</span>
` : ''}
<span class="font-headline-md text-on-surface font-extrabold">${vm.priceLabel(p)}</span>
<span class="font-body-sm text-secondary">${vm.isFree(p) ? 'pour toujours' : '/ mois'}</span>
</div>
<div class="space-y-xs mb-lg">
${vm.each(vm.planFeatures(p)).map((f, $index) => html`
<div class="flex items-start gap-xs"><span class="material-symbols-outlined text-primary text-[18px]">check</span><span class="font-body-sm text-on-surface-variant">${f}</span></div>
`)}
</div>
</div>
<button class="w-full h-11 rounded-lg bg-primary text-on-primary font-semibold" type="button" ${(vm.isCurrent(p)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.subscribe(p); })}">${vm.isCurrent(p) ? 'Formule actuelle' : (vm.isFree(p) ? 'Rester en Gratuit' : 'Passer en Premium')}</button>
</div>
`)}
</div>
</div>

<div class="flex flex-col rounded-xl bg-surface-container-lowest p-lg lg:p-xl shadow-sm mb-2xl">
<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-sm mb-lg">
<div class="flex flex-col">
<h2 class="font-title text-title text-on-surface font-bold">Historique de facturation et justificatifs</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">Téléchargez vos quittances et reçus officiels pour votre comptabilité d'entreprise.</p>
</div>
</div>

<div class="overflow-x-auto">
<table class="w-full text-left">
<thead>
<tr class="bg-surface-container-low text-secondary font-label-sm text-label-sm uppercase tracking-wider">
<th class="py-sm px-md rounded-l-lg">Référence</th>
<th class="py-sm px-md">Période de couverture</th>
<th class="py-sm px-md">Formule</th>
<th class="py-sm px-md">Montant</th>
<th class="py-sm px-md">Statut</th>
<th class="py-sm px-md text-right rounded-r-lg">Justificatif</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container">
${vm.each(vm.history).length ? vm.each(vm.history).map((h, $index) => html`
<tr class="hover:bg-surface-container-low/50">
<td class="py-md px-md font-mono font-semibold">#SUB-${h.id}</td>
<td class="py-md px-md">${vm.date(h.starts_at, 'd/MM/y')} → ${vm.date(h.ends_at, 'd/MM/y')}</td>
<td class="py-md px-md">${h.plan?.name}</td>
<td class="py-md px-md font-bold">${vm.priceLabel(h.plan)}</td>
<td class="py-md px-md">${vm.statusLabel(h.status)}</td>
<td></td>
</tr>
`) : html`
<tr><td class="py-lg px-md text-on-surface-variant" colspan="6">Aucun historique d'abonnement.</td></tr>
`}
</tbody>
</table>
</div>
</div>

<div class="hidden rounded-xl bg-surface-container-lowest p-lg shadow-sm mb-xl">
<div class="flex items-center justify-between cursor-pointer">
<div class="flex items-center gap-sm">
<span class="p-xs rounded bg-surface-container text-secondary">
<span class="material-symbols-outlined text-[20px]">code</span>
</span>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-bold">Spécifications d'Intégration API &amp; Backend Laravel</span>
<span class="font-caption text-caption text-secondary">Endpoints RESTful, middleware Sanctum &amp; isolation des transactions B2B</span>
</div>
</div>
<span class="material-symbols-outlined text-secondary transition-transform" id="tech-toggle-icon">expand_more</span>
</div>
<div class="hidden" id="tech-specs-content"></div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-label-sm text-label-sm text-on-surface font-bold block mb-xxs">Sécurité Sanctum &amp; Scopes</span>
<p class="font-caption text-caption text-on-surface-variant">Les tokens API vérifient impérativement le rôle <code class="bg-surface-container px-1 py-0.5 rounded">artisan</code> et le statut KYC validé avant d'autoriser tout changement ou régularisation de formule.</p>
</div>
<div class="p-sm rounded-lg bg-surface-container-low">
<span class="font-label-sm text-label-sm text-on-surface font-bold block mb-xxs">Isolation Financière Stricte</span>
<p class="font-caption text-caption text-on-surface-variant">Le module gère exclusivement les droits SaaS d'accès. Aucun portefeuille client ni séquestre n'est instancié sur ce controller.</p>
</div>
</div>
</div>


<div class="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 backdrop-blur-sm${(vm.modal !== 'change') ? ' hidden' : ''}" id="modal-change-plan">
<div class="w-full max-w-lg rounded-xl bg-surface-container-lowest p-xl shadow-2xl mx-md">
<div class="flex items-center justify-between mb-md">
<h3 class="font-title text-title text-on-surface font-bold">Changement d'abonnement</h3>
<button class="p-xxs rounded hover:bg-surface-container text-secondary" type="button" data-click="${vm.act(($event) => { vm.modal = ''; })}">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mb-md">
        Sélectionnez votre nouvelle formule. Le montant sera ajusté au prorata de votre période restante.
      </p>
<div class="space-y-sm mb-lg">
${vm.each(vm.plans).map((p, $index) => html`
<label class="flex items-center justify-between p-sm rounded-lg bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors">
<div class="flex items-center gap-sm">
<input class="text-primary focus:ring-primary h-4 w-4" name="target_plan" type="radio" value="${p.id}" ${vm.selectedPlanId === p.id ? html`checked` : ''} data-change="${vm.act(($event) => { vm.selectedPlanId = p.id; })}">
<div>
<span class="font-label-md text-label-md text-on-surface font-bold block">${p.name}</span>
${(vm.isCurrent(p)) ? html`
<span class="font-caption text-caption text-primary font-semibold"> (Actuel)</span>
` : ''}
<span class="font-caption text-caption text-secondary">${vm.priceLabel(p)} ${vm.isFree(p) ? '· sans engagement' : '· / mois'}</span>
</div>
</div>
</label>
`)}
</div>
<div class="flex items-center justify-end gap-sm">
<button class="px-md py-xs rounded-lg bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors" type="button" data-click="${vm.act(($event) => { vm.modal = ''; })}">
          Annuler
        </button>
<button class="px-md py-xs rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors" type="button" data-click="${vm.act(($event) => { vm.subscribe(); })}">
          Confirmer le changement
        </button>
</div>
</div>
</div>

<div class="hidden" id="modal-renew"></div>

<div class="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 backdrop-blur-sm${(vm.modal !== 'cancel') ? ' hidden' : ''}" id="modal-cancel">
<div class="w-full max-w-md rounded-xl bg-surface-container-lowest p-xl shadow-2xl mx-md">
<div class="flex items-center justify-between mb-md">
<div class="flex items-center gap-xs text-error">
<span class="material-symbols-outlined text-[24px]">warning</span>
<h3 class="font-title text-title font-bold text-on-surface">Annuler le renouvellement</h3>
</div>
<button class="p-xxs rounded hover:bg-surface-container text-secondary" type="button" data-click="${vm.act(($event) => { vm.modal = ''; })}">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mb-md">
        Êtes-vous sûr de vouloir interrompre le renouvellement automatique ? Votre profil restera actif avec tous ses avantages jusqu'au <strong>${vm.date(vm.current?.ends_at, 'd MMMM y')}</strong>. Vos photos et vos avis certifiés seront conservés en historique sécurisé.
      </p>
<div class="flex items-center justify-end gap-sm">
<button class="px-md py-xs rounded-lg bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors" type="button" data-click="${vm.act(($event) => { vm.modal = ''; })}">
          Conserver mon plan
        </button>
<button class="px-md py-xs rounded-lg bg-error text-on-error font-label-md text-label-md hover:opacity-90 transition-opacity" type="button" data-click="${vm.act(($event) => { vm.cancel(); })}">
          Confirmer l'arrêt
        </button>
</div>
</div>
</div>

<div class="fixed bottom-6 right-6 z-50 hidden rounded-xl bg-on-surface text-surface p-md shadow-xl flex items-center gap-sm" id="subscription-toast">
<span class="material-symbols-outlined text-primary text-[22px]">check_circle</span>
<span class="font-label-md text-label-md" id="subscription-toast-msg">Action exécutée avec succès.</span>
</div>
</div>
</main>`;
