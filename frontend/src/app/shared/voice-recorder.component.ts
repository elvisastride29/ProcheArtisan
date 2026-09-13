import { Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';

const MAX_BYTES = 10 * 1024 * 1024;
const MAX_SECONDS = 120;

@Component({
  selector: 'app-voice-recorder',
  templateUrl: './voice-recorder.component.html',
})
export class VoiceRecorderComponent implements OnDestroy {
  @Input() compact = false;
  @Output() fileChange = new EventEmitter<File | null>();

  recording = false;
  file: File | null = null;
  previewUrl = '';
  error = '';
  elapsed = 0;

  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private stream: MediaStream | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private holdStarted = 0;

  onPointerDown(event: PointerEvent): void {
    event.preventDefault();
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    this.holdStarted = Date.now();
    if (this.recording) {
      this.stop();
      return;
    }
    void this.start();
  }

  onPointerUp(event: PointerEvent): void {
    event.preventDefault();
    const held = Date.now() - this.holdStarted;
    if (this.recording && held >= 350) {
      this.stop();
    }
  }

  reset(): void {
    this.stop();
    this.clearFile();
    this.error = '';
  }

  importClass(): string {
    return this.compact
      ? 'h-11 w-11 inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface cursor-pointer'
      : 'h-10 px-3 rounded-lg bg-surface-container font-label-sm inline-flex items-center cursor-pointer';
  }

  micClass(): string {
    if (this.compact) {
      return this.recording
        ? 'h-11 min-w-11 px-3 inline-flex items-center justify-center gap-1 rounded-full bg-error text-white select-none'
        : 'h-11 w-11 inline-flex items-center justify-center rounded-full bg-primary text-on-primary select-none';
    }
    return this.recording
      ? 'h-10 px-3 rounded-lg bg-error-container text-on-error-container font-label-sm select-none'
      : 'h-10 px-3 rounded-lg bg-surface-container font-label-sm select-none';
  }

  async start(): Promise<void> {
    this.error = '';
    if (!navigator.mediaDevices?.getUserMedia) {
      this.error = 'L’enregistrement vocal n’est pas disponible sur cet appareil.';
      return;
    }
    try {
      this.clearFile();
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = this.pickMime();
      this.chunks = [];
      this.recorder = mime
        ? new MediaRecorder(this.stream, { mimeType: mime })
        : new MediaRecorder(this.stream);
      this.recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.chunks.push(event.data);
        }
      };
      this.recorder.onstop = () => this.finalize();
      this.recorder.start();
      this.recording = true;
      this.elapsed = 0;
      this.timer = setInterval(() => {
        this.elapsed += 1;
        if (this.elapsed >= MAX_SECONDS) {
          this.stop();
        }
      }, 1000);
    } catch {
      this.error = 'Microphone refusé ou indisponible.';
      this.releaseStream();
    }
  }

  stop(): void {
    if (this.recorder && this.recording) {
      this.recorder.stop();
    }
    this.recording = false;
    this.clearTimer();
  }

  onPick(event: Event): void {
    const input = event.target as HTMLInputElement;
    const picked = input.files?.[0] ?? null;
    input.value = '';
    if (!picked) {
      return;
    }
    if (picked.size > MAX_BYTES) {
      this.error = 'Fichier audio trop volumineux (10 Mo maximum).';
      return;
    }
    this.error = '';
    this.setFile(picked);
  }

  remove(): void {
    this.clearFile();
    this.fileChange.emit(null);
  }

  ngOnDestroy(): void {
    this.stop();
    this.releaseStream();
    this.clearFile();
    this.clearTimer();
  }

  private finalize(): void {
    const rawType = this.recorder?.mimeType || 'audio/webm';
    const type = rawType.split(';')[0] || 'audio/webm';
    const blob = new Blob(this.chunks, { type });
    this.releaseStream();
    this.recorder = null;
    if (blob.size > MAX_BYTES) {
      this.error = 'Enregistrement trop volumineux (10 Mo maximum).';
      return;
    }
    if (blob.size === 0) {
      this.error = 'Aucun son n’a été capturé.';
      return;
    }
    const extension = type.includes('mp4') ? 'm4a' : 'webm';
    this.setFile(new File([blob], `message-vocal.${extension}`, { type }));
  }

  private setFile(file: File): void {
    this.clearPreview();
    this.file = file;
    this.previewUrl = URL.createObjectURL(file);
    this.fileChange.emit(file);
  }

  private clearFile(): void {
    this.file = null;
    this.clearPreview();
  }

  private clearPreview(): void {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = '';
    }
  }

  private releaseStream(): void {
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = null;
  }

  private clearTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private pickMime(): string {
    const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
    return candidates.find((type) => MediaRecorder.isTypeSupported(type)) ?? '';
  }
}
