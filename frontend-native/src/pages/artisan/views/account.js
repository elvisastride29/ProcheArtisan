// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto px-6 sm:px-10 py-8 space-y-8 bg-[#f8f9ff]">

      
      <div>
        <nav class="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
          <span class="hover:text-slate-800 transition-colors">Espace Artisan</span>
          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
</svg>
          <span class="text-slate-900 font-semibold">Mon compte</span>
        </nav>
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 class="text-2xl font-extrabold text-slate-900 tracking-tight">Mon compte</h2>
            <p class="text-sm text-slate-500 mt-0.5">Gérez les informations liées à votre compte utilisateur et vos coordonnées de contact.</p>
          </div>

          
          <div class="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium shadow-sm${(!vm.saved) ? ' hidden' : ''}" id="save-toast">
            <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7">
</path>
</svg>
            <span>Vos informations ont été mises à jour.</span>
          </div>
        </div>
      </div>

      
      <div class="p-4 rounded-xl bg-blue-50/60 border border-blue-100 flex items-start gap-3.5">
        <div class="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
</path>
</svg>
        </div>
        <div class="text-xs text-blue-900 leading-relaxed">
          <span class="font-bold text-blue-950">Séparation de vos espaces de gestion :</span> Cette page est dédiée exclusivement à votre compte personnel et vos accès. Pour mettre à jour votre bio commerciale, vos compétences et zones d'intervention destinées aux clients, rendez-vous dans <a class="font-semibold underline hover:text-blue-800" href="/artisan/profile">Mon profil professionnel</a>. Pour vos mots de passe, accédez à <a class="font-semibold underline hover:text-blue-800" href="/artisan/security">Sécurité</a>.
        </div>
      </div>

      
      <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden p-6 sm:p-8">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div class="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left w-full sm:w-auto">
            
            <div class="relative group shrink-0">
              ${(vm.photoPreview) ? html`
              <img class="w-24 h-24 rounded-2xl object-cover ring-4 ring-slate-100 border border-slate-200 shadow-sm" id="avatar-preview" src="${vm.url(vm.photoPreview)}" alt="${vm.auth.user()?.first_name}">
              ` : html`
              <div class="w-24 h-24 rounded-2xl bg-brand-50 text-brand-700 font-bold text-2xl flex items-center justify-center ring-4 ring-slate-100">${vm.initialsOf()}</div>
              `}
              <label class="absolute -bottom-2 -right-2 w-8 h-8 bg-white text-slate-700 rounded-xl border border-slate-200 shadow-md flex items-center justify-center hover:bg-slate-50 cursor-pointer transition-all hover:scale-105" for="avatar-upload" title="Modifier la photo">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z">
</path>
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z">
</path>
</svg>
              </label>
              <input class="hidden" type="file" id="avatar-upload" accept="image/png, image/jpeg, image/webp" data-change="${vm.act(($event) => { vm.onPhoto($event); })}">
            </div>

            
            <div class="space-y-1.5">
              <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h3 class="text-xl font-bold text-slate-900">${vm.auth.user()?.first_name} ${vm.auth.user()?.last_name}</h3>
                
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                  Rôle : Artisan
                </span>
                
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse">
</span>
                  Compte Actif
                </span>
              </div>
              <p class="text-sm text-slate-500 font-medium">${vm.auth.user()?.email} • ${vm.auth.user()?.phone || "Téléphone non renseigné"}</p>
              <p class="text-xs text-slate-400">Photo synchronisée avec votre profil public artisan.</p>
            </div>
          </div>

          
          <div class="flex items-center gap-2.5 w-full sm:w-auto justify-center">
            <label class="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer inline-flex items-center gap-1.5" for="avatar-upload">
              <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12">
</path>
</svg>
              <span>Changer la photo</span>
            </label>
            <button class="px-3 py-2 text-xs font-semibold rounded-lg text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors" type="button" title="Annuler la nouvelle photo" data-click="${vm.act(($event) => { vm.clearPhoto(); })}">
              Annuler la photo
            </button>
          </div>
        </div>

        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
          
          <div class="p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
</path>
</svg>
              </div>
              <div>
                <p class="text-xs text-slate-400 font-medium">Adresse e-mail du compte</p>
                <p class="text-sm font-semibold text-slate-800">${vm.auth.user()?.email}</p>
              </div>
            </div>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <svg class="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7">
</path>
</svg>
              Vérifiée
            </span>
          </div>

          
          <div class="p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
</path>
</svg>
              </div>
              <div>
                <p class="text-xs text-slate-400 font-medium">Numéro de téléphone mobile</p>
                <p class="text-sm font-semibold text-slate-800">${vm.auth.user()?.phone || "—"}</p>
              </div>
            </div>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <svg class="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7">
</path>
</svg>
              Vérifié
            </span>
          </div>
        </div>
      </div>

      
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        
        <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div>
            <h3 class="text-lg font-bold text-slate-900">Informations personnelles</h3>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">Ces informations servent à identifier votre compte utilisateur et à vous contacter pour le suivi de votre abonnement et de vos demandes.</p>
          </div>

          <form class="space-y-5" id="account-form" data-submit="${vm.act(($event) => { vm.save(); })}">
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide" for="firstname">Prénom <span class="text-red-500">*</span>
</label>
                <input class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm font-medium text-slate-900 transition-all outline-none" type="text" id="firstname" name="first_name" required data-value="${vm.first_name ?? ''}" data-input="${vm.act(($event) => { vm.first_name = vm.typed(vm.first_name, $event.target.value); })}">
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide" for="lastname">Nom <span class="text-red-500">*</span>
</label>
                <input class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm font-medium text-slate-900 transition-all outline-none" type="text" id="lastname" name="last_name" required data-value="${vm.last_name ?? ''}" data-input="${vm.act(($event) => { vm.last_name = vm.typed(vm.last_name, $event.target.value); })}">
              </div>
            </div>

            
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide" for="email">Adresse e-mail <span class="text-red-500">*</span>
</label>
                <span class="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7">
</path>
</svg>
                  Email vérifié
                </span>
              </div>
              <input class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-900 transition-all outline-none" type="email" id="email" value="${vm.auth.user()?.email}" readonly>
              <p class="text-[11px] text-slate-400">Votre adresse e-mail principale de connexion sécurisée Laravel Sanctum.</p>
            </div>

            
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wide" for="phone">Téléphone mobile <span class="text-red-500">*</span>
</label>
                <span class="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7">
</path>
</svg>
                  Numéro vérifié
                </span>
              </div>
              <div class="flex items-center rounded-xl border border-slate-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all overflow-hidden">
                <span class="px-3.5 py-2.5 bg-slate-50 border-r border-slate-200 text-xs font-bold text-slate-600 select-none flex items-center gap-1.5">
                  <span class="text-base">🇧🇯</span> +229
                </span>
                <input class="w-full px-4 py-2.5 text-sm font-medium text-slate-900 outline-none" type="tel" id="phone" name="phone" required data-value="${vm.phone ?? ''}" data-input="${vm.act(($event) => { vm.phone = vm.typed(vm.phone, $event.target.value); })}">
              </div>
              <p class="text-[11px] text-slate-400">Utilisé pour les alertes SMS et la vérification OTP de votre compte au Bénin.</p>
            </div>

            
            <div class="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p class="text-xs text-slate-400 order-2 sm:order-1">Tous les champs marqués d'une astérisque (*) sont obligatoires.</p>
              <button class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary text-white hover:bg-primary-hover font-semibold text-sm shadow-sm shadow-primary/25 transition-all flex items-center justify-center gap-2 order-1 sm:order-2" type="submit" id="save-btn">
                <svg class="hidden animate-spin -ml-1 mr-2 h-4 w-4 text-white" id="save-spinner" fill="none" viewBox="0 0 24 24">
<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4">
</circle>
<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
</path>
</svg>
                <span>Enregistrer les modifications</span>
${(vm.error) ? html` <p class="text-xs text-rose-600">${vm.error}</p> ` : ''}
              </button>
            </div>
          </form>
        </div>

        
        <div class="space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-5">
            <div>
              <h3 class="text-base font-bold text-slate-900">Informations du compte</h3>
              <p class="text-xs text-slate-500 mt-0.5">Données techniques fournies par l'API REST.</p>
            </div>

            <div class="space-y-3.5 text-xs">
              
              <div class="flex items-center justify-between py-2 border-b border-slate-100">
                <span class="text-slate-500 font-medium">Type de compte</span>
                <span class="font-bold text-slate-800">Artisan professionnel</span>
              </div>

              
              <div class="flex items-center justify-between py-2 border-b border-slate-100">
                <span class="text-slate-500 font-medium">Membre depuis</span>
                <span class="font-semibold text-slate-800">15 Juillet 2024</span>
              </div>

              
              <div class="flex items-center justify-between py-2 border-b border-slate-100">
                <span class="text-slate-500 font-medium">Statut du compte</span>
                <span class="inline-flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500">
</span> Actif
                </span>
              </div>

              
              <div class="flex items-center justify-between py-2 border-b border-slate-100">
                <span class="text-slate-500 font-medium">Dernière connexion</span>
                <span class="font-medium text-slate-700">Session en cours</span>
              </div>

              
              <div class="flex items-center justify-between py-2">
                <span class="text-slate-500 font-medium">Identifiant unique</span>
                <span class="font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">#ART-${vm.profile?.id || vm.auth.user()?.id}</span>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 leading-relaxed">
              <span class="font-semibold text-slate-700">Information :</span> Ces métadonnées sont générées et validées par le serveur de sécurité Laravel. Elles ne sont pas modifiables manuellement.
            </div>
          </div>

          
          <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Session active</h4>
            <div class="flex items-start gap-3 text-xs">
              <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<rect width="18" height="12" x="3" y="4" rx="2">
</rect>
<line x1="2" x2="22" y1="20" y2="20">
</line>
</svg>
              </div>
              <div>
                <p class="font-bold text-slate-800">Session navigateur actuelle</p>
                <p class="text-slate-500 mt-0.5">Connecté à l'espace artisan</p>
                <a class="text-primary font-semibold hover:underline mt-1 inline-block" href="/artisan/security">Gérer dans Sécurité →</a>
              </div>
            </div>
          </div>
        </div>

      </div>

      
      <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5">
        <div>
          <h3 class="text-lg font-bold text-slate-900">Gérer votre compte</h3>
          <p class="text-xs sm:text-sm text-slate-500 mt-0.5">Accédez directement aux sections spécialisées de votre espace artisan.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a class="group p-4 rounded-xl border border-slate-200 hover:border-primary/50 hover:bg-slate-50/70 transition-all flex flex-col justify-between space-y-3" href="/artisan/security">
            <div class="space-y-2">
              <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-primary/10 group-hover:text-primary flex items-center justify-center transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z">
</path>
</svg>
              </div>
              <h4 class="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">Sécurité</h4>
              <p class="text-xs text-slate-500 leading-relaxed">Modifiez votre mot de passe et gérez vos sessions actives.</p>
            </div>
            <div class="text-xs font-semibold text-primary flex items-center gap-1">
              <span>Configurer</span>
              <svg class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
</svg>
            </div>
          </a>

          <a class="group p-4 rounded-xl border border-slate-200 hover:border-primary/50 hover:bg-slate-50/70 transition-all flex flex-col justify-between space-y-3" href="/artisan/settings">
            <div class="space-y-2">
              <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-primary/10 group-hover:text-primary flex items-center justify-center transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z">
</path>
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z">
</path>
</svg>
              </div>
              <h4 class="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">Paramètres</h4>
              <p class="text-xs text-slate-500 leading-relaxed">Gérez vos préférences de notifications, alertes et langue.</p>
            </div>
            <div class="text-xs font-semibold text-primary flex items-center gap-1">
              <span>Gérer</span>
              <svg class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
</svg>
            </div>
          </a>

          
          <a class="group p-4 rounded-xl border border-slate-200 hover:border-primary/50 hover:bg-slate-50/70 transition-all flex flex-col justify-between space-y-3" href="/artisan/profile">
            <div class="space-y-2">
              <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-primary/10 group-hover:text-primary flex items-center justify-center transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z">
</path>
</svg>
              </div>
              <h4 class="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">Mon profil pro</h4>
              <p class="text-xs text-slate-500 leading-relaxed">Gérez les descriptions, métiers et informations visibles par les clients.</p>
            </div>
            <div class="text-xs font-semibold text-primary flex items-center gap-1">
              <span>Consulter</span>
              <svg class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
</svg>
            </div>
          </a>

          <a class="group p-4 rounded-xl border border-slate-200 hover:border-primary/50 hover:bg-slate-50/70 transition-all flex flex-col justify-between space-y-3" href="/artisan/subscription">
            <div class="space-y-2">
              <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-primary/10 group-hover:text-primary flex items-center justify-center transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z">
</path>
</svg>
              </div>
              <h4 class="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">Mon abonnement</h4>
              <p class="text-xs text-slate-500 leading-relaxed">Gratuit ou Premium (2 900 FCFA/mois), factures et justificatifs.</p>
            </div>
            <div class="text-xs font-semibold text-primary flex items-center gap-1">
              <span>Voir le plan</span>
              <svg class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
</svg>
            </div>
          </a>
        </div>
      </div>

      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

        
        <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 flex flex-col justify-between space-y-4">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2 text-slate-900 font-bold">
              <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1">
</path>
</svg>
              <h4>Déconnexion de l'appareil</h4>
            </div>
            <p class="text-xs text-slate-500 leading-relaxed">
              Vous pouvez vous déconnecter de votre compte sur cet appareil. Votre session sera fermée côté serveur via Laravel Sanctum.
            </p>
          </div>
          <div>
            <button class="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-xs transition-colors" type="button" data-click="${vm.act(($event) => { vm.logout(); })}">
              Se déconnecter
            </button>
          </div>
        </div>

        
        <div class="bg-red-50/50 rounded-2xl border border-red-200/80 shadow-sm p-6 flex flex-col justify-between space-y-4">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2 text-red-700 font-bold">
              <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z">
</path>
</svg>
              <h4>Zone de danger : Supprimer mon compte</h4>
            </div>
            <p class="text-xs text-red-700/80 leading-relaxed">
              La suppression de votre compte est une action définitive. Vos données professionnelles seront révoquées conformément aux obligations légales de ProcheArtisan.
            </p>
          </div>
          <div>
            <button class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-xs shadow-sm shadow-red-600/20 transition-colors" type="button" data-click="${vm.act(($event) => { vm.requestDelete(); })}">
              Demander la suppression
            </button>
            ${(vm.deleteHint) ? html`
              <p class="mt-2 text-xs text-red-800">${vm.deleteHint}</p>
            ` : ''}
          </div>
        </div>

      </div>

      
      <div class="border border-slate-200 bg-white rounded-2xl p-5">
        <details class="group">
          <summary class="flex items-center justify-between cursor-pointer list-none font-bold text-xs text-slate-700 uppercase tracking-wide">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4">
</path>
</svg>
              <span>Spécifications de Sécurité API & Backend Laravel Sanctum (Route /artisan/account)</span>
            </div>
            <svg class="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7 7">
</path>
</svg>
          </summary>
          <div class="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-3 font-mono">
            <p>
<strong class="font-sans text-slate-800">Contrôleur API :</strong> <span class="bg-slate-100 px-1.5 py-0.5 rounded">App\Http\Controllers\Api\AccountController</span>
</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
              <div class="p-2 rounded bg-slate-50 border border-slate-200">
                <span class="text-emerald-700 font-bold">GET</span> /api/me → Lecture des coordonnées et profil utilisateur
              </div>
              <div class="p-2 rounded bg-slate-50 border border-slate-200">
                <span class="text-blue-700 font-bold">PUT</span> /api/me → Mise à jour nom, prénom, email, téléphone
              </div>
              <div class="p-2 rounded bg-slate-50 border border-slate-200">
                <span class="text-purple-700 font-bold">POST</span> /api/me/photo → Upload multipart (source unique)
              </div>
              <div class="p-2 rounded bg-slate-50 border border-slate-200">
                <span class="text-amber-700 font-bold">POST</span> /api/logout → Révocation du token Sanctum actuel
              </div>
              <div class="p-2 rounded bg-red-50 border border-red-200">
                <span class="text-red-700 font-bold">DELETE</span> /api/me → Clôture définitive du compte artisan
              </div>
            </div>
          </div>
        </details>
      </div>

    </main>`;
