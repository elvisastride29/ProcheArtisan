import { artisanApi } from '../../api/artisan.js';
import { errorMessage } from '../../api/errors.js';
import { requestChat } from '../../components/request-chat.js';
import { voicePlayer } from '../../components/voice-player.js';
import { artisanView, initials, statusLabel } from './common.js';
import template from './views/request-detail.js';

const EVENTS = {
  created: 'Créée', interested: 'Artisan intéressé', accepted: 'Acceptée', completed: 'Terminée', rejected: 'Refusée', cancelled: 'Annulée',
  moderation_approved: 'Validée par l’administrateur', moderation_rejected: 'Rejetée par l’administrateur',
};

export default function requestDetailPage(element, { params, signal, navigate }) {
  const id = Number(params.id);
  const vm = { item: null, error: '', reason: '', interestMessage: '', interestBusy: false, modal: '', photoUrl: '' };
  const view = artisanView(element, template, vm, {
    signal,
    navigate,
    slots: {
      chat: (node, childSignal) => requestChat(node, { role: 'artisan', requestId: id, signal: childSignal }),
      'voice-player': (node, childSignal) => voicePlayer(node, { role: 'artisan', requestId: id, signal: childSignal }),
    },
  });

  const closeModal = () => Object.assign(vm, { modal: '', photoUrl: '' });
  const act = (action, close = true) => {
    if (!vm.item) return;
    view.run(async () => {
      vm.item = (await action()).request;
      if (close) closeModal();
    });
  };
  const location = () => [vm.item?.city, vm.item?.district].filter(Boolean).join(' — ');

  Object.assign(vm, {
    statusLabel,
    initialsOf: initials,
    closeModal,
    locationLabel: location,
    eventLabel: (event) => event.event_label || EVENTS[(event.event_type || event.type || '').toLowerCase()] || event.event_type || event.type || 'Mise à jour',
    mapsHref: () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location())}`,
    telHref() {
      const phone = vm.item?.client_phone_snapshot?.replace(/\s+/g, '');
      return phone ? `tel:${phone}` : null;
    },
    whatsappHref() {
      const digits = vm.item?.client_phone_snapshot?.replace(/\D/g, '') ?? '';
      return digits ? `https://wa.me/${digits}` : null;
    },
    openPhoto(url) {
      Object.assign(vm, { modal: 'photo', photoUrl: url });
    },
    alertTitle: () => ({ accepted: 'Demande acceptée', completed: 'Prestation terminée', rejected: 'Demande refusée', cancelled: 'Demande annulée' })[vm.item?.status]
      ?? (vm.item?.can_express_interest ? 'Demande ouverte' : 'Demande à traiter'),
    alertDesc() {
      const { status, rejection_reason: rejected, cancellation_reason: cancelled, can_express_interest: open } = vm.item ?? {};
      if (status === 'accepted') return 'Les coordonnées du client sont débloquées. Échangez directement pour convenir de l’intervention.';
      if (status === 'completed') return 'L’intervention est clôturée. Le client peut laisser un avis sur votre profil.';
      if (status === 'rejected') return rejected ? `Motif : ${rejected}` : 'Cette demande a été refusée et reste consultable dans votre historique.';
      if (status === 'cancelled') return cancelled ? `Motif : ${cancelled}` : 'Cette demande a été annulée.';
      return open
        ? 'Cette demande a été publiée par un client. Répondez pour proposer vos services.'
        : 'Acceptez la demande pour débloquer le contact client. Vos coordonnées ne lui sont pas encore transmises.';
    },
    async expressInterest() {
      if (!vm.item || vm.interestBusy) return;
      vm.interestBusy = true;
      vm.error = '';
      view.update();
      await view.run(async () => {
        vm.item = (await artisanApi.expressInterest(id, vm.interestMessage)).request;
        vm.interestMessage = '';
      });
      vm.interestBusy = false;
      view.update();
    },
    accept: () => act(() => artisanApi.acceptRequest(id)),
    reject: () => act(() => artisanApi.rejectRequest(id, vm.reason)),
    complete: () => act(() => artisanApi.completeRequest(id)),
    cancel: () => act(() => artisanApi.cancelRequest(id, vm.reason), false),
  });
  view.update();
  view.load(artisanApi.request(id, { signal }), (res) => { vm.item = res.request; }, (error) => { vm.error = errorMessage(error); });
}
