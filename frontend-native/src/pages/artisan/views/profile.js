// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto p-6 md:p-8">
      <div class="max-w-7xl mx-auto space-y-6 pb-12">

        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-start gap-4">
            <div class="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 border border-brand-100">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z">
</path>
              </svg>
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-bold text-navy-900">Statut du profil</h3>
                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-700 bg-brand-50 border border-brand-200 px-2 py-0.5 rounded-md">
                  ${vm.verificationLabel()}
                </span>
              </div>
              <p class="text-xs text-slate-500 mt-1 leading-relaxed">
                Votre identité artisan a été validée par l'équipe ProcheArtisan. Vos services apparaissent avec le badge officiel de confiance auprès des clients.
              </p>
            </div>
          </div>

          
          <div class="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2">
                  <h3 class="text-sm font-bold text-navy-900">Complétude du profil</h3>
                  <span class="text-xs font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-100">${vm.completenessPct()} % complété</span>
                </div>
                <span class="text-xs text-slate-400 font-medium">${vm.remainingCount()} critères restants</span>
              </div>
              
              
              <div class="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div class="bg-brand-500 h-2.5 rounded-full transition-all duration-500" style="width:${vm.completenessPct()}%">
</div>
              </div>

              <p class="text-xs text-slate-500 mt-2.5 leading-relaxed">
                <span class="font-medium text-slate-700">Suggestion d'amélioration :</span> Ajoutez vos photos de réalisations et précisez vos zones d'intervention pour atteindre 100 % et maximiser votre visibilité.
              </p>
            </div>

            
            <div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
              <span class="inline-flex items-center gap-1 text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
                <svg class="w-3.5 h-3.5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7">
</path>
</svg>
                Photo professionnelle
              </span>
              <span class="inline-flex items-center gap-1 text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
                <svg class="w-3.5 h-3.5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7">
</path>
</svg>
                Description rédigée
              </span>
              <span class="inline-flex items-center gap-1 text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
                <svg class="w-3.5 h-3.5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7">
</path>
</svg>
                Services configurés (3)
              </span>
              <a class="inline-flex items-center gap-1 text-brand-600 hover:text-brand-700 font-semibold bg-brand-50 hover:bg-brand-100 px-2.5 py-1 rounded-md transition-colors" href="/artisan/achievements">
                + Ajouter des réalisations
              </a>
            </div>
          </div>

        </div>

        
        <div class="bg-brand-50 border border-brand-200 text-brand-800 rounded-xl px-4 py-3 text-sm flex items-center justify-between shadow-xs${(!vm.saved) ? ' hidden' : ''}" id="toastSuccess">
          <div class="flex items-center gap-2.5">
            <svg class="w-5 h-5 text-brand-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z">
</path>
            </svg>
            <span>
<strong>Profil mis à jour avec succès.</strong> Les modifications sont immédiatement prises en compte sur votre fiche publique.</span>
          </div>
          <button class="text-brand-600 hover:text-brand-800 text-xs font-medium" type="button" data-click="${vm.act(($event) => { vm.saved = ''; })}">Fermer</button>
        </div>

        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          
          <div class="lg:col-span-7 space-y-6">

            
            <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <div class="flex items-start justify-between pb-4 border-b border-slate-100">
                <div>
                  <h2 class="text-base font-bold text-navy-900">Photo professionnelle</h2>
                  <p class="text-xs text-slate-500 mt-0.5">Ajoutez une photo claire et professionnelle pour permettre aux clients de vous reconnaître.</p>
                </div>
                <span class="text-[11px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">JPG, PNG max 5 Mo</span>
              </div>

              <div class="mt-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
                
                <div class="relative shrink-0">
                  ${(vm.photoPreview) ? html`
                  <img class="w-28 h-28 rounded-2xl object-cover ring-4 ring-slate-100 shadow-md" id="avatarPreview" src="${vm.url(vm.photoPreview)}" alt="${vm.display_name}">
                  ` : html`
                  <div class="w-28 h-28 rounded-2xl bg-brand-50 text-brand-700 font-bold text-2xl flex items-center justify-center ring-4 ring-slate-100">${vm.initialsOf()}</div>
                  `}
                  <div class="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-brand-500 text-white rounded-full flex items-center justify-center border-2 border-white shadow-xs" title="Photo certifiée">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7">
</path>
                    </svg>
                  </div>
                </div>

                
                <div class="flex-1 text-center sm:text-left space-y-3">
                  <p class="text-xs text-slate-600 leading-relaxed">
                    Une photo nette et soignée de vous dans votre tenue de travail augmente la confiance des clients de Cotonou et Calavi lors de leurs demandes de devis.
                  </p>
                  
                  <div class="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
                    <label class="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-brand-50 text-brand-700 hover:bg-brand-100 font-semibold text-xs rounded-xl border border-brand-200 transition-colors shadow-2xs">
                      <svg class="w-4 h-4 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12">
</path>
                      </svg>
                      <span>Modifier la photo</span>
                      <input class="hidden" type="file" accept="image/png, image/jpeg" data-change="${vm.act(($event) => { vm.onPhoto($event); })}">
                    </label>

                    <button class="inline-flex items-center gap-1.5 px-3.5 py-2 text-rose-600 hover:bg-rose-50 font-medium text-xs rounded-xl border border-slate-200 hover:border-rose-200 transition-colors" type="button" data-click="${vm.act(($event) => { vm.clearPhoto(); })}">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16">
</path>
                      </svg>
                      <span>Supprimer</span>
                    </button>
                  </div>
                  <p class="text-[11px] text-slate-400">Format recommandé : carré (1:1), minimum 400×400 pixels. Photo complète obligatoire pour la validation.</p>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <div class="flex items-start justify-between pb-4 border-b border-slate-100">
                <div>
                  <h2 class="text-base font-bold text-navy-900">Photo de la carte CIP</h2>
                  <p class="text-xs text-slate-500 mt-0.5">Cette pièce est obligatoire. L’administrateur doit pouvoir la consulter avant de valider votre compte.</p>
                </div>
                <span class="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">Obligatoire</span>
              </div>
              <div class="mt-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div class="relative shrink-0">
                  ${(vm.cipPreview) ? html`
                  <img class="w-40 h-28 rounded-2xl object-cover ring-4 ring-slate-100 shadow-md" src="${vm.url(vm.cipPreview)}" alt="Carte CIP">
                  ` : html`
                  <div class="w-40 h-28 rounded-2xl bg-slate-50 text-slate-400 font-semibold text-xs flex items-center justify-center ring-4 ring-slate-100 border border-dashed border-slate-300">CIP manquante</div>
                  `}
                </div>
                <div class="flex-1 text-center sm:text-left space-y-3">
                  <p class="text-xs text-slate-600 leading-relaxed">
                    Photographiez votre carte CIP entière, lisible, sans reflet. Sans cette photo, votre dossier ne pourra pas être validé.
                  </p>
                  <div class="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
                    <label class="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-brand-50 text-brand-700 hover:bg-brand-100 font-semibold text-xs rounded-xl border border-brand-200 transition-colors shadow-2xs">
                      <span>${vm.cipPreview ? 'Modifier la CIP' : 'Ajouter la CIP'}</span>
                      <input class="hidden" type="file" accept="image/png, image/jpeg, image/webp" data-change="${vm.act(($event) => { vm.onCipPhoto($event); })}">
                    </label>
                    <button class="inline-flex items-center gap-1.5 px-3.5 py-2 text-rose-600 hover:bg-rose-50 font-medium text-xs rounded-xl border border-slate-200 hover:border-rose-200 transition-colors" type="button" data-click="${vm.act(($event) => { vm.clearCipPhoto(); })}">
                      <span>Retirer</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            
            <form class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6" data-submit="${vm.act(($event) => { vm.save(); })}">
              
              <div class="border-b border-slate-100 pb-4">
                <h2 class="text-base font-bold text-navy-900">Présentation professionnelle</h2>
                <p class="text-xs text-slate-500 mt-0.5">Ces informations permettent aux clients de vous identifier et de connaître vos compétences.</p>
              </div>

              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5">
                    Nom affiché sur la plateforme <span class="text-rose-500">*</span>
                  </label>
                  <input class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" type="text" name="display_name" data-value="${vm.display_name ?? ''}" data-input="${vm.act(($event) => { vm.display_name = vm.typed(vm.display_name, $event.target.value); })}">
                  <p class="text-[11px] text-slate-400 mt-1">Nom complet ou dénomination professionnelle.</p>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5">
                    Téléphone professionnel <span class="text-rose-500">*</span>
                  </label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-xs font-bold text-slate-500">
                      +229
                    </div>
                    <input class="w-full pl-14 pr-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" type="tel" name="contact_phone" data-value="${vm.contact_phone ?? ''}" data-input="${vm.act(($event) => { vm.contact_phone = vm.typed(vm.contact_phone, $event.target.value); })}">
                  </div>
                  <p class="text-[11px] text-slate-400 mt-1">Utilisé pour les échanges directs une fois la demande acceptée.</p>
                </div>
              </div>

              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5">
                    Métier principal <span class="text-rose-500">*</span>
                  </label>
                  <select class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900" name="category_id" data-value="${vm.category_id ?? ''}" data-change="${vm.act(($event) => { vm.category_id = vm.typed(vm.category_id, $event.target.value); })}">
                    <option value="${null}">Choisir une catégorie</option>
                    ${vm.each(vm.categories).map((c, $index) => html` <option value="${c.id}">${c.name}</option> `)}
                    <option class="hidden" value="plombier" selected>Plombier</option>
                    <option value="electricien">Électricien</option>
                    <option value="frigoriste">Frigoriste (Climatisation)</option>
                    <option value="menuisier">Menuisier</option>
                    <option value="peintre">Peintre en bâtiment</option>
                    <option value="macon">Maçon</option>
                    <option value="carreleur">Carreleur</option>
                    <option value="soudeur">Soudeur & Ferronnier</option>
                    <option value="mecanicien">Mécanicien</option>
                    <option value="jardinier">Jardinier & Paysagiste</option>
                    <option value="autre">Autre métier artisanal</option>
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5">
                    Catégorie principale <span class="text-rose-500">*</span>
                  </label>
                  <input class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" type="text" value="${vm.profile?.category?.name || ''}" readonly>
                </div>
              </div>

              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5">
                    Années d'expérience <span class="text-rose-500">*</span>
                  </label>
                  <input class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm" type="number" name="years" min="0" data-value="${vm.years_of_experience ?? ''}" data-input="${vm.act(($event) => { vm.years_of_experience = vm.typed(vm.years_of_experience, $event.target.value); })}">
                    <select class="hidden">
                    <option value="1">Moins d'un an</option>
                    <option value="3">3 ans</option>
                    <option value="5">5 ans</option>
                    <option value="8">8 ans</option>
                    <option value="12" selected>12 ans d'expérience</option>
                    <option value="15">Plus de 15 ans</option>
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5">
                    Ville principale d'intervention <span class="text-rose-500">*</span>
                  </label>
                  <input class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" type="text" value="${vm.cityLabel()}" readonly>
                </div>
              </div>

              
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">
                  Spécialités professionnelles
                </label>
                <div class="flex flex-wrap gap-2 pt-1">
<input class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm" type="text" name="specialties" placeholder="Ex : fuite, chauffe-eau" data-value="${vm.specialties ?? ''}" data-input="${vm.act(($event) => { vm.specialties = vm.typed(vm.specialties, $event.target.value); })}">
</div>
              </div>

              
              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label class="block text-xs font-semibold text-slate-700">
                    Description professionnelle <span class="text-rose-500">*</span>
                  </label>
                  <span class="text-[11px] text-slate-400 font-medium">320 / 1000 caractères</span>
                </div>
                <textarea class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm leading-relaxed" rows="4" name="description" data-value="${vm.description ?? ''}" data-input="${vm.act(($event) => { vm.description = vm.typed(vm.description, $event.target.value); })}"></textarea>
                <p class="text-[11px] text-slate-400 mt-1">Présentez votre expérience, vos spécialités et votre façon de travailler en restant simple et factuel.</p>
              </div>

              
              <div class="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span class="text-xs text-slate-500">Toutes les modifications sont enregistrées sous votre session artisan certifiée.</span>
                <button class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm rounded-xl shadow-sm shadow-brand-500/25 transition-all" type="submit" ${(vm.loading) ? html`disabled` : ''}>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7">
</path>
                  </svg>
                  <span>Enregistrer les modifications</span>
                ${(vm.error) ? html` <p class="text-xs text-rose-600 w-full">${vm.error}</p> ` : ''}
                </button>
              </div>

            </form>

            
            <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div class="border-b border-slate-100 pb-3">
                <h3 class="text-sm font-bold text-navy-900">Compléter les autres modules de votre profil</h3>
                <p class="text-xs text-slate-500 mt-0.5">Ces rubriques disposent de leurs propres pages de gestion détaillées.</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                
                <div class="p-4 rounded-xl border border-slate-200 hover:border-brand-300 bg-slate-50/60 hover:bg-white transition-all group flex flex-col justify-between">
                  <div>
                    <div class="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center mb-2.5">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10">
</path>
                      </svg>
                    </div>
                    <h4 class="text-xs font-bold text-navy-900">Mes services</h4>
                    <p class="text-[11px] text-slate-500 mt-1">${vm.profile?.services?.length || 0} services configurés.</p>
                  </div>
                  <a class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 group-hover:text-brand-700" href="/artisan/services">
                    <span>Gérer mes services</span>
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
</svg>
                  </a>
                </div>

                
                <div class="p-4 rounded-xl border border-slate-200 hover:border-brand-300 bg-slate-50/60 hover:bg-white transition-all group flex flex-col justify-between">
                  <div>
                    <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-2.5">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z">
</path>
                      </svg>
                    </div>
                    <h4 class="text-xs font-bold text-navy-900">Mes réalisations</h4>
                    <p class="text-[11px] text-slate-500 mt-1">Ajoutez des photos avant/après de chantiers récents.</p>
                  </div>
                  <a class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 group-hover:text-brand-700" href="/artisan/services">
                    <span>Gérer mes réalisations</span>
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
</svg>
                  </a>
                </div>

                
                <div class="p-4 rounded-xl border border-slate-200 hover:border-brand-300 bg-slate-50/60 hover:bg-white transition-all group flex flex-col justify-between">
                  <div>
                    <div class="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center mb-2.5">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z">
</path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z">
</path>
                      </svg>
                    </div>
                    <h4 class="text-xs font-bold text-navy-900">Zones d'intervention</h4>
                    <p class="text-[11px] text-slate-500 mt-1">Gérez vos communes et quartiers d'intervention.</p>
                  </div>
                  <a class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 group-hover:text-brand-700" href="/artisan/locations">
                    <span>Gérer mes zones</span>
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7">
</path>
</svg>
                  </a>
                </div>

              </div>
            </div>

          </div>

          
          <div class="lg:col-span-5 space-y-6">
            
            
            <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm sticky top-6">
              
              <div class="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse">
</span>
                  <h3 class="text-sm font-bold text-navy-900 uppercase tracking-wider text-[11px]">Aperçu de mon profil public</h3>
                </div>
                <span class="text-[11px] text-slate-400 font-medium">Vue client ProcheArtisan</span>
              </div>

              
              <div class="bg-gradient-to-b from-slate-50 to-white rounded-xl p-5 border border-slate-200 shadow-2xs space-y-4">
                
                
                <div class="flex items-start gap-4">
                  ${(vm.photoPreview) ? html` <img class="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-500/20 shadow-xs shrink-0" src="${vm.url(vm.photoPreview)}" alt="${vm.display_name}"> ` : html` <div class="w-16 h-16 rounded-2xl bg-brand-50 text-brand-700 font-bold flex items-center justify-center">${vm.initialsOf()}</div> `}
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <h4 class="text-base font-bold text-navy-900 truncate">${vm.display_name || "Votre profil"}</h4>
                      <span class="inline-flex items-center gap-0.5 text-[10px] font-bold text-brand-700 bg-brand-50 border border-brand-200 px-1.5 py-0.5 rounded">
                        <svg class="w-3 h-3 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7">
</path>
</svg>
                        Vérifié
                      </span>
                    </div>
                    <p class="text-xs font-semibold text-brand-700 mt-0.5">${vm.profile?.category?.name}</p>
                    <div class="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
                      <span class="flex items-center gap-0.5 text-amber-600 font-bold">
                        ★ ${vm.profile?.rating_average || "—"}
                      </span>
                      <span>•</span>
                      <span>${vm.profile?.reviews_count || 0} avis vérifiés</span>
                      <span>•</span>
                      <span>${vm.years_of_experience || 0} ans d'exp.</span>
                    </div>
                  </div>
                </div>

                
                <div class="flex items-center gap-2 text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100">
                  <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z">
</path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z">
</path>
                  </svg>
                  <span class="truncate">Intervient sur <strong>Cotonou, Abomey-Calavi et environs</strong>
</span>
                </div>

                
                <p class="text-xs text-slate-600 line-clamp-3 leading-relaxed bg-white p-3 rounded-lg border border-slate-100">
                  Artisan plombier certifié avec plus de 12 ans d'expérience au Bénin. Spécialisé dans le dépannage d'urgence, l'installation sanitaire complète, la pose de chauffe-eau et la détection de fuites non destructives...
                </p>

                
                <div>
                  <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Prestations principales</div>
                  <div class="space-y-1.5">
                    <div class="flex items-center justify-between text-xs px-2.5 py-1.5 bg-white rounded-md border border-slate-100">
                      <span class="font-medium text-slate-800">Réparation de fuite d'eau</span>
                      <span class="text-[11px] font-semibold text-brand-600">Devis gratuit</span>
                    </div>
                    <div class="flex items-center justify-between text-xs px-2.5 py-1.5 bg-white rounded-md border border-slate-100">
                      <span class="font-medium text-slate-800">Installation chauffe-eau & raccordement</span>
                      <span class="text-[11px] font-semibold text-brand-600">Devis gratuit</span>
                    </div>
                  </div>
                </div>

                
                <div class="pt-2">
                  <a class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-navy-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-all" href="/artisan/services">
                    <span>Voir mon profil public en tant que client</span>
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
</path>
</svg>
                  </a>
                </div>

              </div>

              
              <div class="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
</path>
                  </svg>
                  <h4 class="text-xs font-bold text-navy-900">Informations visibles par les clients</h4>
                </div>
                <p class="text-[11px] text-slate-500 leading-relaxed">
                  Votre nom d'artisan, métier, photo, description, réalisations et avis clients sont consultables publiquement.
                </p>
                <div class="pt-2 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                  <svg class="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z">
</path>
                  </svg>
                  <span>Vos mots de passe et données de facturation restent strictement confidentiels.</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </main>`;
