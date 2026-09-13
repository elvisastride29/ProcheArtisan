import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';
import { ClientApiService } from '../../core/api/client-api.service';
import { PublicApiService } from '../../core/api/public-api.service';
import { ClientReview, ClientServiceRequest, PublicArtisan } from '../../core/models';
import { publicationBadgeClass, requestPublicationLabel, requestStatusLabel, serviceIcon, statusBadgeClass, todayLabel } from './client-ui';

@Component({
  selector: 'app-client-dashboard-page',
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './templates/dashboard.html',
})
export class ClientDashboardPageComponent implements OnInit {
  q = '';
  city = '';
  requests: ClientServiceRequest[] = [];
  artisans: PublicArtisan[] = [];
  reviews: ClientReview[] = [];
  loaded = false;
  error = '';
  readonly serviceIcon = serviceIcon;
  readonly todayLabel = todayLabel;
  readonly statusBadgeClass = statusBadgeClass;
  readonly publicationBadgeClass = publicationBadgeClass;

  constructor(
    readonly auth: AuthService,
    private readonly clientApi: ClientApiService,
    private readonly publicApi: PublicApiService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loaded = false;
    this.error = '';
    this.clientApi.requests().subscribe({
      next: (res) => {
        this.requests = res.requests ?? [];
        this.loaded = true;
      },
      error: () => {
        this.error = 'Impossible de charger votre tableau de bord.';
        this.loaded = true;
      },
    });
    this.clientApi.reviews().subscribe({
      next: (res) => (this.reviews = res.reviews ?? []),
    });
    this.publicApi.searchArtisans({ per_page: 6 }).subscribe({
      next: (res) => (this.artisans = (res.artisans ?? []).slice(0, 3)),
    });
  }

  firstName(): string {
    return this.auth.user()?.first_name ?? '';
  }

  profileComplete(): boolean {
    return this.auth.user()?.profile_complete !== false;
  }

  recentRequests(): ClientServiceRequest[] {
    return this.requests.slice(0, 5);
  }

  count(status: string): number {
    return this.requests.filter((r) => r.status === status).length;
  }

  reviewsCount(): number {
    return this.reviews.length;
  }

  reviewsAverage(): string {
    if (!this.reviews.length) {
      return '—';
    }
    const sum = this.reviews.reduce((acc, rv) => acc + Number(rv.rating || 0), 0);
    return (sum / this.reviews.length).toFixed(1);
  }

  artisanName(r: ClientServiceRequest): string {
    return r.artisan_profile?.display_name || (r.visibility === 'open' || r.is_open ? 'Publication ouverte' : 'Artisan');
  }

  suggest(value: string): void {
    this.q = value;
    this.goSearch();
  }

  goSearch(): void {
    void this.router.navigate(['/client/search'], {
      queryParams: { q: this.q || null, city: this.city || null },
    });
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  publicationLabel(r: ClientServiceRequest): string {
    return requestPublicationLabel(r);
  }
}
