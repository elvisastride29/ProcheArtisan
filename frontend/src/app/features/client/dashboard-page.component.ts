import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';
import { ClientApiService } from '../../core/api/client-api.service';
import { PublicApiService } from '../../core/api/public-api.service';
import { ClientServiceRequest, PublicArtisan } from '../../core/models';

@Component({
  selector: 'app-client-dashboard-page',
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './templates/dashboard-live.html',
})
export class ClientDashboardPageComponent implements OnInit {
  q = '';
  city = '';
  requests: ClientServiceRequest[] = [];
  artisans: PublicArtisan[] = [];
  reviewsCount = 0;

  constructor(
    readonly auth: AuthService,
    private readonly clientApi: ClientApiService,
    private readonly publicApi: PublicApiService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.clientApi.requests().subscribe({
      next: (res) => (this.requests = res.requests),
    });
    this.clientApi.reviews().subscribe({
      next: (res) => (this.reviewsCount = res.meta?.total ?? res.reviews.length),
    });
    this.publicApi.searchArtisans({}).subscribe({
      next: (res) => (this.artisans = res.artisans.slice(0, 3)),
    });
  }

  firstName(): string {
    return this.auth.user()?.first_name ?? '';
  }

  count(status: string): number {
    return this.requests.filter((r) => r.status === status).length;
  }

  goSearch(): void {
    void this.router.navigate(['/client/search'], {
      queryParams: { q: this.q || null, city: this.city || null },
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
}
