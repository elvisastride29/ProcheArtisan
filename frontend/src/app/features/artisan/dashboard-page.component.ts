import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import {
  ArtisanProfile,
  ArtisanServiceOffer,
  ArtisanSubscription,
  ClientReview,
  ClientServiceRequest,
} from '../../core/models';
import { initials, requestStatusLabel, statusBadgeClass, todayLabel } from './artisan-ui';

@Component({
  selector: 'app-artisan-dashboard-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/dashboard.html',
})
export class ArtisanDashboardPageComponent implements OnInit {
  profile: ArtisanProfile | null = null;
  requests: ClientServiceRequest[] = [];
  reviews: ClientReview[] = [];
  offers: ArtisanServiceOffer[] = [];
  subscription: ArtisanSubscription | null = null;
  missingProfile = false;
  readonly statusBadgeClass = statusBadgeClass;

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
    this.api.reviews().subscribe({ next: (res) => (this.reviews = res.reviews) });
    this.api.services().subscribe({ next: (res) => (this.offers = res.services), error: () => (this.offers = []) });
    this.api.currentSubscription().subscribe({
      next: (res) => (this.subscription = res.subscription),
    });
  }

  firstName(): string {
    return this.auth.user()?.first_name ?? '';
  }

  today(): string {
    return todayLabel();
  }

  count(status: string): number {
    return this.requests.filter((r) => r.status === status).length;
  }

  recentRequests(): ClientServiceRequest[] {
    return this.requests.slice(0, 5);
  }

  recentReviews(): ClientReview[] {
    return this.reviews.slice(0, 4);
  }

  previewOffers(): ArtisanServiceOffer[] {
    return this.offers.slice(0, 3);
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  initialsOf(name?: string | null): string {
    return initials(name);
  }

  completenessPct(): number {
    if (!this.profile) {
      return 20;
    }
    const checks = [
      Boolean(this.profile.display_name),
      Boolean(this.profile.category),
      Boolean(this.profile.description),
      Boolean(this.profile.photo_url),
      Boolean(this.profile.cip_photo_url),
      Boolean(this.profile.contact_phone),
      Boolean(this.profile.years_of_experience),
      Boolean(this.profile.specialties?.length),
      Boolean(this.profile.completeness?.has_active_service),
      Boolean(this.profile.completeness?.has_primary_location),
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }

  profileComplete(): boolean {
    return this.completenessPct() >= 100;
  }

  verificationLabel(): string {
    const map: Record<string, string> = {
      pending: 'En attente de validation',
      verified: 'Profil vérifié',
      rejected: 'Profil refusé',
      suspended: 'Profil suspendu',
    };
    return map[this.profile?.verification_status ?? ''] ?? 'Profil incomplet';
  }

  city(): string {
    const loc = this.profile?.locations?.find((l) => l.is_primary) ?? this.profile?.locations?.[0];
    return loc ? [loc.city, loc.district].filter(Boolean).join(', ') : 'Zone non renseignée';
  }

  stars(rating: number): string {
    return '★'.repeat(Math.max(0, Math.min(5, Math.round(rating))));
  }
}
