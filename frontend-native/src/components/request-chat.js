import { threadApi } from '../api/threads.js';
import { createView } from '../utils/component.js';
import { formatDate } from '../utils/format.js';
import { voiceRecorder } from './voice-recorder.js';
import template from './views/request-chat.js';

const MAX_BYTES = 10 * 1024 * 1024;
const POLL_MS = 2000;
const isAudio = (file) => file.type.startsWith('audio/') || /\.(webm|mp3|m4a|ogg|wav)$/i.test(file.name);

function uploadError(error) {
  if (error.status === 413) return 'Le fichier est trop volumineux.';
  const first = error.errors ? Object.values(error.errors).flat()[0] : undefined;
  if (first) return first;
  if (/failed to upload|uploaded/i.test(error.message)) return 'Impossible d’envoyer le fichier. Vérifiez le format et la taille (10 Mo max).';
  return error.message || 'Une erreur est survenue lors de l’envoi.';
}

function dayLabel(key) {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (key === today.toDateString()) return 'Aujourd’hui';
  if (key === yesterday.toDateString()) return 'Hier';
  return formatDate(key);
}

export function requestChat(element, { role, requestId, signal }) {
  const media = new Map();
  const failed = new Set();
  const loadingMedia = new Set();
  let recorder = null;
  let shown = 0;
  const vm = { messages: [], body: '', error: '', sending: false, loading: true, pendingFile: null, pendingPreview: '', previewImage: null };

  function setPending(file) {
    if (vm.pendingPreview) URL.revokeObjectURL(vm.pendingPreview);
    vm.pendingFile = file;
    vm.pendingPreview = file && (file.type.startsWith('image/') || isAudio(file)) ? URL.createObjectURL(file) : '';
  }

  async function prefetch(message) {
    const kind = message.attachment?.kind;
    if ((kind !== 'audio' && kind !== 'image') || media.has(message.id) || loadingMedia.has(message.id) || failed.has(message.id)) return;
    loadingMedia.add(message.id);
    try {
      const blob = await threadApi.attachment(role, requestId, message.id, { signal });
      if (!signal.aborted) media.set(message.id, URL.createObjectURL(blob));
    } catch {
      failed.add(message.id);
    }
    loadingMedia.delete(message.id);
    view.update();
  }

  async function refresh(silent = false) {
    try {
      const { messages } = await threadApi.messages(role, requestId, { signal });
      vm.messages = messages;
      messages.forEach(prefetch);
      if (!silent && !vm.sending) vm.error = '';
    } catch (error) {
      if (error.kind === 'abort') return;
      if (!silent) vm.error = error.message || 'Conversation indisponible.';
    }
    vm.loading = false;
    view.update();
  }

  async function send() {
    if (vm.sending || (!vm.body.trim() && !vm.pendingFile)) {
      vm.error = 'Écrivez un message ou joignez un fichier.';
      return;
    }
    vm.sending = true;
    vm.error = '';
    try {
      const { message } = await threadApi.send(role, requestId, vm.body, vm.pendingFile);
      if (message && !vm.messages.some((item) => item.id === message.id)) vm.messages = [...vm.messages, message];
      vm.body = '';
      setPending(null);
      recorder?.reset();
      vm.sending = false;
      refresh(true);
    } catch (error) {
      vm.sending = false;
      vm.error = uploadError(error);
    }
    view.update();
  }

  Object.assign(vm, {
    send,
    mediaUrl: (message) => media.get(message.id) ?? null,
    mediaFailed: (message) => failed.has(message.id),
    retryMedia(message) {
      failed.delete(message.id);
      prefetch(message);
    },
    openImage(message) {
      vm.previewImage = media.get(message.id) ?? null;
    },
    closeImage() {
      vm.previewImage = null;
    },
    async download(message) {
      try {
        const url = URL.createObjectURL(await threadApi.attachment(role, requestId, message.id));
        Object.assign(document.createElement('a'), { href: url, download: message.attachment?.name || 'piece-jointe' }).click();
        URL.revokeObjectURL(url);
      } catch {
        vm.error = 'Téléchargement impossible.';
        view.update();
      }
    },
    fileSize(bytes) {
      if (!bytes) return '';
      if (bytes < 1024) return `${bytes} o`;
      if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
      return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
    },
    bubbleClass: (message) => `max-w-[85%] rounded-2xl px-3 py-2 shadow-sm ${message.is_mine ? 'rounded-br-sm self-end text-white' : 'rounded-bl-sm self-start bg-white text-on-surface'}`,
    pendingKind() {
      if (!vm.pendingFile) return null;
      if (isAudio(vm.pendingFile)) return 'audio';
      return vm.pendingFile.type.startsWith('image/') ? 'image' : 'file';
    },
    dayGroups() {
      const groups = new Map();
      for (const message of vm.messages) {
        const key = new Date(message.created_at).toDateString();
        groups.set(key, [...(groups.get(key) ?? []), message]);
      }
      return [...groups].map(([key, items]) => ({ label: dayLabel(key), items }));
    },
    onFile(event) {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;
      if (file.size > MAX_BYTES) {
        vm.error = 'Le fichier est trop volumineux (10 Mo maximum).';
        return;
      }
      setPending(file);
      vm.error = '';
    },
    clearPending() {
      setPending(null);
      recorder?.reset();
    },
  });

  const view = createView(element, template, vm, {
    signal,
    slots: {
      recorder: (node, childSignal) => {
        recorder = voiceRecorder(node, {
          compact: true,
          signal: childSignal,
          onFile: (file) => {
            setPending(file);
            vm.error = '';
            view.update();
          },
        });
      },
    },
    after() {
      // Défile jusqu'au dernier message uniquement quand il en arrive un.
      if (vm.messages.length === shown) return;
      shown = vm.messages.length;
      const thread = element.querySelector('.overflow-y-auto');
      thread.scrollTop = thread.scrollHeight;
    },
  });

  view.update();
  refresh();
  const poll = setInterval(() => refresh(true), POLL_MS);
  signal.addEventListener('abort', () => {
    clearInterval(poll);
    setPending(null);
    media.forEach((url) => URL.revokeObjectURL(url));
  }, { once: true });
}
