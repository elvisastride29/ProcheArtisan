// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">

        
        <div class="bg-blue-50/70 border border-blue-200/80 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <div class="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <div>
              <h4 class="text-xs font-bold text-blue-900">Espace personnel Administrateur</h4>
              <p class="text-xs text-blue-700 mt-0.5">
                Cette page gère exclusivement vos identifiants d'opérateur personnel. Pour configurer les règles globales de l'écosystème ProcheArtisan, rendez-vous dans les <a class="font-bold underline hover:text-blue-900" href="/admin/settings">Paramètres généraux</a>.
              </p>
            </div>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <a class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-xs font-semibold text-blue-800 hover:bg-blue-50 shadow-2xs transition-colors" href="/admin/security">
              <svg class="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
              <span>Sécurité & Sessions</span>
            </a>
          </div>
        </div>

        
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              Mon profil
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-brand border border-emerald-100">
                Compte opérationnel
              </span>
            </h1>
            <p class="text-sm text-slate-500 mt-1">Gérez les informations personnelles de votre compte administrateur ProcheArtisan.</p>
          </div>
          
          <div class="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-200 text-brand text-xs font-semibold rounded-lg shadow-2xs" id="statusToast">
            <svg class="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Données synchronisées
          </div>
        </div>

        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          
          <div class="lg:col-span-4 space-y-6">
            
            
            <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-6 text-center relative overflow-hidden">
              <div class="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand to-emerald-500">
</div>

              
              <div class="relative inline-block mt-2">
                <div class="w-24 h-24 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-2xl ring-4 ring-slate-50 shadow-md mx-auto">
                  ${vm.initialsOf()}
                </div>
                
                <div class="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center shadow-sm ring-2 ring-white" title="Rôle vérifié">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                </div>
              </div>

              
              <div class="mt-4">
                <h2 class="text-lg font-bold text-slate-900">${vm.auth.user()?.first_name} ${vm.auth.user()?.last_name}</h2>
                <div class="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  <span class="w-1.5 h-1.5 rounded-full bg-brand">
</span>
                  Administrateur Système
                </div>
                <p class="text-xs text-slate-500 mt-2 font-medium">${vm.auth.user()?.email}</p>
                <p class="text-xs text-slate-400 mt-0.5 font-mono">${vm.auth.user()?.phone || '—'}</p>
              </div>

              
              <div class="mt-6 pt-5 border-t border-slate-100 flex flex-col gap-2">
                <label class="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors shadow-2xs">
                  <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <span>Modifier la photo</span>
                  <input class="hidden" type="file" accept="image/png, image/jpeg, image/webp">
                </label>
                <span class="text-[11px] text-slate-400">JPG, PNG ou WebP. Max 2 Mo.</span>
              </div>
            </div>

            
            <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-6">
              <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <svg class="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                  Informations du compte
                </h3>
                <span class="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">Administrateur</span>
              </div>

              <dl class="space-y-3.5 text-xs">
                <div class="flex items-center justify-between">
                  <dt class="text-slate-500 font-medium">Identifiant unique</dt>
                  <dd class="font-mono font-bold text-slate-800 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">ADM-2026-001</dd>
                </div>
                <div class="flex items-center justify-between">
                  <dt class="text-slate-500 font-medium">Rôle assigné</dt>
                  <dd class="font-semibold text-slate-800">Super-Administrateur</dd>
                </div>
                <div class="flex items-center justify-between">
                  <dt class="text-slate-500 font-medium">Périmètre</dt>
                  <dd class="font-medium text-slate-700">National (Bénin)</dd>
                </div>
                <div class="flex items-center justify-between">
                  <dt class="text-slate-500 font-medium">Compte créé le</dt>
                  <dd class="font-medium text-slate-700">15 Janvier 2025</dd>
                </div>
                <div class="flex items-center justify-between">
                  <dt class="text-slate-500 font-medium">Dernière connexion</dt>
                  <dd class="font-medium text-slate-700">Aujourd'hui, 08:42</dd>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                  <dt class="text-slate-500 font-medium">Statut du compte</dt>
                  <dd class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-brand">
                    <span class="w-1.5 h-1.5 rounded-full bg-brand">
</span>
                    Actif & Certifié
                  </dd>
                </div>
              </dl>
            </div>

          </div>

          
          <div class="lg:col-span-8 space-y-6">

            <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-6 md:p-7">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-5 border-b border-slate-100 gap-2">
                <div>
                  <h2 class="text-base font-bold text-slate-900">Informations personnelles</h2>
                  <p class="text-xs text-slate-500 mt-0.5">Ces informations sont utilisées pour identifier votre compte administrateur et signer vos actions dans le journal d'audit.</p>
                </div>
                <span class="text-[11px] text-slate-400 font-medium">
                  <span class="text-red-500">*</span> Champs obligatoires
                </span>
              </div>

              
              <form class="mt-6 space-y-5" data-submit="${vm.act(($event) => { vm.save(); })}">
                
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">
                      Prénom <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <input class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all shadow-2xs" type="text" required name="first_name" placeholder="Votre prénom" data-value="${vm.first_name ?? ''}" data-input="${vm.act(($event) => { vm.first_name = vm.typed(vm.first_name, $event.target.value); })}">
                    </div>
                    <p class="text-[11px] text-slate-400 mt-1">Prénom usuel affiché dans l'interface.</p>
                  </div>

                  <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">
                      Nom de famille <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <input class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all shadow-2xs" type="text" required name="last_name" placeholder="Votre nom" data-value="${vm.last_name ?? ''}" data-input="${vm.act(($event) => { vm.last_name = vm.typed(vm.last_name, $event.target.value); })}">
                    </div>
                    <p class="text-[11px] text-slate-400 mt-1">Nom officiel enregistré pour les audits.</p>
                  </div>
                </div>

                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">
                      Adresse email professionnelle <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <input class="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none shadow-2xs" type="email" required value="${vm.auth.user()?.email}" readonly placeholder="nom&#64;procheartisan.bj">
                      <svg class="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
                      </svg>
                    </div>
                    <p class="text-[11px] text-slate-400 mt-1">Utilisée pour vos alertes administratives et la connexion.</p>
                  </div>

                  <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">
                      Numéro de téléphone <span class="text-slate-400 font-normal">(Optionnel)</span>
                    </label>
                    <div class="relative">
                      <input class="w-full pl-9 pr-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all shadow-2xs font-mono" type="tel" name="phone" placeholder="+229 00 00 00 00" data-value="${vm.phone ?? ''}" data-input="${vm.act(($event) => { vm.phone = vm.typed(vm.phone, $event.target.value); })}">
                      <svg class="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                      </svg>
                    </div>
                    <p class="text-[11px] text-slate-400 mt-1">Format compatible indicatif Bénin (+229).</p>
                  </div>
                </div>

                
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1.5">
                    Fonction & Titre officiel <span class="text-slate-400 font-normal">(Géré par le système)</span>
                  </label>
                  <div class="relative">
                    <input class="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-600 cursor-not-allowed select-all" type="text" readonly value="Super-Administrateur / Direction des Opérations">
                    <svg class="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    <span class="absolute right-3 top-2.5 text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                      <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                      </svg>
                      Lecture seule
                    </span>
                  </div>
                  <p class="text-[11px] text-slate-400 mt-1">Votre rôle et vos privilèges d'accès sont définis par l'administration.</p>
                </div>

                
                <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-brand text-xs font-medium flex items-center justify-between${(!vm.saved) ? ' hidden' : ''}" id="saveAlert">
                  <div class="flex items-center gap-2.5">
                    <svg class="w-4 h-4 text-brand flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <span>
<strong>Succès :</strong> Votre profil a été mis à jour avec succès.</span>
                  </div>
                  <button class="text-slate-400 hover:text-slate-600" type="button">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                  </button>
                </div>

                
                <div class="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div class="text-[11px] text-slate-400 flex items-center gap-1.5 order-2 sm:order-1">
                    <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    Dernière modification enregistrée le 04 Mars 2025 à 14:18
                  </div>

                  <div class="flex items-center gap-3 w-full sm:w-auto order-1 sm:order-2">
                    <button class="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors" type="button">
                      Annuler
                    </button>
                    <button class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-700 text-xs font-bold text-white shadow-sm shadow-brand/25 transition-all" type="submit">
                      <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span>Enregistrer les modifications</span>
                    </button>
                  </div>
                </div>

              </form>
            </div>

            
            <div class="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-xl bg-emerald-50 text-brand flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-xs font-bold text-slate-900">Sécurité du compte & Authentification</h3>
                  <p class="text-xs text-slate-500 mt-0.5">
                    Modifiez votre mot de passe, activez l'authentification à double facteur (2FA) et supervisez vos sessions actives.
                  </p>
                </div>
              </div>
              <a class="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-colors shadow-2xs" href="/admin/security">
                <span>Gérer la sécurité</span>
                <svg class="w-3.5 h-3.5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </a>
            </div>

          </div>

        </div>

      </main>`;
