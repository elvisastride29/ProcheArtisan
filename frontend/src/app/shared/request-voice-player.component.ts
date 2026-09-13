import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { RequestThreadApiService, RequestParty } from '../core/api/request-thread-api.service';

@Component({
  selector: 'app-request-voice-player',
  template: `
    @if (src) {
      <div class="flex flex-col gap-1">
        <span class="font-label-sm">Message vocal du client</span>
        <audio class="w-full" controls [src]="src"></audio>
      </div>
    }
  `,
})
export class RequestVoicePlayerComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) requestId!: number;
  @Input({ required: true }) apiRole!: RequestParty;

  src = '';
  private objectUrl = '';

  constructor(private readonly api: RequestThreadApiService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['requestId'] || changes['apiRole']) {
      this.load();
    }
  }

  ngOnDestroy(): void {
    this.revoke();
  }

  private load(): void {
    this.revoke();
    if (!this.requestId || !this.apiRole) {
      return;
    }
    this.api.voiceBlob(this.apiRole, this.requestId).subscribe({
      next: (blob) => {
        this.objectUrl = URL.createObjectURL(blob);
        this.src = this.objectUrl;
      },
      error: () => {
        this.src = '';
      },
    });
  }

  private revoke(): void {
    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = '';
    }
  }
}
