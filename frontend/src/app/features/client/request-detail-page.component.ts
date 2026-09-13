import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ClientApiService } from '../../core/api/client-api.service';
import { ClientServiceRequest } from '../../core/models';
import { RequestChatComponent } from '../../shared/request-chat.component';
import { RequestVoicePlayerComponent } from '../../shared/request-voice-player.component';
import { publicationBadgeClass, requestPublicationLabel, requestStatusLabel, statusBadgeClass } from './client-ui';

@Component({
  selector: 'app-client-request-detail-page',
  imports: [RouterLink, DatePipe, FormsModule, RequestChatComponent, RequestVoicePlayerComponent],
  templateUrl: './templates/requestDetail.html',
})
export class ClientRequestDetailPageComponent implements OnInit {
  item: ClientServiceRequest | null = null;
  error = '';
  loaded = false;
  rating = 5;
  comment = '';
  cancelReason = '';
  confirmCancel = false;
  busy = false;
  readonly statusBadgeClass = statusBadgeClass;
  readonly publicationBadgeClass = publicationBadgeClass;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly api: ClientApiService,
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loaded = false;
    this.error = '';
    this.api.request(id).subscribe({
      next: (res) => {
        this.item = res.request;
        this.loaded = true;
      },
      error: (err) => {
        this.error = err.error?.message ?? 'Demande introuvable.';
        this.loaded = true;
      },
    });
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  publicationLabel(): string {
    return this.item ? requestPublicationLabel(this.item) : '';
  }

  canCancel(): boolean {
    return this.item?.status === 'pending' || this.item?.status === 'accepted';
  }

  isOpen(): boolean {
    return !!this.item?.is_open;
  }

  artisanName(): string {
    return this.item?.artisan_profile?.display_name || (this.isOpen() ? 'Publication ouverte' : 'Artisan');
  }

  canCall(): boolean {
    return !!this.phoneHref() && (this.item?.status === 'accepted' || this.item?.status === 'completed');
  }

  phoneHref(): string | null {
    const phone = (this.item?.artisan_profile?.contact_phone || '').replace(/\D/g, '');
    if (!phone) {
      return null;
    }
    return `tel:+${phone.startsWith('229') ? phone : '229' + phone}`;
  }

  whatsappHref(): string | null {
    const phone = (this.item?.artisan_profile?.contact_phone || '').replace(/\D/g, '');
    if (!phone) {
      return null;
    }
    const intl = phone.startsWith('229') ? phone : `229${phone}`;
    return `https://wa.me/${intl}`;
  }

  progressPercent(): number {
    switch (this.item?.status) {
      case 'pending':
        return 25;
      case 'accepted':
        return 75;
      case 'completed':
        return 100;
      case 'cancelled':
      case 'rejected':
        return 0;
      default:
        return 10;
    }
  }

  statusContext(): string {
    const name = this.artisanName();
    switch (this.item?.status) {
      case 'pending':
        if (this.item?.moderation_status === 'pending') {
          return 'Votre demande est en attente de validation par l’administrateur. Elle n’est pas encore visible par les artisans.';
        }
        if (this.item?.moderation_status === 'rejected') {
          return this.item.moderation_rejection_reason
            ? `Demande rejetée : ${this.item.moderation_rejection_reason}`
            : 'Cette demande a été rejetée par l’administrateur.';
        }
        return this.isOpen()
          ? 'Demande validée : les artisans concernés peuvent se positionner.'
          : `En attente de réponse de ${name}.`;
      case 'accepted':
        return `Les travaux sont en cours de planification avec ${name}.`;
      case 'completed':
        return 'Prestation terminée.';
      case 'cancelled':
        return 'Cette demande a été annulée.';
      case 'rejected':
        return 'Cette demande a été refusée.';
      default:
        return '';
    }
  }

  cancel(): void {
    if (!this.item || this.busy) {
      return;
    }
    if (!this.confirmCancel) {
      this.confirmCancel = true;
      return;
    }
    this.busy = true;
    this.api.cancelRequest(this.item.id, this.cancelReason).subscribe({
      next: (res) => {
        this.item = res.request;
        this.busy = false;
        this.confirmCancel = false;
        this.cancelReason = '';
      },
      error: (err) => {
        this.busy = false;
        this.error = err.error?.message ?? 'Annulation impossible.';
      },
    });
  }

  review(): void {
    if (!this.item || this.busy) {
      return;
    }
    this.busy = true;
    this.api.createReview(this.item.id, this.rating, this.comment).subscribe({
      next: () => {
        this.busy = false;
        this.reload();
      },
      error: (err) => {
        this.busy = false;
        this.error = err.error?.message ?? 'Avis impossible.';
      },
    });
  }
}
