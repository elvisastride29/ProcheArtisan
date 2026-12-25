// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../utils/html.js';

export default (vm) => html`<div class="flex flex-col gap-2">
  ${(!vm.compact) ? html`
    <p class="font-label-sm text-on-surface">Message vocal <span class="font-normal text-on-surface-variant">(facultatif, 10 Mo max)</span></p>
  ` : ''}
  <div class="flex flex-wrap items-center gap-2">
    ${(!vm.compact) ? html`
      <label class=" ${vm.importClass()}" title="Importer un audio" aria-label="Importer un audio">
        Importer un audio
        <input class="hidden" type="file" accept="audio/*,.webm,.mp3,.m4a,.ogg,.wav" data-change="${vm.act(($event) => { vm.onPick($event); })}"/>
      </label>
    ` : ''}
    <button class=" ${vm.micClass()}" type="button" style="touch-action: none" title="${vm.recording ? 'Relâcher ou cliquer pour arrêter' : 'Maintenir ou cliquer pour enregistrer'}" aria-label="${vm.recording ? 'Arrêter l’enregistrement' : 'Enregistrer un message vocal'}" data-pointerdown="${vm.act(($event) => { vm.onPointerDown($event); })}" data-pointerup="${vm.act(($event) => { vm.onPointerUp($event); })}" data-pointercancel="${vm.act(($event) => { vm.onPointerUp($event); })}" data-contextmenu="${vm.act(($event) => { $event.preventDefault(); })}">
      ${(vm.compact) ? html`
        <span class="material-symbols-outlined text-[22px]">${vm.recording ? 'stop' : 'mic'}</span>
        ${(vm.recording) ? html`
          <span class="font-label-sm">${vm.elapsed}s</span>
        ` : ''}
      ` : (vm.recording) ? html`
        Stop · ${vm.elapsed}s
      ` : html`
        ${vm.file ? 'Réenregistrer' : 'Enregistrer'}
      `}
    </button>
    ${(vm.file && !vm.compact) ? html`
      <button class="h-10 px-3 rounded-lg font-label-sm text-error" type="button" data-click="${vm.act(($event) => { vm.remove(); })}">Supprimer</button>
    ` : ''}
  </div>
  ${(vm.previewUrl && !vm.compact) ? html`
    <audio class="w-full" controls src="${vm.url(vm.previewUrl)}"></audio>
  ` : ''}
  ${(vm.error) ? html`
    <p class="text-error font-body-sm">${vm.error}</p>
  ` : ''}
</div>
`;
