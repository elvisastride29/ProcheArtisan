import { adminApi } from '../../api/admin.js';
import { accountStatusLabel, adminView, csvStamp, downloadCsv, filterable, initials, matchesQuery } from './common.js';
import template from './views/clients.js';

export default function clientsPage(element, { signal, navigate }) {
  const vm = { items: [] };
  filterable(vm, { q: '', statusFilter: '', sort: 'recent' });
  const view = adminView(element, template, vm, { signal, navigate });
  const countStatus = (status) => vm.items.filter((c) => c.account_status === status).length;

  Object.assign(vm, {
    filtered() {
      const list = vm.items.filter((c) => matchesQuery([c.first_name, c.last_name, c.email, c.phone], vm.q) && (!vm.statusFilter || c.account_status === vm.statusFilter));
      const orders = {
        name_asc: (a, b) => `${a.last_name} ${a.first_name}`.localeCompare(`${b.last_name} ${b.first_name}`, 'fr'),
        oldest: (a, b) => (a.created_at || '').localeCompare(b.created_at || ''),
        requests_desc: (a, b) => (b.requests_count || 0) - (a.requests_count || 0),
      };
      return list.sort(orders[vm.sort] ?? ((a, b) => (b.created_at || '').localeCompare(a.created_at || '') || b.id - a.id));
    },
    paged: () => vm.pager.slice(vm.filtered()),
    initialsOf: (c) => initials(c.first_name, c.last_name),
    statusLabel: accountStatusLabel,
    activeCount: () => countStatus('active'),
    suspendedCount: () => countStatus('suspended'),
    newCount() {
      const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
      return vm.items.filter((c) => c.created_at && new Date(c.created_at).getTime() >= cutoff).length;
    },
    reload: () => view.load(adminApi.clients({ signal }), (res) => { vm.items = res.clients; }),
    exportCsv() {
      downloadCsv(
        csvStamp('clients'),
        ['id', 'prenom', 'nom', 'email', 'telephone', 'statut', 'demandes', 'inscription'],
        vm.filtered().map((c) => [c.id, c.first_name, c.last_name, c.email, c.phone, accountStatusLabel(c.account_status), c.requests_count ?? 0, c.created_at ?? '']),
      );
    },
  });
  view.update();
  vm.reload();
}
