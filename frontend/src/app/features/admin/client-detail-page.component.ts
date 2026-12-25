import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ClientReview, ClientServiceRequest, User } from '../../core/models';
import { accountStatusLabel, apiError, initials, requestStatusLabel } from './admin-ui';

@Component({
  selector: 'app-admin-client-detail-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/clientDetail.html',
})
export class AdminClientDetailPageComponent implements OnInit {
  item: User | null = null;
  requestsCount = 0;
  reviewsCount = 0;
  requests: ClientServiceRequest[] = [];
  reviews: ClientReview[] = [];
  error = '';
  tab: 'overview' | 'demandes' | 'avis' | 'securite' = 'overview';

  constructor(
    private readonly api: AdminApiService,
    private readonly route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.client(id).subscribe({
      next: (res) => {
        this.item = res.client;
        this.requestsCount = res.requests_count;
        this.reviewsCount = res.reviews_count ?? res.reviews?.length ?? 0;
        this.requests = res.requests ?? [];
        this.reviews = res.reviews ?? [];
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  initialsOf(): string {
    return this.item ? initials(this.item.first_name, this.item.last_name) : '—';
  }

  statusLabel(): string {
    return this.item ? accountStatusLabel(this.item.account_status) : '';
  }

  requestLabel(status: string): string {
    return requestStatusLabel(status);
  }

  fullName(): string {
    return this.item ? `${this.item.first_name} ${this.item.last_name}` : '';
  }

  avgRating(): string {
    if (!this.reviews.length) {
      return '—';
    }
    const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / this.reviews.length).toFixed(1);
  }

  countStatus(status: string): number {
    return this.requests.filter((r) => r.status === status).length;
  }

  shareStatus(status: string): number {
    if (!this.requests.length) {
      return 0;
    }
    return Math.round((this.countStatus(status) / this.requests.length) * 1000) / 10;
  }

  completionPct(): number {
    return this.shareStatus('completed');
  }

  toggleAccount(): void {
    if (!this.item) {
      return;
    }
    const next = this.item.account_status === 'active' ? 'suspended' : 'active';
    this.api.updateClient(this.item.id, { account_status: next }).subscribe({
      next: (res) => {
        this.item = res.client;
        this.error = '';
      },
      error: (err) => (this.error = apiError(err)),
    });
  }
}
