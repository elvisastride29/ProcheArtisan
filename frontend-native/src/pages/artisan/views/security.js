// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
      <div class="max-w-5xl mx-auto space-y-8">

        
        <div>
          
          <nav class="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
            <span class="hover:text-slate-700 cursor-pointer">Espace Artisan</span>
            <svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6">
</polyline>
            </svg>
            <span class="text-slate-800 font-semibold">Sécurité</span>
          </nav>
          <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Sécurité</h2>
          <p class="text-sm sm:text-base text-slate-600 mt-1">Protégez votre compte et gérez vos sessions.</p>
        </div>

        
        <div class="p-4 sm:p-5 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-start gap-3.5 text-blue-900">
          <div class="p-2 rounded-xl bg-blue-100/70 text-blue-700 shrink-0 mt-0.5">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10">
</circle>
              <line x1="12" y1="16" x2="12" y2="12">
</line>
              <line x1="12" y1="8" x2="12.01" y2="8">
</line>
            </svg>
          </div>
          <div class="text-xs sm:text-sm text-blue-900/90 leading-relaxed">
            <strong class="font-semibold text-blue-950">Protection de vos accès :</strong> Cette page est strictement dédiée à la mise à jour de vos identifiants de sécurité et au contrôle de vos appareils connectés. Pour modifier vos coordonnées ou votre photo, rendez-vous sur <a class="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800" href="/artisan/account">Mon compte</a>. Pour votre bio et vos tarifs visibles par les clients, accédez à <a class="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800" href="/artisan/profile">Mon profil professionnel</a>.
          </div>
        </div>

        
        <div class=" p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between${(!vm.saved) ? ' hidden' : ''}" id="successBanner">
          <div class="flex items-center gap-3">
            <div class="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <svg class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
            </div>
            <p class="text-sm font-medium" id="successText">Votre mot de passe a été modifié avec succès.</p>
          </div>
          <button class="text-emerald-700 hover:text-emerald-900 text-sm font-medium" type="button" data-click="${vm.act(($event) => { vm.saved = ''; })}">
            Fermer
          </button>
        </div>

        
        
        
        <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div class="p-6 sm:p-7 border-b border-slate-100">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2">
</rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4">
</path>
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-slate-900">Modifier votre mot de passe</h3>
                <p class="text-xs sm:text-sm text-slate-500 mt-0.5">Utilisez un mot de passe suffisamment long et difficile à deviner.</p>
              </div>
            </div>
          </div>

          <form class="p-6 sm:p-7 space-y-6" id="passwordForm" data-submit="${vm.act(($event) => { vm.save(); })}">
            
            
            <div class="max-w-xl">
              <label class="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5" for="current_password">
                Mot de passe actuel <span class="text-rose-500">*</span>
              </label>
              <div class="relative">
                <input class="w-full px-4 py-2.5 pr-11 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-[#0d8a58] transition-all text-slate-900 placeholder:text-slate-400 font-sans" type="${vm.showCurrent ? 'text' : 'password'}" id="current_password" name="current_password" required placeholder="********" data-value="${vm.current_password ?? ''}" data-input="${vm.act(($event) => { vm.current_password = vm.typed(vm.current_password, $event.target.value); })}">
                <button class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none" type="button" aria-label="Afficher ou masquer le mot de passe" data-click="${vm.act(($event) => { vm.showCurrent = !vm.showCurrent; })}">
                  <svg class="w-4 h-4 eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z">
</path>
                    <circle cx="12" cy="12" r="3">
</circle>
                  </svg>
                </button>
              </div>
              <p class="text-[11px] text-slate-400 mt-1">Requis par l'API REST pour authentifier la mise à jour.</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">
              
              <div>
                <label class="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5" for="new_password">
                  Nouveau mot de passe <span class="text-rose-500">*</span>
                </label>
                <div class="relative">
                  <input class="w-full px-4 py-2.5 pr-11 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-[#0d8a58] transition-all text-slate-900 placeholder:text-slate-400 font-sans" type="${vm.showNew ? 'text' : 'password'}" id="new_password" name="password" required minlength="8" placeholder="********" data-value="${vm.password ?? ''}" data-input="${vm.act(($event) => { vm.password = vm.typed(vm.password, $event.target.value); })}">
                  <button class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none" type="button" aria-label="Afficher ou masquer le mot de passe" data-click="${vm.act(($event) => { vm.showNew = !vm.showNew; })}">
                    <svg class="w-4 h-4 eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z">
</path>
                      <circle cx="12" cy="12" r="3">
</circle>
                    </svg>
                  </button>
                </div>

                
                <div class="mt-2 space-y-1.5">
                  <div class="flex items-center justify-between text-[11px]">
                    <span class="text-slate-500 font-medium">Robustesse :</span>
                    <span class="font-semibold text-slate-500" id="strengthText">${vm.strengthLabel()}</span>
                  </div>
                  <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden flex gap-1">
                    <div class="h-full w-1/4 bg-slate-200 rounded-full transition-colors" id="bar1">
</div>
                    <div class="h-full w-1/4 bg-slate-200 rounded-full transition-colors" id="bar2">
</div>
                    <div class="h-full w-1/4 bg-slate-200 rounded-full transition-colors" id="bar3">
</div>
                    <div class="h-full w-1/4 bg-slate-200 rounded-full transition-colors" id="bar4">
</div>
                  </div>
                </div>
              </div>

              
              <div>
                <label class="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5" for="new_password_confirmation">
                  Confirmer le nouveau mot de passe <span class="text-rose-500">*</span>
                </label>
                <div class="relative">
                  <input class="w-full px-4 py-2.5 pr-11 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-[#0d8a58] transition-all text-slate-900 placeholder:text-slate-400 font-sans" type="${vm.showConfirm ? 'text' : 'password'}" id="new_password_confirmation" name="password_confirmation" required minlength="8" placeholder="********" data-value="${vm.password_confirmation ?? ''}" data-input="${vm.act(($event) => { vm.password_confirmation = vm.typed(vm.password_confirmation, $event.target.value); })}">
                  <button class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none" type="button" aria-label="Afficher ou masquer le mot de passe" data-click="${vm.act(($event) => { vm.showConfirm = !vm.showConfirm; })}">
                    <svg class="w-4 h-4 eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z">
</path>
                      <circle cx="12" cy="12" r="3">
</circle>
                    </svg>
                  </button>
                </div>
                ${(vm.mismatch()) ? html`
                  <p class="text-[11px] text-rose-600 font-medium mt-1.5">
                    Les deux mots de passe ne correspondent pas.
                  </p>
                ` : ''}
              </div>
            </div>

            
            <div class="bg-slate-50/80 border border-slate-200/60 rounded-xl p-4 max-w-2xl">
              <p class="text-xs font-bold text-slate-700 mb-2">Critères recommandés pour votre sécurité :</p>
              <ul class="space-y-1.5 text-xs text-slate-600">
                <li class="flex items-center gap-2">
                  <svg class="w-3.5 h-3.5 text-emerald-600 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  Au moins 8 caractères
                </li>
                <li class="flex items-center gap-2">
                  <svg class="w-3.5 h-3.5 text-emerald-600 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  �0viter un mot de passe trop facile à deviner (dates de naissance, séquences 123456)
                </li>
                <li class="flex items-center gap-2">
                  <svg class="w-3.5 h-3.5 text-emerald-600 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  Ne pas réutiliser un ancien mot de passe déjà utilisé ailleurs
                </li>
              </ul>
            </div>

            
            <div class="pt-2 flex flex-wrap items-center gap-3">
              <button class="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl bg-[#0d8a58] hover:bg-[#0a7047] text-white shadow-sm shadow-emerald-700/25 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-600" type="submit" id="submitBtn">
                <span>Modifier le mot de passe</span>
${(vm.error) ? html` <p class="text-xs text-rose-600 w-full">${vm.error}</p> ` : ''}
              </button>
              <button class="px-4 py-2.5 text-sm font-medium rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors" type="button" data-click="${vm.act(($event) => { vm.current_password = ''; vm.password = ''; vm.password_confirmation = ''; vm.error = ''; vm.saved = ''; })}">
                Annuler
              </button>
            </div>
          </form>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div class="p-6 sm:p-7 border-b border-slate-100">
            <div class="flex items-center gap-2.5">
                <div class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <h3 class="text-lg font-bold text-slate-900">Session actuelle</h3>
            </div>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">Vous etes connecte sur cet appareil. La gestion multi-sessions n'est pas encore disponible.</p>
          </div>
          <div class="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p class="text-sm text-slate-700">Cet appareil · session active</p>
            <button class="px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50" type="button" data-click="${vm.act(($event) => { vm.auth.logout(); })}">Se deconnecter</button>
          </div>
        </div>

        
        
        
        <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-7">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z">
</path>
              </svg>
            </div>
            <div>
              <h3 class="text-lg font-bold text-slate-900">Protégez votre compte</h3>
              <p class="text-xs sm:text-sm text-slate-500">Recommandations professionnelles de ProcheArtisan pour garantir la sécurité de vos chantiers.</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            
            <div class="p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">1</div>
              <div>
                <h4 class="text-xs sm:text-sm font-bold text-slate-800">Utilisez un mot de passe unique</h4>
                <p class="text-xs text-slate-500 mt-0.5">Ne reprenez pas le mot de passe de vos boîtes e-mails ou réseaux sociaux personnels.</p>
              </div>
            </div>

            <div class="p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">2</div>
              <div>
                <h4 class="text-xs sm:text-sm font-bold text-slate-800">Ne partagez jamais votre mot de passe</h4>
                <p class="text-xs text-slate-500 mt-0.5">L'équipe ProcheArtisan ne vous demandera jamais votre mot de passe par téléphone ou WhatsApp.</p>
              </div>
            </div>

            <div class="p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">3</div>
              <div>
                <h4 class="text-xs sm:text-sm font-bold text-slate-800">Déconnectez-vous sur les appareils partagés</h4>
                <p class="text-xs text-slate-500 mt-0.5">Fermez toujours votre session si vous consultez vos devis depuis un cybercafé ou l'appareil d'un tiers.</p>
              </div>
            </div>

            <div class="p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">4</div>
              <div>
                <h4 class="text-xs sm:text-sm font-bold text-slate-800">Déconnectez-vous si l�"appareil n�"est pas le vôtre</h4>
                <p class="text-xs text-slate-500 mt-0.5">Utilisez « Se déconnecter » dans le menu ou sur cette page dès que vous quittez un appareil partagé.</p>
              </div>
            </div>

          </div>
        </div>

        
        
        
        <div class="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <h4 class="text-sm font-bold text-slate-900">Vous souhaitez supprimer votre compte ?</h4>
            <p class="text-xs sm:text-sm text-slate-500">
              La gestion de la suppression définitive du compte et de vos données légales est centralisée sur votre page personnelle.
            </p>
          </div>
          <a class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 px-4 py-2.5 rounded-xl border border-slate-200 transition-colors shrink-0" href="/artisan/account">
            <span>Gérer la suppression du compte</span>
            <svg class="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6">
</polyline>
            </svg>
          </a>
        </div>

        
        <div class="hidden rounded-2xl border border-slate-200 bg-white p-5">
          <details class="group">
            <summary class="flex items-center justify-between cursor-pointer font-semibold text-xs sm:text-sm text-slate-700 select-none">
              <span class="flex items-center gap-2">
                <svg class="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16.5 9.4 7.55 4.24a1.78 1.78 0 0 0-2.5 1.55v12.42a1.78 1.78 0 0 0 2.5 1.55L16.5 14.6a1.78 1.78 0 0 0 0-3.2z">
</path>
                </svg>
                Spécifications d'intégration API REST &amp; Laravel Sanctum
              </span>
              <span class="text-xs text-slate-400 group-open:rotate-180 transition-transform">��</span>
            </summary>
            <div class="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-2 leading-relaxed">
              <p>
<strong>Architecture Backend :</strong> Routes protégées par le middleware <code class="bg-slate-100 px-1 py-0.5 rounded text-emerald-800">auth:sanctum</code> avec contrôle strict de possession des tokens :</p>
              <ul class="list-disc pl-5 space-y-1 text-slate-500">
                <li>
<code class="text-slate-700 font-mono">GET /api/sessions</code> : récupération de la liste des sessions avec user-agent parsé et horodatage.</li>
                <li>
<code class="text-slate-700 font-mono">POST /api/change-password</code> : vérification <code class="text-slate-600 font-mono">Hash::check($current, $user->password)</code> puis hachage Bcrypt/Argon2.</li>
                <li>
<code class="text-slate-700 font-mono">DELETE /api/sessions/&#123;id&#125;</code> : révocation du token Sanctum ciblé sans toucher à la session active.</li>
                <li>
<code class="text-slate-700 font-mono">POST /api/logout-other-sessions</code> : révocation de tous les <code class="text-slate-600 font-mono">personal_access_tokens</code> sauf le jeton courant.</li>
              </ul>
            </div>
          </details>
        </div>

      </div>
    </main>
`;
