// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto px-6 py-6 lg:px-8 bg-[#f8f9ff]">
      <div class="max-w-6xl mx-auto space-y-6">

        
        
        
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9">
</path>
<path d="M13.73 21a2 2 0 0 1-3.46 0">
</path>
</svg>
            </div>
            <div>
              <div class="flex items-center gap-3 flex-wrap">
                <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Notifications</h1>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-600">
</span>
                  ${vm.unreadCount()} non lues
                </span>
                <span class="text-xs text-slate-400 font-medium">${vm.items.length} au total</span>
              </div>
              <p class="text-sm text-slate-500 mt-1">Consultez et traitez les événements critiques de votre plateforme ProcheArtisan en temps réel.</p>
            </div>
          </div>

          
          <div class="flex items-center gap-2.5 shrink-0">
            <button class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 rounded-lg shadow-sm transition-all" type="button" id="markAllReadBtn" data-click="${vm.act(($event) => { vm.markAll(); })}">
              <svg class="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<polyline points="20 6 9 17 4 12">
</polyline>
</svg>
              <span>Tout marquer comme lu</span>
            </button>
            <button class="inline-flex items-center justify-center p-2 text-slate-500 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg shadow-sm transition-all" title="Actualiser" type="button" data-click="${vm.act(($event) => { vm.reload(); })}">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<polyline points="23 4 23 10 17 10">
</polyline>
<polyline points="1 20 1 14 7 14">
</polyline>
<path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15">
</path>
</svg>
            </button>
          </div>
        </div>

        
        
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button class="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between text-left w-full${(vm.topicFilter === 'verified') ? ' border-emerald-400' : ''}${(vm.topicFilter !== 'verified') ? ' border-slate-200' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTopic('verified'); })}">
            <div>
              <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Artisans validés</span>
              <div class="text-xl font-bold text-slate-900 mt-1">${vm.stats?.artisans_verified || 0} validés</div>
              <span class="text-[11px] text-emerald-700 font-medium flex items-center gap-1 mt-0.5">
                CIP et photo complète · ${vm.verifiedCount()} notifications
              </span>
            </div>
            <div class="w-10 h-10 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2">
</path>
<circle cx="8.5" cy="7" r="4">
</circle>
<line x1="20" y1="8" x2="20" y2="14">
</line>
<line x1="23" y1="11" x2="17" y2="11">
</line>
</svg>
            </div>
          </button>

          <button class="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between relative overflow-hidden text-left w-full${(vm.topicFilter === 'reviews') ? ' border-rose-400' : ''}${(vm.topicFilter !== 'reviews') ? ' border-rose-200' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTopic('reviews'); })}">
            <div class="absolute left-0 top-0 bottom-0 w-1 bg-rose-500">
</div>
            <div>
              <span class="text-xs font-semibold text-rose-700 uppercase tracking-wider">Avis contestés</span>
              <div class="text-xl font-bold text-slate-900 mt-1">${vm.reviewAlertCount()} signalement${vm.reviewAlertCount() > 1 ? 's' : ''}</div>
              <span class="text-[11px] text-rose-600 font-medium">Avis masqués à modérer</span>
            </div>
            <div class="w-10 h-10 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z">
</path>
<line x1="4" y1="22" x2="4" y2="15">
</line>
</svg>
            </div>
          </button>

          <button class="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between text-left w-full${(vm.topicFilter === 'subscriptions') ? ' border-emerald-400' : ''}${(vm.topicFilter !== 'subscriptions') ? ' border-slate-200' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTopic('subscriptions'); })}">
            <div>
              <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Abonnements</span>
              <div class="text-xl font-bold text-slate-900 mt-1">${vm.subscriptionAlertCount()} à échéance</div>
              <span class="text-[11px] text-slate-500 font-medium">Fin de cycle sous 15 j · ${vm.stats?.subscriptions_active || 0} actifs</span>
            </div>
            <div class="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<rect x="1" y="4" width="22" height="16" rx="2" ry="2">
</rect>
<line x1="1" y1="10" x2="23" y2="10">
</line>
</svg>
            </div>
          </button>

          <button class="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between text-left w-full${(vm.topicFilter === 'system') ? ' border-emerald-400' : ''}${(vm.topicFilter !== 'system') ? ' border-slate-200' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTopic('system'); })}">
            <div>
              <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Santé du système</span>
              <div class="text-xl font-bold mt-1${(vm.systemHealthy()) ? ' text-emerald-700' : ''}${(!vm.systemHealthy()) ? ' text-amber-700' : ''}">${vm.systemHealthy() ? 'Opérationnel' : vm.systemAlertCount() + ' alertes'}</div>
              <span class="text-[11px] font-medium${(vm.systemHealthy()) ? ' text-emerald-600' : ''}${(!vm.systemHealthy()) ? ' text-amber-600' : ''}">${vm.systemHealthy() ? 'Aucune file d’attente critique' : 'Demandes, dossiers ou avis à traiter'}</span>
            </div>
            <div class="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14">
</path>
<polyline points="22 4 12 14.01 9 11.01">
</polyline>
</svg>
            </div>
          </button>
        </div>

        
        
        
        <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm space-y-3">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            
            <div class="inline-flex p-1 rounded-lg bg-slate-100 border border-slate-200/80 self-start md:self-auto">
              <button class="px-3 py-1.5 rounded-md text-xs font-bold transition-all${(vm.readFilter === '') ? ' bg-white' : ''}${(vm.readFilter === '') ? ' text-slate-900' : ''}${(vm.readFilter === '') ? ' shadow-sm' : ''}" type="button" data-click="${vm.act(($event) => { vm.readFilter = ''; vm.onFilterChange(); })}">
                Toutes (${vm.items.length})
              </button>
              <button class="px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5${(vm.readFilter === 'unread') ? ' bg-white' : ''}${(vm.readFilter === 'unread') ? ' text-slate-900' : ''}${(vm.readFilter === 'unread') ? ' shadow-sm' : ''}" type="button" data-click="${vm.act(($event) => { vm.readFilter = 'unread'; vm.onFilterChange(); })}">
                <span>Non lues</span>
                <span class="px-1.5 py-0.2 rounded-full bg-emerald-600 text-white text-[10px] font-bold">${vm.unreadCount()}</span>
              </button>
              <button class="px-3 py-1.5 rounded-md text-xs font-medium transition-all${(vm.readFilter === 'read') ? ' bg-white' : ''}${(vm.readFilter === 'read') ? ' text-slate-900' : ''}${(vm.readFilter === 'read') ? ' shadow-sm' : ''}" type="button" data-click="${vm.act(($event) => { vm.readFilter = 'read'; vm.onFilterChange(); })}">
                Lues (${vm.readCount()})
              </button>
            </div>

            
            <div class="flex flex-wrap items-center gap-2.5">
              
              
              <div class="relative">
                <select class="appearance-none pl-3 pr-8 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600" data-value="${vm.typeFilter ?? ''}" data-change="${vm.act(($event) => { vm.typeFilter = vm.typed(vm.typeFilter, $event.target.value); vm.onFilterChange(); })}">
                  <option value="">Tous les types</option>
                  ${vm.each(vm.typeOptions()).map((t, $index) => html`
                  <option value="${t}">${t}</option>
                  `)}
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
                </div>
              </div>

              
              <div class="relative">
                <select class="appearance-none pl-3 pr-8 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600" data-value="${vm.periodFilter ?? ''}" data-change="${vm.act(($event) => { vm.periodFilter = vm.typed(vm.periodFilter, $event.target.value); vm.onFilterChange(); })}">
                  <option value="">Toutes les dates</option>
                  <option value="7d">7 derniers jours</option>
                  <option value="30d">30 derniers jours</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
                </div>
              </div>

              
              <button class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors" type="button" data-click="${vm.act(($event) => { vm.resetFilters(); })}">
                <svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<polyline points="1 4 1 10 7 10">
</polyline>
<path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10">
</path>
</svg>
                Réinitialiser
              </button>

            </div>

          </div>

          
          <div class="flex items-center gap-2 pt-1 border-t border-slate-100 overflow-x-auto text-xs pb-1">
            <span class="text-slate-400 font-medium shrink-0">Filtres rapides :</span>
            <button class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70 font-semibold shrink-0 hover:bg-emerald-100 transition-colors" type="button" data-click="${vm.act(($event) => { vm.readFilter = 'unread'; vm.onFilterChange(); })}">
              Non lues (${vm.unreadCount()})
            </button>
            <button class="px-2.5 py-1 rounded-full font-medium shrink-0 transition-colors${(vm.topicFilter === 'verified') ? ' bg-emerald-50' : ''}${(vm.topicFilter === 'verified') ? ' text-emerald-800' : ''}${(vm.topicFilter === 'verified') ? ' border' : ''}${(vm.topicFilter === 'verified') ? ' border-emerald-200' : ''}${(vm.topicFilter !== 'verified') ? ' bg-slate-100' : ''}${(vm.topicFilter !== 'verified') ? ' text-slate-700' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTopic('verified'); })}">Artisans validés</button>
            <button class="px-2.5 py-1 rounded-full font-medium shrink-0 transition-colors${(vm.topicFilter === 'reviews') ? ' bg-rose-50' : ''}${(vm.topicFilter === 'reviews') ? ' text-rose-800' : ''}${(vm.topicFilter !== 'reviews') ? ' bg-slate-100' : ''}${(vm.topicFilter !== 'reviews') ? ' text-slate-700' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTopic('reviews'); })}">Avis contestés</button>
            <button class="px-2.5 py-1 rounded-full font-medium shrink-0 transition-colors${(vm.topicFilter === 'subscriptions') ? ' bg-emerald-50' : ''}${(vm.topicFilter === 'subscriptions') ? ' text-emerald-800' : ''}${(vm.topicFilter !== 'subscriptions') ? ' bg-slate-100' : ''}${(vm.topicFilter !== 'subscriptions') ? ' text-slate-700' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTopic('subscriptions'); })}">Abonnements</button>
            <button class="px-2.5 py-1 rounded-full font-medium shrink-0 transition-colors${(vm.topicFilter === 'system') ? ' bg-emerald-50' : ''}${(vm.topicFilter === 'system') ? ' text-emerald-800' : ''}${(vm.topicFilter !== 'system') ? ' bg-slate-100' : ''}${(vm.topicFilter !== 'system') ? ' text-slate-700' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTopic('system'); })}">Santé du système</button>
          </div>
        </div>

        
        
        
        <div class="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden divide-y divide-slate-100">
          
          
          <div class="px-6 py-3.5 bg-slate-50/70 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
            <span>FLUX CHRONOLOGIQUE DES ÉVÉNEMENTS SYSTÈME</span>
            <span>Trié par date décroissante (plus récent d'abord)</span>
          </div>


${vm.each(vm.paged()).length ? vm.each(vm.paged()).map((note, $index) => html`
          <div class="p-5 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 relative${(!note.read_at) ? ' bg-emerald-50' : ''}">
            ${(!note.read_at) ? html`
            <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500"></div>
            ` : ''}
            <div class="flex items-start gap-4 pl-2">
              <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 shadow-sm">
                <span class="material-symbols-outlined">notifications</span>
              </div>
              <div class="space-y-1">
                <div class="flex items-center gap-2.5 flex-wrap">
                  <span class="text-xs font-bold text-slate-900 tracking-tight">${note.title}</span>
                  <span class="text-xs text-slate-500 font-medium">${vm.date(note.created_at, 'short')}</span>
                </div>
                <p class="text-sm font-semibold text-slate-800">${note.body}</p>
              </div>
            </div>
            <div class="flex items-center gap-2 pl-14 md:pl-0 shrink-0">
              ${(!note.read_at) ? html`
              <button class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg shadow-sm" type="button" data-click="${vm.act(($event) => { vm.mark(note); })}">Marquer comme lu</button>
              ` : ''}
            </div>
          </div>
`) : html`
          <div class="p-8 text-center text-slate-500 text-sm">Aucune notification.</div>
`}
        </div>

        
        
        <div class="bg-white px-6 py-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div class="text-xs text-slate-500 font-medium">
            Affichage de <span class="font-bold text-slate-800">${vm.pager.from(vm.visible.length)} à ${vm.pager.to(vm.visible.length)}</span> sur <span class="font-bold text-slate-800">${vm.visible.length} notifications</span>
          </div>
          <div class="flex items-center gap-2 self-center sm:self-auto">
            <button class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-400 bg-slate-50 flex items-center gap-1" type="button" ${(vm.pager.page === 1) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.prev(); })}">Précédent</button>
            <div class="flex items-center gap-1">
              ${vm.each(vm.pager.pages(vm.visible.length)).map((n, $index) => html`
              <button class="w-8 h-8 rounded-lg text-xs font-bold${(vm.pager.page === n) ? ' bg-emerald-700' : ''}${(vm.pager.page === n) ? ' text-white' : ''}" type="button" data-click="${vm.act(($event) => { vm.pager.go(n); })}">${n}</button>
              `)}
            </div>
            <button class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 shadow-sm flex items-center gap-1 transition-colors" type="button" ${(vm.pager.page >= vm.pager.totalPages(vm.visible.length)) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.pager.next(vm.visible.length); })}">Suivant</button>
          </div>
        </div>

      </div>
    </main>`;
