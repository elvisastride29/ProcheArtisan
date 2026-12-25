// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
${(vm.item) ? html`
<div class="flex flex-col w-full gap-lg">

<div class="flex flex-wrap items-center justify-between gap-md p-md rounded-xl bg-surface-container-low">
<div class="flex items-center gap-sm">
<a class="inline-flex items-center gap-xs px-sm py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md" href="/admin/requests">
<span class="material-symbols-outlined text-lg">arrow_back</span>
<span>Retour aux demandes</span>
</a>
<span class="hidden sm:inline-block text-secondary text-sm">/</span>
<span class="hidden sm:inline-block font-label-sm text-label-sm text-secondary uppercase tracking-wider">Demande d'intervention d'urgence</span>
</div>

<div class="hidden flex items-center gap-xs">
<span class="font-caption text-caption text-secondary uppercase hidden md:inline">Mode simulation :</span>
<div class="inline-flex p-xxs rounded-lg bg-surface-container-high text-on-surface">
<button class="px-xs py-xxs rounded font-label-sm text-label-sm bg-primary text-on-primary font-semibold transition-all" id="state-real">
          Données réelles
        </button>
<button class="px-xs py-xxs rounded font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-all" id="state-completed">
          Terminée &amp; Avis
        </button>
<button class="px-xs py-xxs rounded font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-all" id="state-cancelled">
          Annulée
        </button>
</div>
</div>
</div>
${(vm.error) ? html`
<div class="p-md rounded-xl bg-error-container/40 text-on-error-container font-body-sm">${vm.error}</div>
` : ''}
${(vm.canModerate()) ? html`
<section class="p-md rounded-xl bg-amber-50 border border-amber-200 flex flex-col gap-sm">
<p class="font-body-sm text-amber-950">Cette demande ouverte n’est pas encore diffusée. Validez-la pour notifier les artisans Premium concernés, ou rejetez-la.</p>
<div class="flex flex-wrap items-center gap-sm">
<button class="h-10 px-md rounded-lg bg-primary text-on-primary font-label-md font-semibold disabled:opacity-60" type="button" ${(vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.approve(); })}">Valider et diffuser</button>
<button class="h-10 px-md rounded-lg bg-surface-container text-on-surface font-label-md font-semibold" type="button" ${(vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.showReject = !vm.showReject; })}">Rejeter</button>
</div>
${(vm.showReject) ? html`
<div class="flex flex-col sm:flex-row gap-sm">
<input class="flex-1 h-11 px-sm rounded-lg bg-white text-on-surface font-body-sm" placeholder="Motif de rejet (visible par le client)" data-value="${vm.rejectReason ?? ''}" data-input="${vm.act(($event) => { vm.rejectReason = vm.typed(vm.rejectReason, $event.target.value); })}"/>
<button class="h-11 px-md rounded-lg bg-error text-on-error font-label-md font-semibold" type="button" ${(vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.reject(); })}">Confirmer le rejet</button>
</div>
` : ''}
</section>
` : ''}

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-md relative overflow-hidden">

<div class="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-primary/5 pointer-events-none blur-3xl">
</div>
<div class="flex flex-wrap items-start justify-between gap-md relative z-10">
<div class="flex flex-col gap-xs max-w-2xl">
<div class="flex flex-wrap items-center gap-xs">
<span class="px-xs py-xxs rounded-md bg-secondary-container text-on-secondary-container font-caption text-caption uppercase tracking-wider font-semibold">
            REF #${vm.item.id}
          </span>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-md bg-tertiary-fixed text-on-tertiary-fixed font-caption text-caption font-semibold">
<span class="material-symbols-outlined text-sm">bolt</span>
            ${vm.item.service?.name || 'Service'}
          </span>
<span class="hidden inline-flex items-center gap-xxs px-xs py-xxs rounded-md bg-error-container text-on-error-container font-caption text-caption font-semibold" id="badge-urgency">
<span class="material-symbols-outlined text-sm">emergency</span>
            Urgence signalée (Coupure partielle)
          </span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
          ${vm.item.title}
        </h1>
<div class="flex flex-wrap items-center gap-x-md gap-y-xs font-body-sm text-body-sm text-secondary">
<span class="flex items-center gap-xxs">
<span class="material-symbols-outlined text-base">schedule</span>
            Créée le ${vm.date(vm.item.created_at, 'dd MMM yyyy à HH:mm')}
          </span>
<span>•</span>
<span class="flex items-center gap-xxs text-on-surface font-medium">
<span class="material-symbols-outlined text-base text-primary">event_available</span>
            Intervention souhaitée : ${vm.item.preferred_date ? vm.date(vm.item.preferred_date, 'dd MMM yyyy') : 'Non précisée'}${vm.item.preferred_time ? ' (' + vm.item.preferred_time + ')' : ''}
          </span>
<span>•</span>
<span class="flex items-center gap-xxs text-secondary">
<span class="material-symbols-outlined text-base">pin_drop</span>
            ${vm.place()}
          </span>
</div>
</div>

<div class="flex flex-col sm:items-end gap-sm">
<div class="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-amber-50 text-amber-900 ring-0 shadow-sm" id="status-pill-container">
<span class="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping">
</span>
<span class="font-label-md text-label-md font-semibold text-amber-950" id="status-pill-text">
            ${vm.label(vm.item.status)}
          </span>
</div>
${(vm.item.visibility === 'open') ? html`
<div class="font-caption text-caption text-secondary">Validation : ${vm.moderationLabel()}</div>
` : ''}
<div class="flex items-center gap-xs">
<button class="inline-flex items-center gap-xs px-sm py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-all font-label-md text-label-md" type="button" data-click="${vm.act(($event) => { vm.printPage(); })}">
<span class="material-symbols-outlined text-lg">picture_as_pdf</span>
<span>Exporter (PDF)</span>
</button>
<button class="inline-flex items-center gap-xs px-sm py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-all font-label-md text-label-md" type="button" id="copy-btn" data-click="${vm.act(($event) => { vm.copyLink(); })}">
<span class="material-symbols-outlined text-lg" id="copy-icon">link</span>
<span id="copy-text">Lien d'audit</span>
</button>
</div>
</div>
</div>

<div class="p-xs rounded-lg bg-surface-container-low flex items-center gap-xs text-secondary font-caption text-caption">
<span class="material-symbols-outlined text-base text-tertiary">policy</span>
<span>
<strong>Espace de supervision administrative :</strong> Consultation et traçabilité des échanges de mise en relation directe. Les décisions techniques, validation de devis et tarifs restent souverains et de gré à gré entre l'artisan et son client.
      </span>
</div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">

<div class="lg:col-span-7 flex flex-col gap-lg min-w-0">

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-md">
<div class="flex items-center justify-between">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">description</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Besoin exprimé par le client</h2>
</div>
<span class="px-xs py-xxs rounded bg-surface-container text-secondary font-caption text-caption uppercase font-semibold">
            Formulaire Web
          </span>
</div>
<div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-sm">
<div class="flex items-start gap-xs">
<span class="material-symbols-outlined text-primary text-xl mt-xxs">format_quote</span>
<p class="font-body-md text-body-md text-on-surface leading-relaxed">
              ${vm.item.description || 'Aucun texte. Un message vocal peut accompagner cette demande.'}
            </p>
</div>
${(vm.item.has_voice) ? html`
  <div data-keep="voice-player"></div>
` : ''}
</div>
<div class="flex flex-col gap-xxs pt-xxs">
<span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Spécificités d'accès et présence sur place</span>
<div class="flex items-center gap-xs font-body-sm text-body-sm text-on-surface">
<span class="material-symbols-outlined text-base text-primary">sensor_door</span>
<span>Maison individuelle R+1, compteur SBEE accessible dans la cour avant. Présence d'un adulte sur place toute la journée.</span>
</div>
</div>
</div>

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-md">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">tune</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Informations techniques &amp; Prestation</h2>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-sm">
<div class="p-sm rounded-lg bg-surface-container-low flex flex-col gap-xxs">
<span class="font-caption text-caption text-secondary uppercase tracking-wider">Service catalogue associé</span>
<span class="font-label-md text-label-md text-on-surface font-semibold">Dépannage &amp; Recherche de panne</span>
<span class="font-caption text-caption text-secondary font-mono">Code Réf: srv-elec-03</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex flex-col gap-xxs">
<span class="font-caption text-caption text-secondary uppercase tracking-wider">Filière métier</span>
<span class="font-label-md text-label-md text-on-surface font-semibold">Électricité du bâtiment (BT)</span>
<span class="font-caption text-caption text-primary font-medium">Norme NF C 15-100 / Réglementation Bénin</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex flex-col gap-xxs">
<span class="font-caption text-caption text-secondary uppercase tracking-wider">Créneau horaire souhaité</span>
<span class="font-label-md text-label-md text-on-surface font-semibold">Mercredi 13 Mai 2026</span>
<span class="font-caption text-caption text-secondary">Plage horaire : 14:00 - 18:00 (Après-midi)</span>
</div>
<div class="p-sm rounded-lg bg-surface-container-low flex flex-col gap-xxs">
<span class="font-caption text-caption text-secondary uppercase tracking-wider">Modalité d'intervention</span>
<span class="font-label-md text-label-md text-on-surface font-semibold">Sur site (Déplacement à domicile)</span>
<span class="font-caption text-caption text-secondary">Bâtiment résidentiel individuel R+1</span>
</div>
</div>

<div class="p-sm rounded-lg bg-surface-container-high text-on-surface flex items-start gap-xs">
<span class="material-symbols-outlined text-primary text-lg mt-xxs">verified_user</span>
<div class="flex flex-col gap-xxs font-caption text-caption leading-relaxed">
<span class="font-semibold text-on-surface">Règle d'or ProcheArtisan : Devis de gré à gré</span>
<span>Mise en relation directe certifiée. Devis, délais d'exécution et règlements financiers s'établissent de gré à gré directement entre le client et l'artisan sans intermédiaire financier, sans panier d'achat ni retenue de commission sur la prestation.</span>
</div>
</div>
</div>

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-md">
<div class="flex items-center justify-between">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">location_on</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Lieu de la prestation</h2>
</div>
<span class="px-xs py-xxs rounded bg-primary-fixed text-on-primary-fixed font-caption text-caption font-semibold">
            ${vm.place()}
          </span>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-sm">
<div class="flex flex-col gap-xxs">
<span class="font-caption text-caption text-secondary uppercase tracking-wider">Ville &amp; Commune</span>
<span class="font-body-md text-body-md text-on-surface font-semibold">${vm.item.city || '—'}</span>
</div>
<div class="flex flex-col gap-xxs">
<span class="font-caption text-caption text-secondary uppercase tracking-wider">Quartier</span>
<span class="font-body-md text-body-md text-on-surface font-semibold">${vm.item.district || '—'}</span>
</div>
</div>
<div class="relative w-full h-44 rounded-xl overflow-hidden shadow-inner bg-surface-container">
<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-md text-on-primary">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-primary-fixed text-xl">fmd_good</span>
<div>
<div class="font-label-md text-label-md font-bold">${vm.place()}</div>
<div class="font-caption text-caption text-surface-variant">Lieu indiqué par le client</div>
</div>
</div>
</div>
</div>
</div>

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-md">
<div class="flex items-center justify-between">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">photo_library</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Photos jointes par le client (${vm.item.photo_urls.length})</h2>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-md">
${vm.each(vm.item.photo_urls).length ? vm.each(vm.item.photo_urls).map((url, $index) => html`
<div class="group relative flex flex-col rounded-xl overflow-hidden bg-surface-container-low shadow-sm">
<div class="relative h-56 w-full overflow-hidden">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="Photo jointe à la demande" src="${vm.url(url)}">
</div>
<div class="p-sm flex items-center justify-between">
<span class="font-caption text-caption text-secondary">Pièce jointe</span>
<a class="text-primary hover:text-on-primary-fixed-variant font-label-sm text-label-sm inline-flex items-center gap-xxs" href="${vm.url(url)}" target="_blank" rel="noopener">
<span class="material-symbols-outlined text-base">zoom_in</span>
                Agrandir
              </a>
</div>
</div>
`) : html`
<p class="font-body-sm text-secondary sm:col-span-2">Aucune photo jointe à cette demande.</p>
`}
</div>
</div>

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-md">
<div class="flex items-center justify-between">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">history</span>
</div>
<h2 class="font-title text-title text-on-surface font-bold">Historique &amp; Journal d'audit</h2>
</div>
<span class="font-caption text-caption text-secondary">Horodatage officiel (UTC+1)</span>
</div>
<div class="flex flex-col gap-md pl-xs">
${vm.each(vm.timeline()).length ? vm.each(vm.timeline()).map((ev, $index) => html`
<div class="flex items-start gap-md">
<div class="flex flex-col items-center">
<div class="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-sm">history</span>
</div>
${($index < vm.timeline().length - 1) ? html`
<div class="w-0.5 h-12 bg-surface-container-highest"></div>
` : ''}
</div>
<div class="flex flex-col gap-xxs pb-xs">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-semibold">${ev.title}</span>
<span class="font-caption text-caption text-secondary">${vm.date(ev.at, 'd MMM y HH:mm')}</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">${ev.detail}</p>
</div>
</div>
`) : html`
<p class="font-body-sm text-secondary">Aucun événement enregistré.</p>
`}
</div>
</div>
</div>

<div class="lg:col-span-5 flex flex-col gap-lg min-w-0">

<div class="p-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-sm">
<span class="font-caption text-caption text-secondary uppercase tracking-wider font-semibold">Synthèse du dossier</span>
<div class="grid grid-cols-2 gap-xs">
<div class="p-xs rounded-lg bg-surface-container-low flex flex-col">
<span class="font-caption text-caption text-secondary">Numéro de dossier</span>
<span class="font-label-md text-label-md text-on-surface font-bold">#DEM-${vm.item.id}</span>
</div>
<div class="p-xs rounded-lg bg-surface-container-low flex flex-col">
<span class="font-caption text-caption text-secondary">Priorité réseau</span>
<span class="font-label-md text-label-md text-on-surface font-bold">${vm.label(vm.item.status)}</span>
</div>
<div class="p-xs rounded-lg bg-surface-container-low flex flex-col">
<span class="font-caption text-caption text-secondary">Soumission</span>
<span class="font-label-md text-label-md text-on-surface">${vm.date(vm.item.created_at, 'd MMM y')}</span>
</div>
<div class="p-xs rounded-lg bg-surface-container-low flex flex-col">
<span class="font-caption text-caption text-secondary">Rendez-vous cible</span>
<span class="font-label-md text-label-md text-primary font-bold">${vm.item.preferred_date || '—'} ${vm.item.preferred_time || ''}</span>
</div>
</div>
</div>

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-md">
<div class="flex items-center justify-between">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
<span class="material-symbols-outlined text-lg">person</span>
</div>
<h3 class="font-title text-title text-on-surface font-bold">Demandeur (Client)</h3>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-fixed text-on-primary-fixed font-caption text-caption font-semibold">
<span class="material-symbols-outlined text-xs">verified</span>
            Compte Vérifié OTP
          </span>
</div>
<div class="flex items-center gap-md">
<div class="w-14 h-14 rounded-full bg-surface-container-high text-primary font-headline-sm text-headline-sm font-bold flex items-center justify-center shrink-0">
            ${(vm.item.client_name_snapshot || 'C').charAt(0)}
          </div>
<div class="flex flex-col min-w-0">
<span class="font-title text-title text-on-surface font-bold truncate">${vm.item.client_name_snapshot || "Client"}</span>
<span class="font-caption text-caption text-secondary truncate">${vm.item.client_email_snapshot || 'Client'}</span>
</div>
</div>
<div class="flex flex-col gap-xs pt-xs">

<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs text-on-surface">
<span class="material-symbols-outlined text-primary text-base">phone_android</span>
<span class="font-body-sm text-body-sm font-medium">${vm.item.client_phone_snapshot || "—"}</span>
</div>
<span class="font-caption text-caption text-secondary">Numéro certifié</span>
</div>

<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs text-on-surface">
<span class="material-symbols-outlined text-primary text-base">mail</span>
<span class="font-body-sm text-body-sm truncate">${vm.item.client_email_snapshot || "—"}</span>
</div>
</div>

<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs text-on-surface">
<span class="material-symbols-outlined text-primary text-base">home_pin</span>
<span class="font-body-sm text-body-sm">${vm.place()}</span>
</div>
</div>
</div>

<div class="p-xs rounded-lg bg-surface-container flex items-center justify-between text-secondary font-caption text-caption">
<span>Historique plateforme :</span>
<span class="font-semibold text-on-surface">${vm.item.city}</span>
</div>
<a class="w-full inline-flex items-center justify-center gap-xs py-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md font-semibold" href="/admin/clients">
<span>Consulter le profil client</span>
<span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-md">
<div class="flex items-center justify-between">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">engineering</span>
</div>
<h3 class="font-title text-title text-on-surface font-bold">Artisan sollicité</h3>
</div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-fixed text-on-primary-fixed font-caption text-caption font-semibold">
<span class="material-symbols-outlined text-xs">verified</span>
            Certifié DGI &amp; CIP
          </span>
</div>
<div class="flex items-center gap-md">
<div class="relative shrink-0">
${(vm.item.artisan_profile?.photo_url) ? html`
<img class="w-16 h-16 rounded-xl object-cover shadow-sm" alt="${vm.artisanName()}" src="${vm.url(vm.item.artisan_profile?.photo_url)}">
` : html`
<div class="w-16 h-16 rounded-xl bg-surface-container-high text-primary font-bold flex items-center justify-center">${vm.artisanName().charAt(0)}</div>
`}
</div>
<div class="flex flex-col min-w-0">
<span class="font-title text-title text-on-surface font-bold truncate">${vm.artisanName()}</span>
<span class="font-body-sm text-body-sm text-on-surface-variant font-medium truncate">${vm.item.artisan_profile?.verification_status || 'Non assigné'}</span>
</div>
</div>
<div class="flex flex-col gap-xs pt-xs">
<div class="flex items-center justify-between p-xs rounded-lg bg-surface-container-low">
<div class="flex items-center gap-xs text-on-surface">
<span class="material-symbols-outlined text-primary text-base">phone</span>
<span class="font-body-sm text-body-sm font-medium">${vm.item.artisan_profile?.contact_phone || '—'}</span>
</div>
</div>
</div>
<a class="w-full inline-flex items-center justify-center gap-xs py-xs rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-md text-label-md font-semibold" href="${vm.path(vm.item.artisan_profile ? ['/admin/artisans', vm.item.artisan_profile.id] : ['/admin/artisans'])}">
<span>Consulter le profil artisan</span>
<span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>

<div class="p-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-sm" id="review-card">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
<span class="material-symbols-outlined text-lg">rate_review</span>
</div>
<h3 class="font-title text-title text-on-surface font-bold">Évaluation &amp; Clôture</h3>
</div>
${(vm.item.review) ? html`
<div class="p-md rounded-lg bg-surface-container-low flex-col gap-sm">
<p class="font-body-sm text-on-surface italic">${vm.item.review.comment || 'Avis sans commentaire.'}</p>
<span class="font-caption text-caption text-primary font-semibold">Note ${vm.item.review.rating} / 5</span>
</div>
` : html`
<div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-xs text-secondary font-body-sm text-body-sm">
<div class="flex items-center gap-xs text-on-surface font-medium">
<span class="material-symbols-outlined text-secondary text-base">hourglass_empty</span>
<span>${vm.item.status === 'completed' ? 'En attente d’avis client' : 'Prestation en cours de traitement'}</span>
</div>
</div>
`}

<div class="hidden p-md rounded-lg bg-surface-container-low flex-col gap-sm" id="review-completed-state">
<div class="flex items-center justify-between">
<div class="flex items-center gap-xxs text-amber-500">
<span class="material-symbols-outlined text-base" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-base" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-base" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-base" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-base" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<span class="font-caption text-caption text-secondary">Noté 5.0 / 5 le 14 Mai 2026</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface italic">
            « Intervention exemplaire ! M. Mensah a détecté le court-circuit sur la ligne du climatiseur en moins de 30 minutes et a remplacé le disjoncteur défectueux. Travail soigné et très professionnel. »
          </p>
<span class="font-caption text-caption text-primary font-semibold">— Sèdjro Dossou (Avis vérifié)</span>
</div>
</div>
</div>
</div>

<div class="mt-md p-md rounded-xl bg-surface-container-low flex flex-wrap items-center justify-between gap-md text-secondary">
<div class="flex items-center gap-sm">
<div class="w-8 h-8 rounded-lg bg-surface-container-highest text-on-surface-variant flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-lg">shield</span>
</div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">Garantie de neutralité de la plateforme</span>
<span class="font-caption text-caption">
          ProcheArtisan est un répertoire numérique de mise en relation de confiance en République du Bénin (Loi n° 2017-20 portant Code du Numérique). Conformité APDP assurée.
        </span>
</div>
</div>
<div class="flex items-center gap-xs font-mono text-caption text-secondary">
<span>AUDIT_HASH : SHA256-PA-20260512-342</span>
</div>
</div>
</div>
` : (vm.error) ? html`
<p class="p-lg text-error">${vm.error}</p>
` : html`
<p class="p-lg text-secondary">Chargement…</p>
`}
</main>`;
