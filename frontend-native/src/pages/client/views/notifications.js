// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="w-full px-lg pb-xl bg-surface flex-1">
  <div class="flex flex-col w-full max-w-5xl mx-auto gap-lg mt-lg">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-md pb-sm border-b border-surface-container-high">
      <div>
        <h1 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">Notifications</h1>
        <p class="font-body-md text-secondary mt-xs">Suivi réel de vos demandes et de votre compte.</p>
      </div>
      <button class="h-10 px-md rounded-lg bg-surface-container text-on-surface font-label-md disabled:opacity-50" type="button" ${(!vm.unreadCount() || vm.busy) ? html`disabled` : ''} data-click="${vm.act(($event) => { vm.markAll(); })}">
        Tout marquer comme lu
      </button>
    </div>

    <div class="flex flex-wrap items-center gap-xs">
      <button class="h-9 px-md rounded-full font-label-sm${(vm.tab === 'all') ? ' bg-primary' : ''}${(vm.tab === 'all') ? ' text-on-primary' : ''}${(vm.tab !== 'all') ? ' bg-surface-container' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTab('all'); })}">
        Toutes (${vm.items.length})
      </button>
      <button class="h-9 px-md rounded-full font-label-sm${(vm.tab === 'unread') ? ' bg-primary' : ''}${(vm.tab === 'unread') ? ' text-on-primary' : ''}${(vm.tab !== 'unread') ? ' bg-surface-container' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTab('unread'); })}">
        Non lues (${vm.unreadCount()})
      </button>
      <button class="h-9 px-md rounded-full font-label-sm${(vm.tab === 'read') ? ' bg-primary' : ''}${(vm.tab === 'read') ? ' text-on-primary' : ''}${(vm.tab !== 'read') ? ' bg-surface-container' : ''}" type="button" data-click="${vm.act(($event) => { vm.setTab('read'); })}">
        Lues (${vm.readCount()})
      </button>
    </div>

    ${(!vm.loaded && !vm.error) ? html`
      <div class="space-y-sm">
        ${vm.each([1, 2, 3]).map((n, $index) => html`
          <div class="h-24 rounded-xl bg-surface-container-low animate-pulse"></div>
        `)}
      </div>
    ` : (vm.error) ? html`
      <section class="bg-surface-container-lowest rounded-xl border border-error-container p-xl text-center">
        <h2 class="font-title text-on-surface">${vm.error}</h2>
        <button class="mt-md h-10 px-md rounded-lg bg-primary text-on-primary font-label-md" type="button" data-click="${vm.act(($event) => { vm.reload(); })}">Réessayer</button>
      </section>
    ` : (vm.items.length === 0) ? html`
      <section class="bg-surface-container-lowest rounded-xl border border-surface-container-high p-xl text-center">
        <span class="material-symbols-outlined text-[40px] text-primary">notifications</span>
        <h2 class="font-title text-on-surface mt-sm">Aucune notification</h2>
        <p class="font-body-sm text-secondary mt-xs">Vous serez informé ici dès qu’un artisan répond à une demande.</p>
        <a class="inline-flex mt-md h-10 px-md items-center rounded-lg bg-primary text-on-primary font-label-md" href="/client/search">Trouver un artisan</a>
      </section>
    ` : (vm.filtered().length === 0) ? html`
      <section class="bg-surface-container-lowest rounded-xl border border-surface-container-high p-xl text-center">
        <h2 class="font-title text-on-surface">Aucune notification dans cet onglet</h2>
        <button class="mt-md h-10 px-md rounded-lg bg-surface-container font-label-md" type="button" data-click="${vm.act(($event) => { vm.setTab('all'); })}">Voir toutes les notifications</button>
      </section>
    ` : html`
      <div class="space-y-sm">
        ${vm.each(vm.filtered()).map((n, $index) => html`
          <article class="rounded-xl border p-md sm:p-lg ${n.read_at ? 'bg-surface-container-lowest border-surface-container-high' : 'bg-surface-container-low border-primary'}">
            <div class="flex items-start gap-md">
              <span class="w-10 h-10 rounded-lg bg-primary/10 text-primary inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined">${vm.requestId(n) ? 'assignment' : 'info'}</span>
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-xs">
                  <h2 class="font-label-md font-bold text-on-surface">
                    ${(!n.read_at) ? html`
                      <span class="inline-block w-2 h-2 rounded-full bg-primary mr-xs align-middle"></span>
                    ` : ''}
                    ${n.title}
                  </h2>
                  <time class="font-caption text-secondary">${vm.date(n.created_at, 'd MMM y HH:mm')}</time>
                </div>
                <p class="font-body-sm text-secondary mt-xs">${n.body}</p>
                <div class="flex flex-wrap gap-xs mt-sm">
                  ${((rid) => (rid ? html`
                    <button class="h-9 px-sm rounded-lg bg-primary text-on-primary font-label-sm" type="button" data-click="${vm.act(($event) => { vm.open(n); })}">Voir la demande</button>
                  ` : ''))(vm.requestId(n))}
                  ${(!n.read_at) ? html`
                    <button class="h-9 px-sm rounded-lg bg-surface-container font-label-sm" type="button" data-click="${vm.act(($event) => { vm.mark(n); })}">Marquer comme lue</button>
                  ` : ''}
                </div>
              </div>
            </div>
          </article>
        `)}
      </div>
    `}
  </div>
</main>
`;
