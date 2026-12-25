import { clientApi } from '../../api/client-space.js';
import { requestChat } from '../../components/request-chat.js';
import { voicePlayer } from '../../components/voice-player.js';
import { clientView, phoneDigits, publicationLabel } from './common.js';
import template from './views/request-detail.js';

const PROGRESS = { pending: 25, accepted: 75, completed: 100, cancelled: 0, rejected: 0 };

export default function requestDetailPage(element, { params, signal, navigate }) {
  const id = Number(params.id);
  const vm = { item: null, error: '', loaded: false, rating: 5, comment: '', cancelReason: '', confirmCancel: false, busy: false };
  const view = clientView(element, template, vm, {
    signal,
    navigate,
    slots: {
      chat: (node, childSignal) => requestChat(node, { role: 'client', requestId: id, signal: childSignal }),
      'voice-player': (node, childSignal) => voicePlayer(node, { role: 'client', requestId: id, signal: childSignal }),
    },
  });

  async function reload() {
    vm.error = '';
    try {
      vm.item = (await clientApi.request(id, { signal })).request;
    } catch (error) {
      if (error.kind === 'abort') return;
      vm.error = error.message || 'Demande introuvable.';
    }
    vm.loaded = true;
    view.update();
  }

  async function act(action, fallback) {
    vm.busy = true;
    view.update();
    try {
      await action();
    } catch (error) {
      vm.error = error.message || fallback;
    }
    vm.busy = false;
    view.update();
  }

  const isOpen = () => !!vm.item?.is_open;
  const name = () => vm.item?.artisan_profile?.display_name || (isOpen() ? 'Publication ouverte' : 'Artisan');
  const digits = () => phoneDigits(vm.item?.artisan_profile?.contact_phone);
  const phoneHref = () => (digits() ? `tel:+${digits()}` : null);

  Object.assign(vm, {
    isOpen,
    phoneHref,
    artisanName: name,
    publicationLabel: () => (vm.item ? publicationLabel(vm.item) : ''),
    whatsappHref: () => (digits() ? `https://wa.me/${digits()}` : null),
    canCall: () => !!phoneHref() && ['accepted', 'completed'].includes(vm.item?.status),
    canCancel: () => ['pending', 'accepted'].includes(vm.item?.status),
    progressPercent: () => PROGRESS[vm.item?.status] ?? 10,
    statusContext() {
      const { status, moderation_status: moderation, moderation_rejection_reason: reason } = vm.item ?? {};
      if (status === 'pending') {
        if (moderation === 'pending') return 'Votre demande est en attente de validation par l’administrateur. Elle n’est pas encore visible par les artisans.';
        if (moderation === 'rejected') return reason ? `Demande rejetée : ${reason}` : 'Cette demande a été rejetée par l’administrateur.';
        return isOpen() ? 'Demande validée : les artisans concernés peuvent se positionner.' : `En attente de réponse de ${name()}.`;
      }
      return {
        accepted: `Les travaux sont en cours de planification avec ${name()}.`,
        completed: 'Prestation terminée.',
        cancelled: 'Cette demande a été annulée.',
        rejected: 'Cette demande a été refusée.',
      }[status] ?? '';
    },
    cancel() {
      if (!vm.item || vm.busy) return;
      if (!vm.confirmCancel) {
        vm.confirmCancel = true;
        return;
      }
      act(async () => {
        vm.item = (await clientApi.cancelRequest(id, vm.cancelReason)).request;
        vm.confirmCancel = false;
        vm.cancelReason = '';
      }, 'Annulation impossible.');
    },
    review() {
      if (!vm.item || vm.busy) return;
      act(async () => {
        await clientApi.createReview(id, vm.rating, vm.comment);
        await reload();
      }, 'Avis impossible.');
    },
  });
  view.update();
  reload();
}
