import { DatePipe } from '@angular/common';
import { Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { interval, Subscription } from 'rxjs';
import { RequestThreadApiService } from '../core/api/request-thread-api.service';
import { RequestMessage } from '../core/models';
import { VoiceRecorderComponent } from './voice-recorder.component';

@Component({
  selector: 'app-request-chat',
  imports: [DatePipe, FormsModule, VoiceRecorderComponent],
  templateUrl: './request-chat.component.html',
})
export class RequestChatComponent implements OnInit, OnDestroy {
  @Input({ required: true }) requestId!: number;
  @Input({ required: true }) apiRole!: 'client' | 'artisan';

  messages: RequestMessage[] = [];
  body = '';
  error = '';
  sending = false;
  loading = true;
  pendingFile: File | null = null;
  pendingPreview = '';
  previewImage: string | null = null;
  objectUrls = new Map<number, string>();
  failedMedia = new Set<number>();
  private loadingMedia = new Set<number>();

  @ViewChild(VoiceRecorderComponent) recorder?: VoiceRecorderComponent;
  @ViewChild('thread') thread?: ElementRef<HTMLElement>;

  private poll?: Subscription;

  constructor(private readonly api: RequestThreadApiService) {}

  ngOnInit(): void {
    this.refresh();
    this.poll = interval(2000).subscribe(() => this.refresh(true));
  }

  ngOnDestroy(): void {
    this.poll?.unsubscribe();
    this.revokePending();
    this.objectUrls.forEach((url) => URL.revokeObjectURL(url));
    this.objectUrls.clear();
  }

  onVoice(file: File | null): void {
    this.setPending(file);
    this.error = '';
  }

  onFile(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    input.value = '';
    if (!file) {
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      this.error = 'Le fichier est trop volumineux (10 Mo maximum).';
      return;
    }
    this.setPending(file);
    this.error = '';
  }

  clearPending(): void {
    this.setPending(null);
  }

  send(): void {
    if (this.sending || (!this.body.trim() && !this.pendingFile)) {
      this.error = 'Écrivez un message ou joignez un fichier.';
      return;
    }
    this.sending = true;
    this.error = '';
    this.api.send(this.apiRole, this.requestId, this.body, this.pendingFile).subscribe({
      next: (res) => {
        if (res.message && !this.messages.some((m) => m.id === res.message.id)) {
          this.messages = [...this.messages, res.message];
          if (res.message.attachment) {
            this.prefetchMedia([res.message]);
          }
        }
        this.body = '';
        this.setPending(null);
        this.recorder?.reset();
        this.sending = false;
        queueMicrotask(() => this.scrollToBottom());
        this.refresh(true);
      },
      error: (err) => {
        this.sending = false;
        this.error = this.uploadError(err);
      },
    });
  }

  mediaUrl(message: RequestMessage): string | null {
    if (!message.attachment) {
      return null;
    }
    return this.objectUrls.get(message.id) ?? null;
  }

  mediaFailed(message: RequestMessage): boolean {
    return this.failedMedia.has(message.id);
  }

  retryMedia(message: RequestMessage): void {
    this.failedMedia.delete(message.id);
    this.objectUrls.delete(message.id);
    this.prefetchMedia([message]);
  }

  openImage(message: RequestMessage): void {
    const url = this.mediaUrl(message);
    if (url) {
      this.previewImage = url;
    }
  }

  closeImage(): void {
    this.previewImage = null;
  }

  download(message: RequestMessage): void {
    if (!message.attachment) {
      return;
    }
    this.api.attachmentBlob(this.apiRole, this.requestId, message.id).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = message.attachment?.name || 'piece-jointe';
        link.click();
        URL.revokeObjectURL(url);
      },
      error: () => {
        this.error = 'Téléchargement impossible.';
      },
    });
  }

  fileSize(bytes?: number | null): string {
    if (!bytes) {
      return '';
    }
    if (bytes < 1024) {
      return `${bytes} o`;
    }
    if (bytes < 1024 * 1024) {
      return `${Math.round(bytes / 1024)} Ko`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
  }

  bubbleClass(message: RequestMessage): string {
    return message.is_mine
      ? 'max-w-[85%] rounded-2xl rounded-br-sm px-3 py-2 shadow-sm self-end text-white'
      : 'max-w-[85%] rounded-2xl rounded-bl-sm px-3 py-2 shadow-sm self-start bg-white text-on-surface';
  }

  pendingKind(): 'audio' | 'image' | 'file' | null {
    if (!this.pendingFile) {
      return null;
    }
    if (this.pendingFile.type.startsWith('audio/') || /\.(webm|mp3|m4a|ogg|wav)$/i.test(this.pendingFile.name)) {
      return 'audio';
    }
    if (this.pendingFile.type.startsWith('image/')) {
      return 'image';
    }
    return 'file';
  }

  dayGroups(): { label: string; items: RequestMessage[] }[] {
    const groups = new Map<string, RequestMessage[]>();
    for (const message of this.messages) {
      const key = new Date(message.created_at).toDateString();
      const list = groups.get(key) ?? [];
      list.push(message);
      groups.set(key, list);
    }
    return [...groups.entries()].map(([key, items]) => ({
      label: this.dayLabel(key),
      items,
    }));
  }

  private dayLabel(dateString: string): string {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if (date.toDateString() === today.toDateString()) {
      return 'Aujourd’hui';
    }
    if (date.toDateString() === yesterday.toDateString()) {
      return 'Hier';
    }
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  private uploadError(err: { status?: number; error?: { message?: string; errors?: Record<string, string[]> } }): string {
    if (err.status === 413) {
      return 'Le fichier est trop volumineux.';
    }
    const errors = err.error?.errors;
    const first = errors ? (Object.values(errors).flat()[0] as string | undefined) : undefined;
    if (first) {
      return first;
    }
    const message = err.error?.message ?? '';
    if (/failed to upload|uploaded/i.test(message)) {
      return 'Impossible d’envoyer le fichier. Vérifiez le format et la taille (10 Mo max).';
    }
    return message || 'Une erreur est survenue lors de l’envoi.';
  }

  private refresh(silent = false): void {
    this.api.messages(this.apiRole, this.requestId).subscribe({
      next: (res) => {
        const previous = this.messages.length;
        this.messages = res.messages;
        this.prefetchMedia(res.messages);
        this.loading = false;
        if (!silent) {
          this.error = this.sending ? this.error : '';
        }
        if (res.messages.length !== previous) {
          queueMicrotask(() => this.scrollToBottom());
        }
      },
      error: (err) => {
        this.loading = false;
        if (!silent) {
          this.error = err.error?.message ?? 'Conversation indisponible.';
        }
      },
    });
  }

  private prefetchMedia(messages: RequestMessage[]): void {
    for (const message of messages) {
      if (!message.attachment || this.objectUrls.has(message.id) || this.loadingMedia.has(message.id)) {
        continue;
      }
      if (message.attachment.kind !== 'audio' && message.attachment.kind !== 'image') {
        continue;
      }
      this.loadingMedia.add(message.id);
      this.api.attachmentBlob(this.apiRole, this.requestId, message.id).subscribe({
        next: (blob) => {
          this.loadingMedia.delete(message.id);
          this.failedMedia.delete(message.id);
          this.objectUrls.set(message.id, URL.createObjectURL(blob));
          this.objectUrls = new Map(this.objectUrls);
        },
        error: () => {
          this.loadingMedia.delete(message.id);
          this.failedMedia.add(message.id);
        },
      });
    }
  }

  private scrollToBottom(): void {
    const el = this.thread?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }

  private setPending(file: File | null): void {
    this.revokePending();
    this.pendingFile = file;
    const canPreview = !!file && (file.type.startsWith('image/') || file.type.startsWith('audio/') || /\.(webm|mp3|m4a|ogg|wav)$/i.test(file.name));
    this.pendingPreview = canPreview && file ? URL.createObjectURL(file) : '';
  }

  private revokePending(): void {
    if (this.pendingPreview) {
      URL.revokeObjectURL(this.pendingPreview);
      this.pendingPreview = '';
    }
  }
}
