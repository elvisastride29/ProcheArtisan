import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ClientServiceRequest } from '../../core/models';
import { RequestVoicePlayerComponent } from '../../shared/request-voice-player.component';
import { apiError, requestModerationLabel, requestStatusLabel } from './admin-ui';

@Component({
  selector: 'app-admin-request-detail-page',
  imports: [RouterLink, DatePipe, FormsModule, RequestVoicePlayerComponent],
  templateUrl: './templates/requestDetail.html',
})
export class AdminRequestDetailPageComponent implements OnInit {
  item: ClientServiceRequest | null = null;
  error = '';
  busy = false;
  rejectReason = '';
  showReject = false;

  constructor(
    private readonly api: AdminApiService,
    private readonly route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.request(id).subscribe({
      next: (res) => (this.item = res.request),
      error: (err) => (this.error = apiError(err)),
    });
  }

  label(status: string): string {
    return requestStatusLabel(status);
  }

  moderationLabel(): string {
    return requestModerationLabel(this.item?.moderation_status);
  }

  canModerate(): boolean {
    return this.item?.visibility === 'open' && this.item.moderation_status === 'pending';
  }

  approve(): void {
    if (!this.item || this.busy) {
      return;
    }
    this.busy = true;
    this.error = '';
    this.api.approveRequest(this.item.id).subscribe({
      next: (res) => {
        this.item = res.request;
        this.busy = false;
      },
      error: (err) => {
        this.busy = false;
        this.error = apiError(err);
      },
    });
  }

  reject(): void {
    if (!this.item || this.busy) {
      return;
    }
    const reason = this.rejectReason.trim();
    if (reason.length < 3) {
      this.error = 'Indiquez un motif de rejet (3 caractères minimum).';
      return;
    }
    this.busy = true;
    this.error = '';
    this.api.rejectRequest(this.item.id, reason).subscribe({
      next: (res) => {
        this.item = res.request;
        this.busy = false;
        this.showReject = false;
        this.rejectReason = '';
      },
      error: (err) => {
        this.busy = false;
        this.error = apiError(err);
      },
    });
  }

  place(): string {
    if (!this.item) {
      return '—';
    }
    return [this.item.city, this.item.district].filter(Boolean).join(', ') || '—';
  }

  artisanName(): string {
    return this.item?.artisan_profile?.display_name || 'Artisan non assigné';
  }

  eventLabel(type: string | undefined): string {
    const map: Record<string, string> = {
      created: 'Demande créée',
      accepted: 'Acceptée par l’artisan',
      rejected: 'Refusée par l’artisan',
      completed: 'Marquée comme terminée',
      cancelled: 'Annulée',
      message: 'Message échangé',
      interested: 'Artisan intéressé',
      moderation_approved: 'Validée par l’administrateur',
      moderation_rejected: 'Rejetée par l’administrateur',
    };
    return map[type || ''] || type || 'Événement';
  }

  timeline(): Array<{ title: string; at: string | null; detail: string }> {
    if (!this.item) {
      return [];
    }
    if (this.item.events?.length) {
      return this.item.events.map((e) => ({
        title: this.eventLabel(e.event_type || e.type),
        at: e.created_at,
        detail: e.comment || [e.actor?.first_name, e.actor?.last_name].filter(Boolean).join(' '),
      }));
    }
    const rows: Array<{ title: string; at: string | null; detail: string }> = [
      {
        title: 'Demande créée',
        at: this.item.created_at,
        detail: `Soumise par ${this.item.client_name_snapshot || 'le client'}.`,
      },
    ];
    if (this.item.accepted_at) {
      rows.push({ title: 'Acceptée', at: this.item.accepted_at, detail: `${this.artisanName()} a accepté la demande.` });
    }
    if (this.item.rejected_at) {
      rows.push({ title: 'Refusée', at: this.item.rejected_at, detail: this.item.rejection_reason || '' });
    }
    if (this.item.completed_at) {
      rows.push({ title: 'Terminée', at: this.item.completed_at, detail: 'Prestation clôturée.' });
    }
    if (this.item.cancelled_at) {
      rows.push({ title: 'Annulée', at: this.item.cancelled_at, detail: this.item.cancellation_reason || '' });
    }
    return rows;
  }

  copyLink(): void {
    void navigator.clipboard.writeText(window.location.href);
  }

  printPage(): void {
    window.print();
  }
}
