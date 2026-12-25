import { createView } from '../utils/component.js';
import template from './views/voice-recorder.js';

const MAX_BYTES = 10 * 1024 * 1024;
const MAX_SECONDS = 120;

export function voiceRecorder(element, { compact = false, onFile, signal }) {
  let recorder = null;
  let stream = null;
  let timer = null;
  let holdStarted = 0;
  const vm = { compact, recording: false, file: null, previewUrl: '', error: '', elapsed: 0 };

  const releaseStream = () => {
    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
  };
  const clearFile = () => {
    vm.file = null;
    if (vm.previewUrl) URL.revokeObjectURL(vm.previewUrl);
    vm.previewUrl = '';
  };
  const setFile = (file) => {
    clearFile();
    vm.file = file;
    vm.previewUrl = URL.createObjectURL(file);
    onFile(file);
  };
  const stop = () => {
    if (recorder && vm.recording) recorder.stop();
    vm.recording = false;
    clearInterval(timer);
  };

  function finalize(chunks) {
    const type = (recorder?.mimeType || 'audio/webm').split(';')[0] || 'audio/webm';
    const blob = new Blob(chunks, { type });
    releaseStream();
    recorder = null;
    if (signal.aborted) return;
    if (blob.size > MAX_BYTES) vm.error = 'Enregistrement trop volumineux (10 Mo maximum).';
    else if (!blob.size) vm.error = 'Aucun son n’a été capturé.';
    else setFile(new File([blob], `message-vocal.${type.includes('mp4') ? 'm4a' : 'webm'}`, { type }));
    view.update();
  }

  async function start() {
    vm.error = '';
    if (!navigator.mediaDevices?.getUserMedia) {
      vm.error = 'L’enregistrement vocal n’est pas disponible sur cet appareil.';
      return view.update();
    }
    try {
      clearFile();
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (signal.aborted) return releaseStream();
      const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find((type) => MediaRecorder.isTypeSupported(type));
      const chunks = [];
      recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : {});
      recorder.ondataavailable = (event) => event.data.size && chunks.push(event.data);
      recorder.onstop = () => finalize(chunks);
      recorder.start();
      vm.recording = true;
      vm.elapsed = 0;
      timer = setInterval(() => {
        vm.elapsed += 1;
        if (vm.elapsed >= MAX_SECONDS) stop();
        view.update();
      }, 1000);
    } catch {
      vm.error = 'Microphone refusé ou indisponible.';
      releaseStream();
    }
    view.update();
  }

  Object.assign(vm, {
    importClass: () => (compact
      ? 'h-11 w-11 inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface cursor-pointer'
      : 'h-10 px-3 rounded-lg bg-surface-container font-label-sm inline-flex items-center cursor-pointer'),
    micClass() {
      if (compact) {
        return vm.recording
          ? 'h-11 min-w-11 px-3 inline-flex items-center justify-center gap-1 rounded-full bg-error text-white select-none'
          : 'h-11 w-11 inline-flex items-center justify-center rounded-full bg-primary text-on-primary select-none';
      }
      return `h-10 px-3 rounded-lg font-label-sm select-none ${vm.recording ? 'bg-error-container text-on-error-container' : 'bg-surface-container'}`;
    },
    // Maintenir pour enregistrer, ou cliquer pour démarrer puis cliquer pour arrêter.
    onPointerDown(event) {
      event.preventDefault();
      event.target.closest('button')?.setPointerCapture?.(event.pointerId);
      holdStarted = Date.now();
      if (vm.recording) stop();
      else start();
    },
    onPointerUp(event) {
      event.preventDefault();
      if (vm.recording && Date.now() - holdStarted >= 350) stop();
    },
    onPick(event) {
      const picked = event.target.files?.[0];
      event.target.value = '';
      if (!picked) return;
      if (picked.size > MAX_BYTES) {
        vm.error = 'Fichier audio trop volumineux (10 Mo maximum).';
        return;
      }
      vm.error = '';
      setFile(picked);
    },
    remove() {
      clearFile();
      onFile(null);
    },
  });

  const view = createView(element, template, vm, { signal });
  signal.addEventListener('abort', () => {
    stop();
    releaseStream();
    clearFile();
  }, { once: true });
  view.update();
  return {
    reset() {
      stop();
      clearFile();
      vm.error = '';
      view.update();
    },
  };
}
