import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { AdminArtisan, ArtisanSubscription, ClientReview, ClientServiceRequest } from '../../core/models';
import { apiError, initials, requestStatusLabel, verificationLabel } from './admin-ui';

@Component({
  selector: 'app-admin-artisan-detail-page',
  imports: [RouterLink, FormsModule, DatePipe],
  templateUrl: './templates/artisanDetail.html',
})
export class AdminArtisanDetailPageComponent implements OnInit {
  item: AdminArtisan | null = null;
  requests: ClientServiceRequest[] = [];
  reviews: ClientReview[] = [];
  subscription: ArtisanSubscription | null = null;
  error = '';
  reason = '';
  tab: 'overview' | 'profile' | 'services' | 'achievements' | 'zones' = 'overview';
  confirmSuspend = false;
  previewUrl: string | null = null;
  previewTitle = '';

  constructor(
    private readonly api: AdminApiService,
    private readonly route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.artisan(id).subscribe({
      next: (res) => {
        this.item = res.artisan;
        this.requests = res.requests ?? [];
        this.reviews = res.reviews ?? [];
        this.subscription = res.subscription ?? null;
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  label(status: string): string {
    return verificationLabel(status);
  }

  requestLabel(status: string): string {
    return requestStatusLabel(status);
  }

  initialsOf(): string {
    if (!this.item) {
      return '—';
    }
    return initials(
      this.item.user?.first_name,
      this.item.user?.last_name,
      this.item.display_name.slice(0, 2).toUpperCase(),
    );
  }

  city(): string {
    const loc = this.item?.locations?.find((l) => l.is_primary) ?? this.item?.locations?.[0];
    return loc ? [loc.city, loc.district].filter(Boolean).join(' · ') : '—';
  }

  primaryLocation(): string {
    const loc = this.item?.locations?.find((l) => l.is_primary);
    if (!loc) {
      return this.city();
    }
    return [loc.city, loc.district].filter(Boolean).join(' · ');
  }

  secondaryLocations(): Array<{ id: number; city: string; district: string | null }> {
    return (this.item?.locations ?? []).filter((l) => !l.is_primary);
  }

  tabClass(id: typeof this.tab): string {
    const active = this.tab === id;
    return active
      ? 'border-b-2 border-brand-600 text-brand-700 py-3.5 px-3 flex items-center gap-2'
      : 'border-b-2 border-transparent text-slate-500 hover:text-dark-900 hover:border-slate-300 py-3.5 px-3 flex items-center gap-2 transition-colors';
  }

  inscribedOn(): string {
    if (!this.item?.created_at) {
      return '—';
    }
    return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(
      new Date(this.item.created_at),
    );
  }

  completedCount(): number {
    return this.requests.filter((r) => r.status === 'completed').length;
  }

  activeServicesCount(): number {
    return (this.item?.services ?? []).filter((s) => s.is_active).length;
  }

  stars(rating: number): number[] {
    return Array.from({ length: Math.max(0, Math.min(5, Math.round(rating))) });
  }

  openPreview(url: string | null | undefined, title: string): void {
    if (!url) {
      return;
    }
    this.previewUrl = url;
    this.previewTitle = title;
  }

  closePreview(): void {
    this.previewUrl = null;
    this.previewTitle = '';
  }

  isOnline(): boolean {
    return Boolean(this.item?.user?.is_online);
  }

  presenceLabel(): string {
    return this.item?.user?.presence_label || 'Hors ligne';
  }

  run(action: 'verify' | 'reject' | 'suspend' | 'reopen' | 'restore'): void {
    if (!this.item) {
      return;
    }
    const id = this.item.id;
    const req =
      action === 'verify'
        ? this.api.verifyArtisan(id)
        : action === 'reject'
          ? this.api.rejectArtisan(id, this.reason)
          : action === 'suspend'
            ? this.api.suspendArtisan(id)
            : action === 'reopen'
              ? this.api.reopenArtisan(id)
              : this.api.restoreArtisan(id);
    req.subscribe({
      next: (res) => {
        this.item = res.artisan;
        this.error = '';
        this.confirmSuspend = false;
      },
      error: (err) => (this.error = apiError(err)),
    });
  }
}
