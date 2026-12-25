import { artisanApi } from '../../api/artisan.js';
import { auth } from '../../auth/auth.js';
import { session } from '../../auth/session.js';
import { artisanView, initials, previewer } from './common.js';
import template from './views/account.js';

export default function accountPage(element, { signal, navigate }) {
  const user = session.user();
  const vm = { first_name: user?.first_name ?? '', last_name: user?.last_name ?? '', phone: user?.phone ?? '', profile: null, photo: null, photoPreview: null, error: '', saved: '', deleteHint: '' };
  const view = artisanView(element, template, vm, { signal, navigate });
  const preview = previewer(signal);

  Object.assign(vm, {
    initialsOf() {
      const current = session.user();
      return current ? initials(`${current.first_name} ${current.last_name}`) : 'A';
    },
    onPhoto(event) {
      vm.photo = event.target.files?.[0] ?? null;
      if (vm.photo) vm.photoPreview = preview(vm.photo);
    },
    clearPhoto() {
      vm.photo = null;
      vm.photoPreview = vm.profile?.photo_url ?? null;
    },
    logout: () => vm.auth.logout(),
    requestDelete() {
      vm.deleteHint = 'La suppression de compte n’est pas disponible ici. Contactez le support ProcheArtisan pour en faire la demande.';
    },
    save() {
      vm.error = '';
      vm.saved = '';
      view.run(async () => {
        await auth.updateMe({ first_name: vm.first_name, last_name: vm.last_name, phone: vm.phone || null });
        if (vm.photo) {
          const display_name = vm.profile?.display_name ?? `${vm.first_name} ${vm.last_name}`.trim();
          vm.profile = (await artisanApi.updateProfile({ display_name }, vm.photo)).profile;
          vm.photo = null;
          vm.photoPreview = vm.profile.photo_url;
        }
        vm.saved = 'Compte mis à jour.';
      });
    },
  });
  view.update();
  view.load(artisanApi.profile({ signal }), ({ profile }) => {
    vm.profile = profile;
    vm.photoPreview = profile?.photo_url ?? null;
  });
}
