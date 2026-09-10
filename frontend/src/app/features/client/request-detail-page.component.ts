import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ClientApiService } from '../../core/api/client-api.service';
import { ClientServiceRequest } from '../../core/models';

@Component({
  selector: 'app-client-request-detail-page',
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './templates/request-detail-live.html',
})
export class ClientRequestDetailPageComponent implements OnInit {
  item: ClientServiceRequest | null = null;
  error = '';
  rating = 5;
  comment = '';
  cancelReason = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly api: ClientApiService,
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.request(id).subscribe({
      next: (res) => (this.item = res.request),
      error: (err) => (this.error = err.error?.message ?? 'Demande introuvable.'),
    });
  }

  statusLabel(status: string): string {
    const map: Record<string, string> = {
      pending: 'En attente',
      accepted: 'Acceptée',
      rejected: 'Refusée',
      completed: 'Terminée',
      cancelled: 'Annulée',
    };
    return map[status] ?? status;
  }

  canCancel(): boolean {
    return this.item?.status === 'pending' || this.item?.status === 'accepted';
  }

  cancel(): void {
    if (!this.item) {
      return;
    }
    this.api.cancelRequest(this.item.id, this.cancelReason).subscribe({
      next: (res) => (this.item = res.request),
      error: (err) => (this.error = err.error?.message ?? 'Annulation impossible.'),
    });
  }

  review(): void {
    if (!this.item) {
      return;
    }
    this.api.createReview(this.item.id, this.rating, this.comment).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = err.error?.message ?? 'Avis impossible.'),
    });
  }
}
