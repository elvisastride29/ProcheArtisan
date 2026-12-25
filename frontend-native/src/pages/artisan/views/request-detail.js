// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 bg-background px-xl py-lg w-full">
  ${(vm.item) ? html`
  <div class="flex flex-col w-full space-y-lg pb-3xl">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-md">
      <div class="flex flex-col gap-xs">
        <a class="inline-flex items-center gap-xs font-label-md text-label-md text-primary hover:text-primary-container transition-colors group" href="${vm.path(vm.item.can_express_interest ? '/artisan/requests/available' : '/artisan/requests')}">
          <span class="material-symbols-outlined text-[18px] transition-transform group-hover:-translate-x-1">arrow_back</span>
          <span>${vm.item.can_express_interest ? 'Retour aux demandes disponibles' : 'Retour à mes demandes'}</span>
        </a>
        <div class="flex flex-wrap items-center gap-sm">
          <h1 class="font-headline-md text-headline-md text-on-surface font-bold">Détail de la demande</h1>
          <span class="px-sm py-xxs rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm tracking-wide">Demande #${vm.item.id}</span>
          <span class="px-xs py-xxs rounded-lg bg-surface-container text-on-surface-variant font-caption text-caption uppercase tracking-wider">${vm.item.service?.name}</span>
        </div>
      </div>
      <div class="flex flex-col items-end gap-xxs">
        ${(vm.item.premium_priority || vm.item.is_premium_exclusive) ? html`
          <span class="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-semibold">Priorité Premium</span>
        ` : ''}
        <span class=" ${vm.statusBadgeClass(vm.item.status)}">${vm.statusLabel(vm.item.status)}</span>
      </div>
    </div>

    <div class="p-md rounded-xl bg-surface-container-low flex items-start gap-md">
      <div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
        <span class="material-symbols-outlined">info</span>
      </div>
      <div class="flex-1 flex flex-col">
        <span class="font-label-md text-label-md font-bold text-on-surface">${vm.alertTitle()}</span>
        <p class="font-body-sm text-body-sm text-on-surface-variant mt-xxs">${vm.alertDesc()}</p>
      </div>
    </div>

    ${(vm.error) ? html`
      <p class="text-error font-body-sm">${vm.error}</p>
    ` : ''}

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
      <div class="lg:col-span-8 flex flex-col space-y-lg">
        <div class="p-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col space-y-md">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
            <div class="flex items-center gap-sm">
              <span class="w-9 h-9 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
                <span class="material-symbols-outlined text-[20px]">build</span>
              </span>
              <div class="flex flex-col">
                <span class="font-caption text-caption text-outline uppercase font-semibold tracking-wider">Prestation requise</span>
                <span class="font-label-md text-label-md font-bold text-on-surface">${vm.item.service?.name || 'Service'}</span>
              </div>
            </div>
          </div>
          <div class="h-[1px] bg-surface-container-high w-full"></div>
          <div class="flex flex-col space-y-xs">
            <span class="font-title text-title text-on-surface font-bold">${vm.item.title}</span>
            <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">${vm.item.description}</p>
          </div>
          ${(vm.item.has_voice) ? html`
            <div data-keep="voice-player"></div>
          ` : ''}
        </div>

        <div class="p-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col space-y-md">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-sm">
              <span class="w-9 h-9 rounded-lg bg-secondary-container text-on-secondary-fixed flex items-center justify-center">
                <span class="material-symbols-outlined text-[20px]">location_on</span>
              </span>
              <div class="flex flex-col">
                <span class="font-caption text-caption text-outline uppercase font-semibold tracking-wider">Lieu de l'intervention</span>
                <span class="font-label-md text-label-md font-bold text-on-surface">${vm.locationLabel()}</span>
              </div>
            </div>
          </div>
          <a class="w-full mt-xs py-xs px-sm rounded-lg bg-surface-container-highest hover:bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold flex items-center justify-center gap-xs transition-colors" href="${vm.url(vm.mapsHref())}" target="_blank" rel="noopener">
            <span class="material-symbols-outlined text-[16px]">navigation</span>
            <span>Ouvrir dans Google Maps</span>
          </a>
        </div>

        <div class="p-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col space-y-md">
          <div class="flex items-center gap-sm">
            <span class="w-9 h-9 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
              <span class="material-symbols-outlined text-[20px]">calendar_clock</span>
            </span>
            <div class="flex flex-col">
              <span class="font-caption text-caption text-outline uppercase font-semibold tracking-wider">Planning souhaité</span>
              <span class="font-label-md text-label-md font-bold text-on-surface">Date souhaitée &amp; Disponibilité</span>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-md">
            <div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-xxs">
              <span class="font-caption text-caption text-outline">Date d'intervention</span>
              <span class="font-title text-title font-bold text-on-surface">${vm.item.preferred_date ? vm.date(vm.item.preferred_date, 'd MMM y') : 'Dès que possible'}</span>
            </div>
            <div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-xxs">
              <span class="font-caption text-caption text-outline">Créneau préféré</span>
              <span class="font-title text-title font-bold text-on-surface">${vm.item.preferred_time || 'À convenir'}</span>
            </div>
            <div class="p-md rounded-lg bg-surface-container-low flex flex-col gap-xxs">
              <span class="font-caption text-caption text-outline">Créée le</span>
              <span class="font-title text-title font-bold text-on-surface">${vm.date(vm.item.created_at, 'd MMM y, HH:mm')}</span>
            </div>
          </div>
        </div>

        <div class="p-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col space-y-md">
          <div class="flex items-center gap-sm">
            <span class="w-9 h-9 rounded-lg bg-surface-container-high text-on-surface flex items-center justify-center">
              <span class="material-symbols-outlined text-[20px]">photo_library</span>
            </span>
            <div class="flex flex-col">
              <span class="font-caption text-caption text-outline uppercase font-semibold tracking-wider">Documentation visuelle</span>
              <span class="font-label-md text-label-md font-bold text-on-surface">Photos du besoin (${vm.item.photo_urls.length} jointes)</span>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-md">
            ${vm.each(vm.item.photo_urls).length ? vm.each(vm.item.photo_urls).map((url, i) => html`
              <button class="group relative rounded-xl overflow-hidden bg-surface-container aspect-square cursor-pointer shadow-sm hover:shadow-md transition-all" type="button" data-click="${vm.act(($event) => { vm.openPhoto(url); })}">
                <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="${'Photo ' + (i + 1)}" src="${vm.url(url)}"/>
                <span class="absolute top-xs left-xs px-xs py-xxs rounded bg-on-surface/60 backdrop-blur text-surface-container-lowest font-caption text-caption">Photo ${i + 1}/${vm.item.photo_urls.length}</span>
              </button>
            `) : html`
              <p class="font-body-sm text-on-surface-variant">Aucune photo jointe.</p>
            `}
          </div>
        </div>

        ${(!vm.item.can_express_interest) ? html`
          <div data-keep="chat"></div>
        ` : ''}
      </div>

      <div class="lg:col-span-4 flex flex-col space-y-lg">
        <div class="p-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col space-y-md">
          <span class="font-caption text-caption text-outline uppercase font-semibold tracking-wider">Profil Client</span>
          <div class="flex items-center gap-md">
            <div class="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-container text-on-primary flex items-center justify-center font-title text-title font-bold shadow-sm shrink-0">
              ${vm.initialsOf(vm.item.client_name_snapshot)}
            </div>
            <div class="flex flex-col">
              <span class="font-title text-title text-on-surface font-bold">${vm.item.client_name_snapshot || 'Client'}</span>
              <span class="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-xxs">
                <span class="material-symbols-outlined text-[16px] text-outline">location_on</span>
                ${vm.locationLabel()}
              </span>
            </div>
          </div>
          <span class="font-caption text-caption text-center text-outline">Respect strict des normes de vie privée ProcheArtisan</span>
        </div>

        <div class="p-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col space-y-md">
          ${(vm.item.can_express_interest) ? html`
            <div class="flex flex-col space-y-md">
              <div class="flex flex-col">
                <span class="font-label-md text-label-md font-bold text-on-surface">Répondre à cette demande</span>
                <span class="font-body-sm text-body-sm text-on-surface-variant">Proposez vos services au client. Votre message lui sera transmis.</span>
              </div>
              <textarea class="min-h-28 p-sm rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Présentez-vous brièvement et indiquez votre disponibilité…" data-value="${vm.interestMessage ?? ''}" data-input="${vm.act(($event) => { vm.interestMessage = vm.typed(vm.interestMessage, $event.target.value); })}"></textarea>
              <button class="w-full h-11 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md font-semibold shadow-sm disabled:opacity-60" type="button" ${(vm.interestBusy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.expressInterest(); })}">
                ${vm.interestBusy ? 'Envoi…' : 'Je suis intéressé'}
              </button>
            </div>
          ` : (vm.item.status === 'pending') ? html`
            <div class="flex flex-col space-y-md">
              <div class="flex flex-col">
                <span class="font-label-md text-label-md font-bold text-on-surface">Décision requise</span>
                <span class="font-body-sm text-body-sm text-on-surface-variant">Confirmez si vous êtes disponible pour intervenir.</span>
              </div>
              <div class="flex flex-col gap-sm">
                <button class="w-full h-11 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm flex items-center justify-center gap-xs" type="button" data-click="${vm.act(($event) => { vm.modal = 'accept'; })}">
                  <span class="material-symbols-outlined text-[20px]">check_circle</span>
                  <span>Accepter la demande</span>
                </button>
                <button class="w-full h-11 rounded-lg bg-surface-container-lowest hover:bg-error-container/40 text-error font-label-md text-label-md font-semibold shadow-sm flex items-center justify-center gap-xs ring-1 ring-error/30" type="button" data-click="${vm.act(($event) => { vm.modal = 'reject'; })}">
                  <span class="material-symbols-outlined text-[20px]">cancel</span>
                  <span>Refuser la demande</span>
                </button>
              </div>
              <div class="p-sm rounded-lg bg-surface-container-low flex items-start gap-xs">
                <span class="material-symbols-outlined text-[18px] text-tertiary shrink-0 mt-xxs">lock</span>
                <p class="font-caption text-caption text-on-surface-variant">
                  Les coordonnées téléphoniques directes et l'accès WhatsApp seront débloqués <strong>immédiatement dès l'acceptation</strong> de la demande.
                </p>
              </div>
            </div>
          ` : ''}

          ${(vm.item.status === 'accepted') ? html`
            <div class="flex flex-col space-y-md">
              <div class="p-sm rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center gap-xs">
                <span class="material-symbols-outlined text-[20px]">task_alt</span>
                <span class="font-label-md text-label-md font-bold">Demande acceptée</span>
              </div>
              <div class="p-md rounded-xl bg-surface-container-low flex flex-col space-y-sm">
                <div class="flex flex-col">
                  <span class="font-caption text-caption text-outline">Numéro mobile</span>
                  <span class="font-title text-title font-bold text-on-surface tracking-wide">${vm.item.client_phone_snapshot || 'Non communiqué'}</span>
                </div>
                <div class="grid grid-cols-2 gap-xs pt-xxs">
                  ${(vm.telHref()) ? html`
                    <a class="py-xs px-sm rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md font-semibold flex items-center justify-center gap-xxs" href="${vm.url(vm.telHref())}">
                      <span class="material-symbols-outlined text-[18px]">call</span>
                      <span>Appeler</span>
                    </a>
                  ` : ''}
                  ${(vm.whatsappHref()) ? html`
                    <a class="py-xs px-sm rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white font-label-md font-semibold flex items-center justify-center gap-xxs" href="${vm.url(vm.whatsappHref())}" rel="noopener noreferrer" target="_blank">
                      <span class="material-symbols-outlined text-[18px]">chat</span>
                      <span>WhatsApp</span>
                    </a>
                  ` : ''}
                </div>
              </div>
              <p class="font-caption text-caption text-outline leading-tight">
                Les échanges concernant la prestation et le règlement s'effectuent directement entre vous et le client. ProcheArtisan ne prélève aucune commission.
              </p>
              <button class="w-full h-11 rounded-lg bg-tertiary hover:bg-tertiary-container text-on-tertiary font-label-md font-semibold shadow-sm flex items-center justify-center gap-xs" type="button" data-click="${vm.act(($event) => { vm.modal = 'complete'; })}">
                <span class="material-symbols-outlined text-[20px]">check_circle_outline</span>
                <span>Marquer comme terminée</span>
              </button>
            </div>
          ` : ''}

          ${(vm.item.status === 'completed') ? html`
            <div class="p-md rounded-xl bg-surface-container-high flex flex-col items-center text-center space-y-xs">
              <span class="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span class="material-symbols-outlined text-[28px]">verified</span>
              </span>
              <span class="font-title text-title font-bold text-on-surface">Prestation terminée</span>
              <p class="font-body-sm text-body-sm text-on-surface-variant">Intervention clôturée. Le client a été invité à déposer un avis.</p>
            </div>
            <a class="w-full py-xs px-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-center" href="/artisan/requests">Voir mes demandes</a>
          ` : ''}

          ${(vm.item.status === 'rejected') ? html`
            <div class="p-md rounded-xl bg-error-container/50 flex flex-col items-center text-center space-y-xs">
              <span class="w-12 h-12 rounded-full bg-error text-on-error flex items-center justify-center">
                <span class="material-symbols-outlined text-[26px]">cancel</span>
              </span>
              <span class="font-title text-title font-bold text-on-surface">Demande refusée</span>
              <p class="font-body-sm text-body-sm text-on-surface-variant">${vm.item.rejection_reason || 'Cette demande a été déclinée.'}</p>
            </div>
            <a class="w-full py-xs px-sm rounded-lg bg-surface-container text-on-surface font-label-md text-center" href="/artisan/requests">Retourner à la liste</a>
          ` : ''}

          ${(vm.item.status === 'cancelled') ? html`
            <div class="p-md rounded-xl bg-surface-container-high flex flex-col items-center text-center space-y-xs">
              <span class="w-12 h-12 rounded-full bg-outline text-surface-container-lowest flex items-center justify-center">
                <span class="material-symbols-outlined text-[26px]">do_not_disturb_on</span>
              </span>
              <span class="font-title text-title font-bold text-on-surface">Demande annulée</span>
              <p class="font-body-sm text-body-sm text-on-surface-variant">${vm.item.cancellation_reason || 'Cette demande a été annulée.'}</p>
            </div>
            <a class="w-full py-xs px-sm rounded-lg bg-surface-container text-on-surface font-label-md text-center" href="/artisan/requests">Retourner à la liste</a>
          ` : ''}
        </div>

        <div class="p-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col space-y-md">
          <span class="font-label-md text-label-md font-bold text-on-surface">Historique de la demande</span>
          <div class="relative pl-6 space-y-md">
            <div class="absolute left-2.5 top-2 bottom-2 w-0.5 bg-surface-container-high"></div>
            ${vm.each(vm.item.events).length ? vm.each(vm.item.events).map((ev, $index) => html`
              <div class="relative flex items-start gap-sm">
                <span class="w-5 h-5 -ml-6 rounded-full bg-primary text-on-primary flex items-center justify-center ring-4 ring-surface-container-lowest shrink-0">
                  <span class="material-symbols-outlined text-[13px]">check</span>
                </span>
                <div class="flex flex-col -mt-0.5">
                  <span class="font-label-sm text-label-sm font-semibold text-on-surface">${vm.eventLabel(ev)}</span>
                  <span class="font-caption text-caption text-outline">${vm.date(ev.created_at, 'd MMM y, HH:mm')} ${(ev.comment) ? html` • ${ev.comment} ` : ''}</span>
                </div>
              </div>
            `) : html`
              <div class="relative flex items-start gap-sm">
                <span class="w-5 h-5 -ml-6 rounded-full bg-primary text-on-primary flex items-center justify-center ring-4 ring-surface-container-lowest shrink-0">
                  <span class="material-symbols-outlined text-[13px]">check</span>
                </span>
                <div class="flex flex-col -mt-0.5">
                  <span class="font-label-sm text-label-sm font-semibold text-on-surface">Demande reçue</span>
                  <span class="font-caption text-caption text-outline">${vm.date(vm.item.created_at, 'd MMM y, HH:mm')}</span>
                </div>
              </div>
            `}
          </div>
        </div>
      </div>
    </div>
  </div>

  ${(vm.modal === 'accept') ? html`
    <div class="fixed inset-0 z-50 flex items-center justify-center p-md bg-on-surface/40 backdrop-blur-sm">
      <div class="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-xl p-xl flex flex-col space-y-md">
        <h2 class="font-title text-title font-bold text-on-surface">Accepter cette demande ?</h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant">En acceptant, vous indiquez à <strong>${vm.item.client_name_snapshot}</strong> que vous êtes disponible. Ses coordonnées vous seront transmises.</p>
        <div class="flex items-center justify-end gap-sm pt-xs">
          <button class="px-md py-xs rounded-lg hover:bg-surface-container text-on-surface-variant font-label-md" type="button" data-click="${vm.act(($event) => { vm.closeModal(); })}">Annuler</button>
          <button class="px-md py-xs rounded-lg bg-primary text-on-primary font-label-md font-semibold" type="button" data-click="${vm.act(($event) => { vm.accept(); })}">Confirmer l'acceptation</button>
        </div>
      </div>
    </div>
  ` : ''}

  ${(vm.modal === 'reject') ? html`
    <div class="fixed inset-0 z-50 flex items-center justify-center p-md bg-on-surface/40 backdrop-blur-sm">
      <div class="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-xl p-xl flex flex-col space-y-md">
        <h2 class="font-title text-title font-bold text-on-surface">Refuser cette demande ?</h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant">Cette demande sera indiquée comme refusée. Le client pourra rechercher un autre artisan.</p>
        <label class="font-label-sm font-semibold text-on-surface">Motif du refus (facultatif)</label>
        <input class="w-full h-11 px-sm rounded-lg bg-surface-container-lowest ring-1 ring-outline/30" placeholder="Planning complet, hors zone…" data-value="${vm.reason ?? ''}" data-input="${vm.act(($event) => { vm.reason = vm.typed(vm.reason, $event.target.value); })}"/>
        <div class="flex items-center justify-end gap-sm pt-xs">
          <button class="px-md py-xs rounded-lg hover:bg-surface-container text-on-surface-variant font-label-md" type="button" data-click="${vm.act(($event) => { vm.closeModal(); })}">Annuler</button>
          <button class="px-md py-xs rounded-lg bg-error text-on-error font-label-md font-semibold" type="button" data-click="${vm.act(($event) => { vm.reject(); })}">Confirmer le refus</button>
        </div>
      </div>
    </div>
  ` : ''}

  ${(vm.modal === 'complete') ? html`
    <div class="fixed inset-0 z-50 flex items-center justify-center p-md bg-on-surface/40 backdrop-blur-sm">
      <div class="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-xl p-xl flex flex-col space-y-md">
        <h2 class="font-title text-title font-bold text-on-surface">Clôturer la prestation ?</h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant">Cette action notifiera le client pour qu'il puisse laisser un avis.</p>
        <div class="flex items-center justify-end gap-sm pt-xs">
          <button class="px-md py-xs rounded-lg hover:bg-surface-container text-on-surface-variant font-label-md" type="button" data-click="${vm.act(($event) => { vm.closeModal(); })}">Annuler</button>
          <button class="px-md py-xs rounded-lg bg-tertiary text-on-tertiary font-label-md font-semibold" type="button" data-click="${vm.act(($event) => { vm.complete(); })}">Valider la clôture</button>
        </div>
      </div>
    </div>
  ` : ''}

  ${(vm.modal === 'photo') ? html`
    <div class="fixed inset-0 z-50 flex items-center justify-center p-md bg-on-surface/80 backdrop-blur-md">
      <div class="relative max-w-4xl w-full max-h-[85vh] bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        <div class="p-md flex items-center justify-between">
          <span class="font-label-md font-bold text-on-surface">Photo haute résolution</span>
          <button class="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center" type="button" data-click="${vm.act(($event) => { vm.closeModal(); })}">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div class="relative flex-1 bg-black flex items-center justify-center min-h-[360px] max-h-[70vh]">
          <img class="max-h-[70vh] w-auto max-w-full object-contain" alt="Vue agrandie" src="${vm.url(vm.photoUrl)}"/>
        </div>
      </div>
    </div>
  ` : ''}
  ` : (vm.error) ? html`
    <p class="text-error p-xl">${vm.error}</p>
  ` : html`
    <p class="p-xl text-on-surface-variant">Chargement…</p>
  `}
</main>
`;
