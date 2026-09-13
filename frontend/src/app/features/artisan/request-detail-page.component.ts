import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ClientServiceRequest } from '../../core/models';
import { RequestChatComponent } from '../../shared/request-chat.component';
import { RequestVoicePlayerComponent } from '../../shared/request-voice-player.component';
import { apiError, initials, requestStatusLabel, statusBadgeClass } from './artisan-ui';

@Component({
  selector: 'app-artisan-request-detail-page',
  imports: [RouterLink, DatePipe, FormsModule, RequestChatComponent, RequestVoicePlayerComponent],
  templateUrl: './templates/requestDetail.html',
})
export class ArtisanRequestDetailPageComponent implements OnInit {
  item: ClientServiceRequest | null = null;
  error = '';
  reason = '';
  interestMessage = '';
  interestBusy = false;
  modal: '' | 'accept' | 'reject' | 'complete' | 'photo' = '';
  photoUrl = '';
  readonly statusBadgeClass = statusBadgeClass;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly api: ArtisanApiService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(() => this.reload());
  }

  reload(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.request(id).subscribe({
      next: (res) => (this.item = res.request),
      error: (err) => (this.error = apiError(err)),
    });
  }

  eventLabel(ev: { event_label?: string; event_type?: string; type?: string }): string {
    if (ev.event_label) {
      return ev.event_label;
    }
    const raw = (ev.event_type || ev.type || '').toLowerCase();
    const labels: Record<string, string> = {
      created: 'Créée',
      interested: 'Artisan intéressé',
      accepted: 'Acceptée',
      completed: 'Terminée',
      rejected: 'Refusée',
      cancelled: 'Annulée',
      moderation_approved: 'Validée par l’administrateur',
      moderation_rejected: 'Rejetée par l’administrateur',
    };
    return labels[raw] || ev.event_type || ev.type || 'Mise à jour';
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  initialsOf(name?: string | null): string {
    return initials(name);
  }

  locationLabel(): string {
    if (!this.item) {
      return '';
    }
    return [this.item.city, this.item.district].filter(Boolean).join(' — ');
  }

  mapsHref(): string {
    const q = encodeURIComponent(this.locationLabel());
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }

  telHref(): string | null {
    const phone = this.item?.client_phone_snapshot?.replace(/\s+/g, '');
    return phone ? `tel:${phone}` : null;
  }

  whatsappHref(): string | null {
    const digits = this.item?.client_phone_snapshot?.replace(/\D/g, '') ?? '';
    return digits ? `https://wa.me/${digits}` : null;
  }

  openPhoto(url: string): void {
    this.photoUrl = url;
    this.modal = 'photo';
  }

  closeModal(): void {
    this.modal = '';
    this.photoUrl = '';
  }

  alertTitle(): string {
    switch (this.item?.status) {
      case 'accepted':
        return 'Demande acceptée';
      case 'completed':
        return 'Prestation terminée';
      case 'rejected':
        return 'Demande refusée';
      case 'cancelled':
        return 'Demande annulée';
      default:
        return this.item?.can_express_interest ? 'Demande ouverte' : 'Demande à traiter';
    }
  }

  alertDesc(): string {
    switch (this.item?.status) {
      case 'accepted':
        return 'Les coordonnées du client sont débloquées. Échangez directement pour convenir de l’intervention.';
      case 'completed':
        return 'L’intervention est clôturée. Le client peut laisser un avis sur votre profil.';
      case 'rejected':
        return this.item.rejection_reason
          ? `Motif : ${this.item.rejection_reason}`
          : 'Cette demande a été refusée et reste consultable dans votre historique.';
      case 'cancelled':
        return this.item.cancellation_reason
          ? `Motif : ${this.item.cancellation_reason}`
          : 'Cette demande a été annulée.';
      default:
        return this.item?.can_express_interest
          ? 'Cette demande a été publiée par un client. Répondez pour proposer vos services.'
          : 'Acceptez la demande pour débloquer le contact client. Vos coordonnées ne lui sont pas encore transmises.';
    }
  }

  expressInterest(): void {
    if (!this.item || this.interestBusy) {
      return;
    }
    this.interestBusy = true;
    this.error = '';
    this.api.expressInterest(this.item.id, this.interestMessage).subscribe({
      next: (res) => {
        this.item = res.request;
        this.interestBusy = false;
        this.interestMessage = '';
      },
      error: (err) => {
        this.interestBusy = false;
        this.error = apiError(err);
      },
    });
  }

  accept(): void {
    if (!this.item) {
      return;
    }
    this.api.acceptRequest(this.item.id).subscribe({
      next: (res) => {
        this.item = res.request;
        this.closeModal();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  reject(): void {
    if (!this.item) {
      return;
    }
    this.api.rejectRequest(this.item.id, this.reason).subscribe({
      next: (res) => {
        this.item = res.request;
        this.closeModal();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  complete(): void {
    if (!this.item) {
      return;
    }
    this.api.completeRequest(this.item.id).subscribe({
      next: (res) => {
        this.item = res.request;
        this.closeModal();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  cancel(): void {
    if (!this.item) {
      return;
    }
    this.api.cancelRequest(this.item.id, this.reason).subscribe({
      next: (res) => (this.item = res.request),
      error: (err) => (this.error = apiError(err)),
    });
  }
}
