// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">

      
      
      
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div class="flex items-start gap-3">
          <div class="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-primary flex-shrink-0 shadow-sm">
            <i class="ph ph-identification-card text-2xl">
</i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Abonnements</h1>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary-light text-primary border border-primary/20">
                ${vm.items.length} artisans souscrits
              </span>
            </div>
            <p class="text-sm text-slate-500 mt-0.5">
              Suivez les abonnements des artisans professionnels et leur statut de visibilité sur la plateforme.
            </p>
          </div>
        </div>

        
        <div class="flex items-center gap-2.5 flex-wrap">
          <div class="hidden inline-flex rounded-lg p-0.5 bg-slate-100 border border-slate-200 text-xs font-medium text-slate-600">
            <button class="px-3 py-1.5 rounded-md bg-white text-slate-900 font-semibold shadow-xs">Réel (${vm.items.length})</button>
            <button class="px-3 py-1.5 rounded-md text-slate-500 hover:text-slate-900 transition-colors">Vide</button>
            <button class="px-3 py-1.5 rounded-md text-slate-500 hover:text-slate-900 transition-colors">Erreur</button>
          </div>
          <button class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all shadow-xs" type="button" data-click="${vm.act(($event) => { vm.exportCsv(); })}">
            <i class="ph ph-download-simple text-sm text-slate-500">
</i>
            <span>Exporter CSV</span>
          </button>
        </div>
      </div>

      
      
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        
        <div class="bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs hover:border-slate-300 transition-colors">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Total abonnements</span>
            <div class="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
              <i class="ph ph-stack text-sm">
</i>
            </div>
          </div>
          <div class="text-2xl font-black text-slate-900 tracking-tight">${vm.items.length}</div>
          <div class="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
            <span class="text-emerald-600 font-semibold flex items-center gap-0.5">
              <i class="ph ph-arrow-up-right">
</i> +12%
            </span>
            <span>depuis le mois passé</span>
          </div>
        </div>

        
        <div class="bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs hover:border-slate-300 transition-colors">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Abonnements actifs</span>
            <div class="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-primary">
              <i class="ph ph-check-circle text-sm">
</i>
            </div>
          </div>
          <div class="text-2xl font-black text-slate-900 tracking-tight">${vm.count('active')}</div>
          <div class="flex items-center gap-1.5 text-xs text-emerald-700 mt-1 font-medium">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500">
</span>
            <span>82.6% du réseau artisan</span>
          </div>
        </div>

        
        <div class="bg-white rounded-xl p-4 border border-amber-200 bg-gradient-to-br from-white to-amber-50/30 shadow-xs">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-amber-700 uppercase tracking-wider">Expirant bientôt</span>
            <div class="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
              <i class="ph ph-clock-countdown text-sm">
</i>
            </div>
          </div>
          <div class="text-2xl font-black text-amber-900 tracking-tight">${vm.expiringSoonCount()}</div>
          <div class="text-xs text-amber-700 mt-1 font-medium flex items-center gap-1">
            <i class="ph ph-warning-circle">
</i>
            <span>Renouvellement sous 15 jours</span>
          </div>
        </div>

        
        <div class="bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs hover:border-slate-300 transition-colors">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Expirés / Échus</span>
            <div class="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
              <i class="ph ph-hourglass-high text-sm">
</i>
            </div>
          </div>
          <div class="text-2xl font-black text-slate-900 tracking-tight">${vm.count('expired')}</div>
          <div class="text-xs text-slate-500 mt-1">
            <span>Visibilité réduite en recherche</span>
          </div>
        </div>

        
        <div class="bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs hover:border-slate-300 transition-colors">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">MRR Abonnements</span>
            <div class="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <i class="ph ph-coins text-sm">
</i>
            </div>
          </div>
          <div class="text-2xl font-black text-slate-900 tracking-tight">${vm.revenueTotal()} <span class="text-xs font-medium text-slate-400">FCFA</span>
</div>
          <div class="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span class="text-emerald-600 font-semibold">+8.4%</span>
            <span>cotisations mensuelles</span>
          </div>
        </div>

      </div>

      
      
      
      <div class="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex items-center justify-between gap-4 flex-wrap">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-emerald-50 text-primary flex items-center justify-center flex-shrink-0">
            <i class="ph ph-shield-check text-xl">
</i>
          </div>
          <div class="text-xs text-slate-600 leading-relaxed">
            <span class="font-bold text-slate-800">Principe de neutralité ProcheArtisan :</span> L'abonnement concerne exclusivement la relation SaaS entre l'artisan et la plateforme (visibilité, badge certifié, quotas de fiches). Aucun paiement ni commission de prestation client-artisan n'est prélevé.
          </div>
        </div>
        <div class="flex items-center gap-2">
          <a class="text-xs font-bold text-primary hover:text-primary-hover flex items-center gap-1" href="/admin/plans">
            <span>Consulter les plans tarifaires</span>
            <i class="ph ph-arrow-right">
</i>
          </a>
        </div>
      </div>

      
      
      
      <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3.5">
        
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          
          
          <div class="lg:col-span-4 relative">
            <i class="ph ph-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base">
</i>
            <input class="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" type="text" placeholder="Rechercher un artisan, un email ou un abonnement..." data-value="${vm.q ?? ''}" data-input="${vm.act(($event) => { vm.q = vm.typed(vm.q, $event.target.value); vm.onFilterChange(); })}">
          </div>

          
          <div class="lg:col-span-2">
            <div class="relative">
              <select class="w-full appearance-none pl-3 pr-8 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium focus:bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer" data-value="${vm.planFilter ?? ''}" data-change="${vm.act(($event) => { vm.planFilter = vm.typed(vm.planFilter, $event.target.value); vm.onFilterChange(); })}">
                <option value="">Tous les plans</option>
                ${vm.each(vm.planOptions()).map((plan, $index) => html`
                <option value="${plan}">${plan}</option>
                `)}
              </select>
              <i class="ph ph-caret-down absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none">
</i>
            </div>
          </div>

          
          <div class="lg:col-span-2">
            <div class="relative">
              <select class="w-full appearance-none pl-3 pr-8 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium focus:bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer" data-value="${vm.filter ?? ''}" data-change="${vm.act(($event) => { vm.filter = vm.typed(vm.filter, $event.target.value); vm.onFilterChange(); })}">
                <option value="">Tous les statuts</option>
                <option value="active">Actif</option>
                <option value="pending">En attente</option>
                <option value="expiring">Expire bientôt</option>
                <option value="expired">Expiré</option>
                <option value="cancelled">Annulé</option>
              </select>
              <i class="ph ph-caret-down absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none">
</i>
            </div>
          </div>

          
          <div class="lg:col-span-2">
            <div class="relative">
              <select class="w-full appearance-none pl-3 pr-8 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium focus:bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer" data-value="${vm.dateFilter ?? ''}" data-change="${vm.act(($event) => { vm.dateFilter = vm.typed(vm.dateFilter, $event.target.value); vm.onFilterChange(); })}">
                <option value="">Toutes les dates</option>
                <option value="7d">7 derniers jours</option>
                <option value="30d">30 derniers jours</option>
                <option value="soon">Expire sous 15 jours</option>
                <option value="month">Expire ce mois</option>
                <option value="expired">Déjà expiré</option>
              </select>
              <i class="ph ph-calendar-blank absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none">
</i>
            </div>
          </div>

          
          <div class="lg:col-span-2 flex items-center gap-2">
            <button class="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 text-xs font-semibold transition-colors" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
              <i class="ph ph-arrow-counter-clockwise text-xs">
</i>
              <span>Réinitialiser</span>
            </button>
          </div>

        </div>

        
        <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-slate-400 font-medium text-[11px] uppercase tracking-wider">Filtres rapides :</span>
            <button class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium hover:bg-emerald-100 transition-colors" type="button" data-click="${vm.act(($event) => { vm.filter = 'active'; vm.onFilterChange(); })}">
              Actifs uniquement (${vm.count('active')})
            </button>
            <button class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-medium hover:bg-amber-100 transition-colors" type="button" data-click="${vm.act(($event) => { vm.filter = 'expiring'; vm.onFilterChange(); })}">
              Expire sous 15 jours (${vm.expiringSoonCount()})
            </button>
            
          </div>

          <div class="flex items-center gap-2 text-slate-500">
            <span>Trier par :</span>
            <select class="bg-transparent font-semibold text-slate-700 hover:text-slate-900 border-none focus:outline-none cursor-pointer pr-2" data-value="${vm.sort ?? ''}" data-change="${vm.act(($event) => { vm.sort = vm.typed(vm.sort, $event.target.value); vm.onFilterChange(); })}">
              <option value="ends">Date d'expiration (plus proche)</option>
              <option value="recent">Date de souscription (récents)</option>
              <option value="name">Nom de l'artisan (A-Z)</option>
            </select>
          </div>
        </div>

      </div>

      
      
      
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        
        
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-4 bg-slate-50/50">
          <div>
            <h2 class="text-sm font-extrabold text-slate-900 tracking-tight">Liste des abonnements artisans</h2>
            <p class="text-xs text-slate-500 mt-0.5">${vm.items.length} dossiers d'adhésion enregistrés sur le serveur</p>
          </div>

          <div class="flex items-center gap-3 text-xs text-slate-500">
            <span>Affichage : <strong class="text-slate-800">${vm.pager.from(vm.visible.length)} à ${vm.pager.to(vm.visible.length)}</strong> sur <strong>${vm.visible.length}</strong> abonnements</span>
            <div class="flex items-center gap-1">
              <span class="text-[11px] text-slate-400">Lignes :</span>
              <select class="bg-white border border-slate-200 rounded px-2 py-0.5 text-xs text-slate-700 font-semibold focus:outline-none focus:border-primary cursor-pointer" data-value="${vm.pager.perPage ?? ''}" data-change="${vm.act(($event) => { vm.pager.setPerPage($event.target.value); })}">
                <option value="${10}">10</option>
                <option value="${20}">20</option>
                <option value="${50}">50</option>
                <option value="${100}">100</option>
              </select>
            </div>
          </div>
        </div>

        
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th class="py-3 px-5">Réf. & Artisan</th>
                <th class="py-3 px-4">Plan souscrit</th>
                <th class="py-3 px-4">Période de validité</th>
                <th class="py-3 px-4">Statut</th>
                <th class="py-3 px-4">Renouvellement</th>
                <th class="py-3 px-4 text-right">Cotisation</th>
                <th class="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 font-medium">
${(vm.error) ? html`
<tr><td class="py-3.5 px-5 text-rose-700" colspan="7">${vm.error}</td></tr>
` : ''}
${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((s, $index) => html`
<tr class="hover:bg-slate-50/80 transition-colors group">
<td class="py-3.5 px-5">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex-shrink-0 flex items-center justify-center font-bold text-slate-700 overflow-hidden shadow-xs">
<span class="text-xs">${vm.initialsOf(s)}</span>
</div>
<div>
<div class="flex items-center gap-2">
<span class="font-bold text-slate-900 text-sm">${vm.artisanName(s)}</span>
</div>
<div class="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
<span>${s.artisan?.email}</span>
<span class="font-mono text-slate-400">SUB-${s.id}</span>
</div>
</div>
</div>
</td>
<td class="py-3.5 px-4">
<div class="font-bold text-slate-800 flex items-center gap-1.5">
<span class="w-2 h-2 rounded-full bg-primary"></span>
<span>${s.plan?.name || '—'}</span>
</div>
</td>
<td class="py-3.5 px-4">
<div class="text-slate-800 font-semibold">${vm.date(s.starts_at, 'dd MMM yyyy')}</div>
<div class="text-[11px] text-slate-500 mt-0.5">Au ${vm.date(s.ends_at, 'dd MMM yyyy')}</div>
</td>
<td class="py-3.5 px-4">
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold${(s.status === 'active') ? ' bg-emerald-50' : ''}${(s.status === 'active') ? ' text-emerald-800' : ''}${(true) ? ' border' : ''}${(s.status === 'active') ? ' border-emerald-200' : ''}${(s.status === 'pending') ? ' bg-amber-50' : ''}${(s.status === 'pending') ? ' text-amber-800' : ''}${(s.status === 'pending') ? ' border-amber-200' : ''}">
<span class="w-1.5 h-1.5 rounded-full${(s.status === 'active') ? ' bg-emerald-500' : ''}${(s.status !== 'active') ? ' bg-amber-500' : ''}"></span>
${vm.label(s.status)}
</span>
</td>
<td class="py-3.5 px-4">${s.plan?.duration_days} j</td>
<td class="py-3.5 px-4 text-right font-semibold">${s.plan?.price_amount} ${s.plan?.currency}</td>
<td class="py-3.5 px-5 text-right">
${(s.status === 'pending') ? html`
<button class="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold" type="button" data-click="${vm.act(($event) => { vm.activate(s); })}">Activer</button>
` : ''}
</td>
</tr>
`) : html`
<tr><td class="py-8 px-5 text-center text-slate-500" colspan="7">Aucun abonnement.</td></tr>
`}
</tbody>
          </table>
        </div>

        
        
        
        <div class="px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
          <div class="text-xs text-slate-600">
            Affichage de <span class="font-bold text-slate-900">${vm.pager.from(vm.visible.length)}</span> à <span class="font-bold text-slate-900">${vm.pager.to(vm.visible.length)}</span> sur <span class="font-bold text-slate-900">${vm.visible.length}</span> abonnements artisans
          </div>
          <div class="flex items-center gap-1.5 justify-center">
            <button class="px-3 py-1.5 text-xs font-semibold text-slate-400 border border-slate-200 rounded-lg bg-white flex items-center gap-1" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">
              <span>Précédent</span>
            </button>
            ${vm.each(vm.pager.pages(vm.visible.length)).map((n, $index) => html`
            <button class="px-3 py-1.5 text-xs font-bold rounded-lg${(vm.pager.page === n) ? ' bg-primary' : ''}${(vm.pager.page === n) ? ' text-white' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
            `)}
            <button class="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.visible.length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.visible.length); })}">
              <span>Suivant</span>
            </button>
          </div>
        </div>

      </div>

      
      
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        
        <div class="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex items-start gap-3">
          <div class="w-8 h-8 rounded-lg bg-emerald-50 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
            <i class="ph ph-shield-check text-lg">
</i>
          </div>
          <div>
            <div class="text-xs font-bold text-slate-800">Accès réservé aux administrateurs</div>
            <div class="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              Seuls les super-administrateurs peuvent consulter et modifier les abonnements. Les données affichées restent limitées aux informations métier.
            </div>
          </div>
        </div>

        <div class="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex items-start gap-3">
          <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
            <i class="ph ph-lock-key text-lg">
</i>
          </div>
          <div>
            <div class="text-xs font-bold text-slate-800">Aucune donnée bancaire sensible</div>
            <div class="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              Zéro numéro de carte ou code secret stocké. Intégration via webhooks certifiés agrégateurs Mobile Money locaux (MTN Bénin, Moov Africa).
            </div>
          </div>
        </div>

        <div class="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex items-start gap-3">
          <div class="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 mt-0.5">
            <i class="ph ph-clipboard-text text-lg">
</i>
          </div>
          <div>
            <div class="text-xs font-bold text-slate-800">Journalisation d'audit d'intégrité</div>
            <div class="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              Chaque intervention manuelle (annulation, prolongation, changement de plan) est enregistrée dans le journal d'audit avec horodatage (GMT+1).
            </div>
          </div>
        </div>

      </div>

    </main>`;
