import { threadApi } from '../api/threads.js';
import { html, render } from '../utils/html.js';

export async function voicePlayer(element, { role, requestId, signal }) {
  try {
    const url = URL.createObjectURL(await threadApi.voice(role, requestId, { signal }));
    signal.addEventListener('abort', () => URL.revokeObjectURL(url), { once: true });
    render(element, html`<div class="flex flex-col gap-1"><span class="font-label-sm">Message vocal du client</span><audio class="w-full" controls src="${url}"></audio></div>`);
  } catch {
    // Pas de message vocal sur cette demande.
  }
}
