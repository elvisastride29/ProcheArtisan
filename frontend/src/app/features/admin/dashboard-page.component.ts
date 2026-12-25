import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { AdminArtisan, AdminStats, ClientReview, ClientServiceRequest } from '../../core/models';
import { csvStamp, downloadCsv, requestStatusLabel } from './admin-ui';

@Component({
  selector: 'app-admin-dashboard-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/dashboard.html',
})
export class AdminDashboardPageComponent implements OnInit {
  stats: AdminStats | null = null;
  pending: AdminArtisan[] = [];
  flaggedReviews: ClientReview[] = [];
  recentRequests: ClientServiceRequest[] = [];

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.stats().subscribe({ next: (res) => (this.stats = res.stats) });
    this.api.pendingArtisans().subscribe({ next: (res) => (this.pending = res.artisans.slice(0, 5)) });
    this.api.reviews('hidden').subscribe({ next: (res) => (this.flaggedReviews = res.reviews.slice(0, 5)) });
    this.api.requests().subscribe({ next: (res) => (this.recentRequests = res.requests.slice(0, 6)) });
  }

  pct(part: number, total: number): number {
    if (!total) {
      return 0;
    }
    return Math.round((part / total) * 1000) / 10;
  }

  inProgress(): number {
    if (!this.stats) {
      return 0;
    }
    return this.stats.requests_pending + this.stats.requests_accepted;
  }

  urgentCount(): number {
    if (!this.stats) {
      return 0;
    }
    return this.stats.artisans_pending + this.stats.reviews_hidden + this.stats.subscriptions_pending;
  }

  share(part: number): number {
    return this.pct(part, this.stats?.requests_total || 0);
  }

  artisanShare(part: number): number {
    return this.pct(part, this.stats?.artisans_total || 0);
  }

  completionPct(): number {
    return this.pct(this.stats?.requests_completed || 0, this.stats?.requests_total || 0);
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  syncedAt(): string {
    return new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(new Date());
  }

  exportCsv(): void {
    if (!this.stats) {
      return;
    }
    downloadCsv(
      csvStamp('tableau-de-bord'),
      ['indicateur', 'valeur'],
      Object.entries(this.stats).map(([key, value]) => [key, value]),
    );
  }
}
