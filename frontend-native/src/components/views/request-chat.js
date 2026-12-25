// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../utils/html.js';

export default (vm) => html`<section class="flex flex-col rounded-2xl border border-outline-variant/20 bg-surface-container-lowest shadow-sm overflow-hidden min-h-[28rem]">
  <header class="px-4 py-3 border-b border-outline-variant/20 flex items-center justify-between gap-3">
    <div>
      <h2 class="font-title text-title font-bold text-on-surface">Messagerie</h2>
      <p class="font-caption text-caption text-on-surface-variant">Visible uniquement par vous et l’autre partie de cette demande.</p>
    </div>
    ${(vm.sending) ? html`
      <span class="font-caption text-caption text-primary">Envoi…</span>
    ` : ''}
  </header>

  <div class="flex-1 overflow-y-auto p-4 flex flex-col gap-3 max-h-[28rem]" style="background:#e8efe9">
    ${(vm.loading) ? html`
      <p class="font-body-sm text-body-sm text-on-surface-variant">Chargement de la conversation…</p>
    ` : ''}
    ${vm.each(vm.dayGroups()).map((group, $index) => html`
      <div class="self-center px-3 py-1 rounded-full bg-white/80 text-on-surface-variant font-caption text-caption shadow-sm">${group.label}</div>
      ${vm.each(group.items).map((m, $index) => html`
        <article class=" ${vm.bubbleClass(m)}" style="background-color:${m.is_mine ? '#006a42' : '#ffffff'}">
          ${(m.body) ? html`
            <p class="font-body-sm text-body-sm whitespace-pre-wrap">${m.body}</p>
          ` : ''}

          ${(m.attachment?.kind === 'audio') ? html`
            ${(vm.mediaUrl(m)) ? html`
              <div class="flex items-center gap-2 mt-1 min-w-[220px]">
                <span class="material-symbols-outlined text-[28px]">play_circle</span>
                <audio class="flex-1 h-8" controls src="${vm.url(vm.mediaUrl(m) || '')}"></audio>
              </div>
            ` : (vm.mediaFailed(m)) ? html`
              <button class="mt-1 font-caption text-caption underline" type="button" data-click="${vm.act(($event) => { vm.retryMedia(m); })}">Réessayer l’audio</button>
            ` : html`
              <p class="mt-1 font-caption text-caption opacity-80">Chargement de l’audio…</p>
            `}
          ` : ''}

          ${(m.attachment?.kind === 'image') ? html`
            ${(vm.mediaUrl(m)) ? html`
              <button class="block mt-1 text-left" type="button" data-click="${vm.act(($event) => { vm.openImage(m); })}">
                <img class="max-h-48 rounded-lg" src="${vm.url(vm.mediaUrl(m) || '')}" alt="${m.attachment?.name || 'Photo'}"/>
              </button>
              <button class="mt-1 font-caption text-caption underline" type="button" data-click="${vm.act(($event) => { vm.download(m); })}">Télécharger</button>
            ` : (vm.mediaFailed(m)) ? html`
              <button class="mt-1 font-caption text-caption underline" type="button" data-click="${vm.act(($event) => { vm.retryMedia(m); })}">Réessayer l’image</button>
            ` : html`
              <p class="mt-1 font-caption text-caption opacity-80">Chargement de l’image…</p>
            `}
          ` : ''}

          ${(m.attachment?.kind === 'file') ? html`
            <div class="mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 bg-black/10">
              <span class="material-symbols-outlined text-[20px]">description</span>
              <div class="min-w-0 flex-1">
                <p class="font-label-sm truncate">${m.attachment?.name || 'Document'}</p>
                <p class="font-caption text-caption opacity-80">${vm.fileSize(m.attachment?.size)}</p>
              </div>
              <button class="underline font-caption text-caption shrink-0" type="button" data-click="${vm.act(($event) => { vm.download(m); })}">Télécharger</button>
            </div>
          ` : ''}

          <p class="font-caption text-[11px] mt-1 opacity-80 flex items-center justify-end gap-1">
            <span>${vm.date(m.created_at, 'HH:mm')}</span>
            ${(m.is_mine) ? html`
              <span class="material-symbols-outlined text-[14px]">${m.is_read ? 'done_all' : 'done'}</span>
            ` : ''}
          </p>
        </article>
      `)}
    `)}
    ${(!vm.loading && vm.messages.length === 0) ? html`
      <p class="font-body-sm text-body-sm text-on-surface-variant">Aucun message pour le moment. La conversation commence ici.</p>
    ` : ''}
  </div>

  <form class="p-3 border-t border-outline-variant/20 flex flex-col gap-2 bg-white" data-submit="${vm.act(($event) => { vm.send(); })}">
    ${(vm.pendingFile) ? html`
      <div class="flex items-center justify-between gap-2 font-caption text-caption bg-surface-container-low rounded-lg px-3 py-2">
        <div class="min-w-0">
          ${(vm.pendingKind() === 'image' && vm.pendingPreview) ? html`
            <img class="max-h-24 rounded-lg mb-1" src="${vm.url(vm.pendingPreview)}" alt="Aperçu"/>
          ` : ''}
          ${(vm.pendingKind() === 'audio') ? html`
            <audio class="w-full" controls src="${vm.url(vm.pendingPreview || '')}"></audio>
          ` : ''}
          <span>${vm.sending ? 'Envoi de' : 'Prêt à envoyer'} ${vm.pendingFile.name}</span>
        </div>
        ${(!vm.sending) ? html`
          <button type="button" data-click="${vm.act(($event) => { vm.clearPending(); })}">Retirer</button>
        ` : ''}
      </div>
    ` : ''}
    <div class="flex items-end gap-2">
      <label class="h-11 w-11 shrink-0 rounded-full bg-surface-container text-on-surface inline-flex items-center justify-center cursor-pointer" title="Joindre une photo" aria-label="Joindre une photo">
        <span class="material-symbols-outlined text-[22px]">photo_camera</span>
        <input class="hidden" type="file" accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif" ${(vm.sending) ? html`disabled` : ''} data-change="${vm.act(($event) => { vm.onFile($event); })}"/>
      </label>
      <label class="h-11 w-11 shrink-0 rounded-full bg-surface-container text-on-surface inline-flex items-center justify-center cursor-pointer" title="Joindre un fichier" aria-label="Joindre un fichier">
        <span class="material-symbols-outlined text-[22px]">attach_file</span>
        <input class="hidden" type="file" accept="audio/*,.webm,.mp3,.m4a,.ogg,.wav,.pdf,.doc,.docx,.xls,.xlsx,.txt,.zip,application/pdf" ${(vm.sending) ? html`disabled` : ''} data-change="${vm.act(($event) => { vm.onFile($event); })}"/>
      </label>
      <textarea class="flex-1 min-h-11 max-h-28 p-3 rounded-full bg-surface-container font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/20" name="body" placeholder="Message" rows="1" ${(vm.sending) ? html`disabled` : ''} data-value="${vm.body ?? ''}" data-input="${vm.act(($event) => { vm.body = vm.typed(vm.body, $event.target.value); })}"></textarea>
      <div class="shrink-0" data-keep="recorder"></div>
      <button class="h-11 w-11 shrink-0 rounded-full text-white inline-flex items-center justify-center disabled:opacity-50" type="submit" ${(vm.sending) ? html`disabled` : ''} title="Envoyer" aria-label="Envoyer" style="background-color:#006a42">
        <span class="material-symbols-outlined text-[22px]">send</span>
      </button>
    </div>
    ${(vm.error) ? html`
      <p class="text-error font-body-sm">${vm.error}</p>
    ` : ''}
  </form>
</section>

${(vm.previewImage) ? html`
  <div class="fixed inset-0 z-[80] bg-on-surface/70 flex items-center justify-center p-md" data-click="${vm.act(($event) => { vm.closeImage(); })}">
    <img class="max-h-[85vh] max-w-[90vw] rounded-xl shadow-xl" src="${vm.url(vm.previewImage)}" alt="Aperçu"/>
  </div>
` : ''}
`;
