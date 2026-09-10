import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ClientServiceRequest } from '../../core/models';
import { apiError, requestStatusLabel } from './artisan-ui';

@Component({
  selector: 'app-artisan-request-detail-page',
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './templates/request-detail-live.html',
})
export class ArtisanRequestDetailPageComponent implements OnInit {
  item: ClientServiceRequest | null = null;
  error = '';
  reason = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly api: ArtisanApiService,
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.request(id).subscribe({
      next: (res) => (this.item = res.request),
      error: (err) => (this.error = apiError(err)),
    });
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  accept(): void {
    if (!this.item) {
      return;
    }
    this.api.acceptRequest(this.item.id).subscribe({
      next: (res) => (this.item = res.request),
      error: (err) => (this.error = apiError(err)),
    });
  }

  reject(): void {
    if (!this.item) {
      return;
    }
    this.api.rejectRequest(this.item.id, this.reason).subscribe({
      next: (res) => (this.item = res.request),
      error: (err) => (this.error = apiError(err)),
    });
  }

  complete(): void {
    if (!this.item) {
      return;
    }
    this.api.completeRequest(this.item.id).subscribe({
      next: (res) => (this.item = res.request),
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
