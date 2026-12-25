import { adminApi } from '../../api/admin.js';
import { errorMessage } from '../../api/errors.js';
import { voicePlayer } from '../../components/voice-player.js';
import { adminView, requestModerationLabel, requestStatusLabel } from './common.js';
import template from './views/request-detail.js';

const EVENTS = {
  created: 'Demande créée',
  accepted: 'Acceptée par l’artisan',
  rejected: 'Refusée par l’artisan',
  completed: 'Marquée comme terminée',
  cancelled: 'Annulée',
  message: 'Message échangé',
  interested: 'Artisan intéressé',
  moderation_approved: 'Validée par l’administrateur',
  moderation_rejected: 'Rejetée par l’administrateur',
};

export default function requestDetailPage(element, { params, signal, navigate }) {
  const id = Number(params.id);
  const vm = { item: null, error: '', busy: false, rejectReason: '', showReject: false };
  const view = adminView(element, template, vm, {
    signal,
    navigate,
    slots: { 'voice-player': (node, childSignal) => voicePlayer(node, { role: 'admin', requestId: id, signal: childSignal }) },
  });

  // Une seule décision à la fois ; le bouton reste bloqué pendant l'envoi.
  async function moderate(request, done) {
    Object.assign(vm, { busy: true, error: '' });
    try {
      vm.item = (await request()).request;
      done?.();
    } catch (error) {
      vm.error = errorMessage(error);
    }
    vm.busy = false;
    view.update();
  }

  const artisanName = () => vm.item?.artisan_profile?.display_name || 'Artisan non assigné';

  Object.assign(vm, {
    artisanName,
    label: requestStatusLabel,
    moderationLabel: () => requestModerationLabel(vm.item?.moderation_status),
    canModerate: () => vm.item?.visibility === 'open' && vm.item.moderation_status === 'pending',
    approve() {
      if (vm.item && !vm.busy) moderate(() => adminApi.approveRequest(id));
    },
    reject() {
      if (!vm.item || vm.busy) return;
      const reason = vm.rejectReason.trim();
      if (reason.length < 3) {
        vm.error = 'Indiquez un motif de rejet (3 caractères minimum).';
        return;
      }
      moderate(() => adminApi.rejectRequest(id, reason), () => Object.assign(vm, { showReject: false, rejectReason: '' }));
    },
    place: () => (vm.item ? [vm.item.city, vm.item.district].filter(Boolean).join(', ') || '—' : '—'),
    eventLabel: (type) => EVENTS[type || ''] || type || 'Événement',
    timeline() {
      const item = vm.item;
      if (!item) return [];
      if (item.events?.length) {
        return item.events.map((e) => ({
          title: vm.eventLabel(e.event_type || e.type),
          at: e.created_at,
          detail: e.comment || [e.actor?.first_name, e.actor?.last_name].filter(Boolean).join(' '),
        }));
      }
      const rows = [{ title: 'Demande créée', at: item.created_at, detail: `Soumise par ${item.client_name_snapshot || 'le client'}.` }];
      if (item.accepted_at) rows.push({ title: 'Acceptée', at: item.accepted_at, detail: `${artisanName()} a accepté la demande.` });
      if (item.rejected_at) rows.push({ title: 'Refusée', at: item.rejected_at, detail: item.rejection_reason || '' });
      if (item.completed_at) rows.push({ title: 'Terminée', at: item.completed_at, detail: 'Prestation clôturée.' });
      if (item.cancelled_at) rows.push({ title: 'Annulée', at: item.cancelled_at, detail: item.cancellation_reason || '' });
      return rows;
    },
    copyLink: () => void navigator.clipboard.writeText(window.location.href),
    printPage: () => window.print(),
  });
  view.update();
  view.load(adminApi.request(id, { signal }), (res) => { vm.item = res.request; }, (message) => { vm.error = message; });
}
