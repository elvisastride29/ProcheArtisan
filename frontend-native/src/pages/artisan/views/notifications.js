// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto px-8 py-8 custom-scrollbar">
      <div class="max-w-5xl mx-auto space-y-6">

        
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs font-medium text-slate-500 mb-1">
              <span>Espace Artisan</span>
              <i class="fa-solid fa-chevron-right text-[10px] text-slate-400">
</i>
              <span class="text-slate-800 font-semibold">Notifications</span>
            </div>
            <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Notifications</h2>
            <p class="text-sm text-slate-600 mt-0.5">Retrouvez ici les informations importantes concernant votre activité et vos chantiers.</p>
          </div>

          
          <div class="flex items-center gap-3">
            <button class="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors shadow-xs" id="btn-mark-all-read" type="button" data-click="${vm.act(($event) => { vm.markAll(); })}">
              <i class="fa-solid fa-check-double text-xs text-emerald-700">
</i>
              <span>Tout marquer comme lu</span>
            </button>
          </div>
        </div>

        
        <div class="bg-blue-50/70 border border-blue-200/80 rounded-xl p-4 flex items-start gap-3.5">
          <div class="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
            <i class="fa-solid fa-circle-info text-sm">
</i>
          </div>
          <div class="text-xs text-blue-900 leading-relaxed">
            <p class="font-bold text-blue-950 mb-0.5">Notifications d'activité en temps réel & Synchronisation Laravel Sanctum</p>
            <p class="text-blue-800">Les notifications sont générées automatiquement par le moteur d'événements de ProcheArtisan. Elles vous alertent immédiatement lors de nouvelles demandes, d'avis déposés, des alertes d'abonnement ou de changements sur votre profil artisan.</p>
          </div>
        </div>

        
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-4">
          
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <div class="flex items-center gap-2" id="status-filters">
<button class="status-tab px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all${(vm.tab === 'all') ? ' bg-emerald-700' : ''}${(vm.tab === 'all') ? ' text-white' : ''}${(vm.tab !== 'all') ? ' text-slate-600' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTab('all'); })}">Toutes <span class="ml-1 px-1.5 text-[11px] rounded-full">${vm.items.length}</span></button>
<button class="status-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all${(vm.tab === 'unread') ? ' bg-emerald-700' : ''}${(vm.tab === 'unread') ? ' text-white' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTab('unread'); })}">Non lues <span class="ml-1 px-1.5 text-[11px] rounded-full">${vm.unreadCount()}</span></button>
<button class="status-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all${(vm.tab === 'read') ? ' bg-emerald-700' : ''}${(vm.tab === 'read') ? ' text-white' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTab('read'); })}">Lues <span class="ml-1 px-1.5 text-[11px] rounded-full">${vm.readCount()}</span></button>
</div>

            
            <div class="text-xs text-slate-500 flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500">
</span>
              <span id="unread-status-indicator">${vm.unreadCount()} notifications non lues</span>
            </div>
          </div>

          
          <div class="flex flex-wrap items-center gap-2">
<span class="text-xs font-medium text-slate-400 mr-1">Filtrer par catégorie :</span>
<button class="type-tag px-2.5 py-1 rounded-md text-xs font-medium${(vm.type === 'all') ? ' bg-slate-100' : ''}" type="button" data-click="${vm.act(($event) => { vm.setType('all'); })}">Toutes</button>
<button class="type-tag px-2.5 py-1 rounded-md text-xs font-medium${(vm.type === 'request') ? ' bg-slate-100' : ''}" type="button" data-click="${vm.act(($event) => { vm.setType('request'); })}">Demandes (${vm.typeCount('request')})</button>
<button class="type-tag px-2.5 py-1 rounded-md text-xs font-medium${(vm.type === 'review') ? ' bg-slate-100' : ''}" type="button" data-click="${vm.act(($event) => { vm.setType('review'); })}">Avis (${vm.typeCount('review')})</button>
<button class="type-tag px-2.5 py-1 rounded-md text-xs font-medium${(vm.type === 'subscription') ? ' bg-slate-100' : ''}" type="button" data-click="${vm.act(($event) => { vm.setType('subscription'); })}">Abonnement (${vm.typeCount('subscription')})</button>
<button class="type-tag px-2.5 py-1 rounded-md text-xs font-medium${(vm.type === 'account') ? ' bg-slate-100' : ''}" type="button" data-click="${vm.act(($event) => { vm.setType('account'); })}">Profil & Sécurité (${vm.typeCount('account')})</button>
</div>
        </div>

        
        <div class="space-y-3" id="notifications-container">
${vm.each(vm.pageItems).length ? vm.each(vm.pageItems).map((n, $index) => html`
<div class="bg-white rounded-xl border border-slate-200 shadow-xs p-4 relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div class="flex items-start gap-4">
<div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
<i class="fa-solid fa-bell text-base"></i>
</div>
<div class="space-y-1">
<div class="flex flex-wrap items-center gap-2">
<h3 class="text-sm font-bold text-slate-900">${n.title}</h3>
${(!n.read_at) ? html` <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-700 text-white">Non lue</span> ` : ''}
<span class="text-xs text-slate-400 font-medium">${vm.date(n.created_at, 'd MMM y, HH:mm')}</span>
</div>
<p class="text-sm text-slate-700 leading-snug">${n.body}</p>
</div>
</div>
<div class="flex items-center gap-2 shrink-0">
${(!n.read_at) ? html`
<button class="p-2 text-slate-400 hover:text-emerald-700 hover:bg-slate-100 rounded-lg text-xs font-semibold" type="button" data-click="${vm.act(($event) => { vm.mark(n); })}">Marquer lu</button>
` : ''}
${((rid) => (rid ? html`
<a class="px-3 py-2 text-xs font-bold text-white bg-emerald-700 rounded-lg" href="/artisan/requests/${rid}">Voir la demande</a>
` : ''))(vm.requestId(n))}
</div>
</div>
`) : html`
<p class="p-8 text-sm text-slate-500 bg-white rounded-xl border">Aucune notification.</p>
`}
<div class="flex items-center gap-1 pt-2">
<button class="px-2.5 py-1 rounded-md border" type="button" ${(vm.page <= 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page - 1); })}">Précédent</button>
${vm.each(vm.pages()).map((p, $index) => html`
<button class="px-3 py-1 rounded-md${(p === vm.page) ? ' bg-emerald-700' : ''}${(p === vm.page) ? ' text-white' : ''}" type="button" data-click="${vm.act(($event) => { vm.goPage(p); })}">${p}</button>
`)}
<button class="px-2.5 py-1 rounded-md border" type="button" ${(vm.page >= vm.lastPage()) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.goPage(vm.page + 1); })}">Suivant</button>
</div>
</div>

        </div>

<div class="hidden">
        
        <div class="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
          <button class="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-mono text-sm font-bold">
                <i class="fa-solid fa-code">
</i>
              </div>
              <div>
                <h4 class="text-sm font-bold text-slate-900">Spécifications d'Intégration API REST & Sécurité Sanctum</h4>
                <p class="text-xs text-slate-500">Endpoints Laravel 11, pagination, comptage asynchrone et isolation multi-tenant</p>
              </div>
            </div>
            <i class="fa-solid fa-chevron-down text-xs text-slate-400 transition-transform duration-200" id="tech-specs-chevron">
</i>
          </button>

          <div class="hidden px-6 py-5 border-t border-slate-100 bg-slate-50/50 space-y-4 text-xs font-mono text-slate-600" id="tech-specs-content">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
              <div class="bg-white p-3.5 rounded-lg border border-slate-200 space-y-1.5">
                <p class="font-bold text-slate-900 text-xs font-mono">GET /api/artisan/notifications</p>
                <p class="text-slate-600 text-xs">Retourne la liste paginée des notifications de l'artisan connecté avec filtres <code class="bg-slate-100 px-1 py-0.5 rounded text-emerald-800">status</code> (all, unread, read) et <code class="bg-slate-100 px-1 py-0.5 rounded text-emerald-800">type</code>.</p>
              </div>
              <div class="bg-white p-3.5 rounded-lg border border-slate-200 space-y-1.5">
                <p class="font-bold text-slate-900 text-xs font-mono">GET /api/artisan/notifications/unread-count</p>
                <p class="text-slate-600 text-xs">Fournit le compteur strict utilisé par le badge du header supérieur et du sidebar sans recharger le payload complet.</p>
              </div>
              <div class="bg-white p-3.5 rounded-lg border border-slate-200 space-y-1.5">
                <p class="font-bold text-slate-900 text-xs font-mono">PATCH /api/artisan/notifications/&#123;id&#125;/read</p>
                <p class="text-slate-600 text-xs">Marque une notification unitaire comme consultée (<code class="bg-slate-100 px-1 py-0.5 rounded text-emerald-800">read_at = now()</code>) avec vérification de propriété côté Laravel Sanctum.</p>
              </div>
              <div class="bg-white p-3.5 rounded-lg border border-slate-200 space-y-1.5">
                <p class="font-bold text-slate-900 text-xs font-mono">PATCH /api/artisan/notifications/read-all</p>
                <p class="text-slate-600 text-xs">Met à jour en bloc l'ensemble des notifications non lues associées à l'artisan avec émission d'événement de synchronisation.</p>
              </div>
            </div>
            <div class="p-3 bg-emerald-50/80 rounded-lg border border-emerald-200 text-emerald-900 font-sans text-xs">
              <strong>Garantie de Sécurité Backend :</strong> Toutes les requêtes sont authentifiées via Sanctum. Les politiques d'autorisation (NotificationPolicy) garantissent qu'aucun artisan ne peut consulter ou altérer une notification n'appartenant pas à son <code class="font-mono">user_id</code>.
            </div>
          </div>
        </div>

      </div>
    </main>`;
