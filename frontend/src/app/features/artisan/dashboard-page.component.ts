import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ArtisanProfile, ArtisanSubscription, ClientServiceRequest } from '../../core/models';
import { requestStatusLabel } from './artisan-ui';

@Component({
  selector: 'app-artisan-dashboard-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/dashboard-live.html',
})
export class ArtisanDashboardPageComponent implements OnInit {
  profile: ArtisanProfile | null = null;
  requests: ClientServiceRequest[] = [];
  reviewsCount = 0;
  subscription: ArtisanSubscription | null = null;
  missingProfile = false;

  constructor(
    readonly auth: AuthService,
    private readonly api: ArtisanApiService,
  ) {}

  ngOnInit(): void {
    this.api.profile().subscribe({
      next: (res) => {
        this.profile = res.profile;
        this.missingProfile = !res.profile;
      },
      error: () => (this.missingProfile = true),
    });
    this.api.requests().subscribe({ next: (res) => (this.requests = res.requests) });
    this.api.reviews().subscribe({
      next: (res) => (this.reviewsCount = res.meta?.total ?? res.reviews.length),
    });
    this.api.currentSubscription().subscribe({
      next: (res) => (this.subscription = res.subscription),
    });
  }

  firstName(): string {
    return this.auth.user()?.first_name ?? '';
  }

  count(status: string): number {
    return this.requests.filter((r) => r.status === status).length;
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  verificationLabel(): string {
    const map: Record<string, string> = {
      pending: 'En attente de validation',
      verified: 'Profil vérifié',
      rejected: 'Profil refusé',
    };
    return map[this.profile?.verification_status ?? ''] ?? 'Profil incomplet';
  }
}
