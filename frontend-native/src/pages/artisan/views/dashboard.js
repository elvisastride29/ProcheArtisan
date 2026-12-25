// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto bg-surface font-body-md text-on-surface p-4 sm:p-6 lg:p-8">
      <div class="max-w-7xl mx-auto space-y-6">

        
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-1">
          <div>
            <h2 class="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">Bonjour, ${vm.firstName() || "artisan"}</h2>
            <p class="font-body-md text-body-md text-on-surface-variant mt-1">Voici un aperçu de votre activité sur ProcheArtisan.</p>
          </div>
          <div class="flex items-center gap-2 text-xs font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm w-fit">
            <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z">
</path>
            </svg>
            <span>${vm.today()}</span>
          </div>
        </div>

        
        
        ${(!vm.profileComplete()) ? html`
        <section class="bg-gradient-to-r from-emerald-50 via-white to-white border border-emerald-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div class="space-y-2 max-w-2xl">
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold">!</span>
              <h3 class="text-base sm:text-lg font-bold text-slate-900">Complétez votre profil professionnel</h3>
              <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-brand-700">Profil complété à ${vm.completenessPct()} %</span>
            </div>
            <p class="text-sm text-slate-600">
              Un profil complet permet aux clients de mieux comprendre vos services et votre expérience.
            </p>
            
            <div class="w-full bg-slate-200 rounded-full h-2.5 max-w-md overflow-hidden mt-2">
              <div class="bg-brand-500 h-2.5 rounded-full" style="width:${vm.completenessPct()}%">
</div>
            </div>
            <p class="text-xs text-slate-500">Éléments restants suggérés : ajouter 2 réalisations photos récentes et préciser vos horaires.</p>
          </div>
          <div class="shrink-0 w-full md:w-auto">
            <a class="inline-flex items-center justify-center w-full md:w-auto px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold shadow-sm shadow-brand-500/20 transition-colors" href="/artisan/profile">
              <span>Compléter mon profil</span>
              <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3">
</path>
              </svg>
            </a>
          </div>
        </section>
        ` : ''}

        
        
        <section aria-label="Statistiques principales">
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            
            
            <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-emerald-300 transition-colors">
              <div class="flex items-center justify-between">
                <span class="text-xs sm:text-sm font-medium text-slate-500">Demandes en attente</span>
                <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z">
</path>
                  </svg>
                </div>
              </div>
              <div class="mt-3">
                <span class="text-3xl font-extrabold text-slate-900 tracking-tight">${vm.count("pending")}</span>
                <div class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500">
</span>
                  <span>À traiter</span>
                </div>
              </div>
            </div>

            
            <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-emerald-300 transition-colors">
              <div class="flex items-center justify-between">
                <span class="text-xs sm:text-sm font-medium text-slate-500">Demandes acceptées</span>
                <div class="w-10 h-10 rounded-xl bg-emerald-50 text-brand-600 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z">
</path>
                  </svg>
                </div>
              </div>
              <div class="mt-3">
                <span class="text-3xl font-extrabold text-slate-900 tracking-tight">${vm.count("accepted")}</span>
                <div class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500">
</span>
                  <span>En cours</span>
                </div>
              </div>
            </div>

            
            <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-emerald-300 transition-colors">
              <div class="flex items-center justify-between">
                <span class="text-xs sm:text-sm font-medium text-slate-500">Prestations terminées</span>
                <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7">
</path>
                  </svg>
                </div>
              </div>
              <div class="mt-3">
                <span class="text-3xl font-extrabold text-slate-900 tracking-tight">${vm.count("completed")}</span>
                <div class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <span>Terminées</span>
                </div>
              </div>
            </div>

            
            <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-emerald-300 transition-colors">
              <div class="flex items-center justify-between">
                <span class="text-xs sm:text-sm font-medium text-slate-500">Avis reçus</span>
                <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z">
</path>
                  </svg>
                </div>
              </div>
              <div class="mt-3">
                <div class="flex items-baseline gap-2">
                  <span class="text-3xl font-extrabold text-slate-900 tracking-tight">${vm.reviews.length}</span>
                  <span class="text-xs font-bold text-emerald-600">${vm.profile?.rating_average || "—"} / 5</span>
                </div>
                <div class="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <span>Avis clients</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        
        <section class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500">Actions rapides</h3>
            <span class="text-xs text-slate-400">Raccourcis gestion</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            <a class="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2.5 p-3 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-emerald-50/50 text-slate-700 hover:text-brand-700 transition-all group" href="/artisan/services">
              <div class="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-brand-500 group-hover:text-white flex items-center justify-center text-slate-600 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6">
</path>
                </svg>
              </div>
              <span class="text-xs sm:text-sm font-semibold text-center sm:text-left">Ajouter un service</span>
            </a>

            <a class="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2.5 p-3 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-emerald-50/50 text-slate-700 hover:text-brand-700 transition-all group" href="/artisan/achievements">
              <div class="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-brand-500 group-hover:text-white flex items-center justify-center text-slate-600 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z">
</path>
                </svg>
              </div>
              <span class="text-xs sm:text-sm font-semibold text-center sm:text-left">Ajouter une réalisation</span>
            </a>

            <a class="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2.5 p-3 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-emerald-50/50 text-slate-700 hover:text-brand-700 transition-all group" href="/artisan/requests/available">
              <div class="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-brand-500 group-hover:text-white flex items-center justify-center text-slate-600 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z">
</path>
                </svg>
              </div>
              <span class="text-xs sm:text-sm font-semibold text-center sm:text-left">Demandes disponibles</span>
            </a>

            <a class="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2.5 p-3 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-emerald-50/50 text-slate-700 hover:text-brand-700 transition-all group" href="/artisan/requests">
              <div class="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-brand-500 group-hover:text-white flex items-center justify-center text-slate-600 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2">
</path>
                </svg>
              </div>
              <span class="text-xs sm:text-sm font-semibold text-center sm:text-left">Voir mes demandes</span>
            </a>

            <a class="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2.5 p-3 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-emerald-50/50 text-slate-700 hover:text-brand-700 transition-all group" href="/artisan/profile">
              <div class="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-brand-500 group-hover:text-white flex items-center justify-center text-slate-600 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z">
</path>
                </svg>
              </div>
              <span class="text-xs sm:text-sm font-semibold text-center sm:text-left">Modifier mon profil</span>
            </a>

          </div>
        </section>

        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

          
          <div class="lg:col-span-2 space-y-6">

            
            <section class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h3 class="text-base font-bold text-slate-900">Demandes récentes</h3>
                  <p class="text-xs sm:text-sm text-slate-500">Les dernières demandes envoyées par des clients.</p>
                </div>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 w-fit">
                  ${vm.count("pending")} nouvelles à traiter
                </span>
              </div>

              
              <div class="divide-y divide-slate-100">
${vm.each(vm.recentRequests()).length ? vm.each(vm.recentRequests()).map((r, $index) => html`
                <div class="p-4 sm:p-5 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div class="flex items-start sm:items-center gap-3.5">
                    <div class="w-11 h-11 rounded-full bg-emerald-100 text-brand-700 font-bold flex items-center justify-center shrink-0 text-sm">
                      ${vm.initialsOf(r.client_name_snapshot)}
                    </div>
                    <div class="space-y-0.5">
                      <div class="flex items-center gap-2">
                        <span class="font-bold text-slate-900 text-sm">${r.client_name_snapshot || 'Client'}</span>
                        <span class=" ${vm.statusBadgeClass(r.status)}">${vm.statusLabel(r.status)}</span>
                      </div>
                      <p class="text-sm font-semibold text-slate-800">${r.title}</p>
                      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                        <span>${r.city} ${r.district}</span>
                        <span>•</span>
                        <span>${vm.date(r.created_at, 'd MMM y, HH:mm')}</span>
                      </div>
                    </div>
                  </div>
                  <a class="px-3.5 py-2 rounded-lg bg-emerald-50 hover:bg-brand-500 hover:text-white text-brand-700 text-xs font-bold transition-colors" href="/artisan/requests/${r.id}">
                    Voir la demande
                  </a>
                </div>
              `) : html`
                <p class="p-5 text-sm text-slate-500">Aucune demande pour le moment.</p>
              `}
              </div>
              
              <div class="p-4 bg-slate-50/75 border-t border-slate-100 text-center">
                <a class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors" href="/artisan/requests">
                  <span>Voir toutes mes demandes (${vm.count("pending")} en attente)</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
                  </svg>
                </a>
              </div>
            </section>

            
            <section class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div class="flex items-center justify-between mb-4">
                <div>
                  <h3 class="text-base font-bold text-slate-900">Mes services</h3>
                  <p class="text-xs text-slate-500">Aperçu des prestations visibles par les clients.</p>
                </div>
                <a class="text-xs font-bold text-brand-600 hover:text-brand-700" href="/artisan/services">Gérer mes services</a>
              </div>

              
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
${vm.each(vm.previewOffers()).length ? vm.each(vm.previewOffers()).map((o, $index) => html`
                <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white transition-colors">
                  <div class="flex items-center justify-between mb-1.5">
                    <span class="text-[10px] uppercase font-bold text-brand-600 bg-emerald-50 px-2 py-0.5 rounded">${vm.profile?.category?.name}</span>
                    <span class="w-2 h-2 rounded-full${(!o.is_active) ? ' bg-slate-300' : ''}${(o.is_active) ? ' bg-emerald-500' : ''}"></span>
                  </div>
                  <h4 class="font-bold text-slate-900 text-sm">${o.service.name}</h4>
                  <p class="text-xs text-slate-500 mt-1">${o.service.description || (o.is_active ? 'Visible par les clients' : 'Masqué')}</p>
                </div>
              `) : html`
                <p class="text-sm text-slate-500 col-span-full">Aucun service configuré.</p>
              `}
              </div>
            </section>

            
            <section class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div class="flex items-center justify-between mb-4">
                <div>
                  <h3 class="text-base font-bold text-slate-900">Mes avis récents</h3>
                  <p class="text-xs text-slate-500">Les dernières évaluations laissées par vos clients.</p>
                </div>
                <a class="text-xs font-bold text-brand-600 hover:text-brand-700" href="/artisan/reviews">Voir tous mes avis</a>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
${vm.each(vm.recentReviews()).length ? vm.each(vm.recentReviews()).map((rv, $index) => html`
                <div class="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-2">
                  <div class="flex items-center justify-between">
                    <div class="flex text-amber-400 text-xs">${vm.stars(rv.rating)}</div>
                    <span class="text-[11px] text-slate-400">${vm.date(rv.created_at, 'd MMM y')}</span>
                  </div>
                  <p class="text-xs text-slate-700 italic">« ${rv.comment || 'Sans commentaire'} »</p>
                  <div class="pt-1 text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    <span class="w-5 h-5 rounded-full bg-emerald-200 text-brand-800 text-[10px] flex items-center justify-center font-bold">${vm.initialsOf(rv.author_name)}</span>
                    <span>${rv.author_name || 'Client'}</span>
                  </div>
                </div>
              `) : html`
                <p class="text-sm text-slate-500 col-span-full">Aucun avis pour le moment.</p>
              `}
              </div>
            </section>

          </div>

          
          <div class="space-y-6">

            
            <section class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div class="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500">Mon profil professionnel</h3>
                <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-brand-600 border border-emerald-200">
                  ${vm.verificationLabel()}
                </span>
              </div>

              
              <div class="flex items-center gap-3.5">
                ${(vm.profile?.photo_url) ? html`
                <img class="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-sm" src="${vm.url(vm.profile?.photo_url || '')}" alt="${vm.profile?.display_name || ''}">
                ` : html`
                <div class="w-14 h-14 rounded-2xl bg-brand-50 text-brand-700 font-bold flex items-center justify-center border border-slate-200">${vm.initialsOf(vm.profile?.display_name)}</div>
                `}
                <div>
                  <h4 class="font-bold text-slate-900 text-base leading-tight">${vm.profile?.display_name || "Votre profil"}</h4>
                  <p class="text-xs text-brand-600 font-semibold">${vm.profile?.category?.name || "Catégorie à renseigner"}</p>
                  <p class="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z">
</path>
</svg>
                    ${vm.city()}
                  </p>
                </div>
              </div>

              
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span class="text-slate-500 block">Note moyenne :</span>
                  <span class="font-bold text-slate-900 text-sm">${vm.profile?.rating_average || "—"} / 5 <span class="text-amber-500">★</span>
</span>
                </div>
                <div class="text-right">
                  <span class="text-slate-500 block">Avis vérifiés :</span>
                  <span class="font-bold text-slate-900 text-sm">${vm.profile?.reviews_count || 0} avis</span>
                </div>
              </div>

              
              <div class="space-y-2 pt-1">
                <a class="flex items-center justify-center w-full px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors" href="/artisan/profile">
                  Modifier mon profil
                </a>
                <a class="flex items-center justify-center w-full px-4 py-2 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-xs font-semibold transition-colors" href="${vm.path(vm.profile ? ['/artisans', vm.profile.id] : ['/artisan/profile'])}">
                  Voir mon profil public
                </a>
              </div>
            </section>

            
            <section class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500">Mon abonnement</h3>
                <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-brand-600 border border-emerald-200">
                  ${vm.subscription?.status === 'active' ? 'Actif' : (vm.subscription ? vm.subscription.status : 'Aucun')}
                </span>
              </div>

              <div class="space-y-3 text-xs">
                <div class="flex items-center justify-between py-1 border-b border-slate-100">
                  <span class="text-slate-500">Formule actuelle</span>
                  <span class="font-bold text-slate-900">${vm.subscription?.plan?.name || "Aucune formule"}</span>
                </div>
                <div class="flex items-center justify-between py-1 border-b border-slate-100">
                  <span class="text-slate-500">Statut visibilité</span>
                  <span class="font-semibold text-emerald-600">${vm.city()}</span>
                </div>
                <div class="flex items-center justify-between py-1 border-b border-slate-100">
                  <span class="text-slate-500">Date d'expiration</span>
                  <span class="font-semibold text-slate-800">${vm.subscription?.ends_at ? vm.date(vm.subscription?.ends_at, 'd MMMM y') : '—'}</span>
                </div>
                <div class="flex items-center justify-between py-1">
                  <span class="text-slate-500">Mode de règlement</span>
                  <span class="text-slate-700">Paiement direct</span>
                </div>
              </div>

              
              <div class="p-3 bg-emerald-50/60 border border-emerald-100 rounded-xl text-[11px] text-slate-600 space-y-1">
                <div class="flex items-center gap-1.5 font-bold text-brand-700">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
</path>
</svg>
                  <span>Paiement direct artisan-client</span>
                </div>
                <p>ProcheArtisan ne prélève aucune commission sur vos travaux et ne gère pas le paiement des prestations. Vous fixez librement vos devis et encaissez directement auprès du client.</p>
              </div>

              <a class="block text-center w-full px-4 py-2 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-semibold transition-colors" href="/artisan/subscription">
                Gérer mon abonnement
              </a>
            </section>

            
            <section class="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-5 shadow-sm space-y-3">
              <div class="flex items-center gap-2">
                <div class="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-emerald-400">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z">
</path>
</svg>
                </div>
                <h4 class="text-sm font-bold">Améliorez votre visibilité</h4>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                Un profil complet, des services bien renseignés et des réalisations de qualité peuvent aider les clients à mieux comprendre votre activité.
              </p>
              <a class="inline-flex items-center text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors" href="/artisan/profile">
                <span>Améliorer mon profil</span>
                <svg class="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
</svg>
              </a>
            </section>

          </div>

        </div>

      </div>
    </main>`;
