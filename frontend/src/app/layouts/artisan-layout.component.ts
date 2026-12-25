import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth/auth.service';
import { ArtisanApiService } from '../core/api/artisan-api.service';
import { BrandLogoComponent } from '../shared/brand-logo.component';

@Component({
  selector: 'app-artisan-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, BrandLogoComponent],
  templateUrl: './artisan-layout.component.html',
  styles: [`
    a.admin-nav-active,
    a.admin-nav-active > div span,
    a.admin-nav-active .material-symbols-outlined {
      color: #ffffff !important;
    }
    a.admin-nav-active {
      background-color: #006a42 !important;
    }
    a.admin-nav-active .admin-nav-badge {
      background: #ffffff !important;
      color: #006a42 !important;
    }
  `],
})
export class ArtisanLayoutComponent implements OnInit, OnDestroy {
  unread = 0;
  pendingRequests = 0;
  availableRequests = 0;
  menuOpen = false;
  subActive = false;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;

  constructor(
    readonly auth: AuthService,
    private readonly api: ArtisanApiService,
  ) {}

  ngOnInit(): void {
    this.api.unreadCount().subscribe({
      next: (res) => (this.unread = res.unread_count),
      error: () => (this.unread = 0),
    });
    this.api.requests('pending').subscribe({
      next: (res) => (this.pendingRequests = res.meta?.total ?? res.requests.length),
      error: () => (this.pendingRequests = 0),
    });
    this.api.availableRequests().subscribe({
      next: (res) => (this.availableRequests = res.meta?.total ?? res.requests.length),
      error: () => (this.availableRequests = 0),
    });
    this.api.currentSubscription().subscribe({
      next: (res) => (this.subActive = res.subscription?.status === 'active'),
      error: () => (this.subActive = false),
    });
    this.auth.heartbeat().subscribe();
    this.heartbeatTimer = setInterval(() => this.auth.heartbeat().subscribe(), 60_000);
  }

  ngOnDestroy(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
    }
  }

  asideClass(): string {
    const base =
      'fixed left-0 top-0 h-screen w-72 bg-surface-container-lowest shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-50 flex flex-col justify-between overflow-y-auto';
    return this.menuOpen ? `${base}` : `${base} hidden lg:flex`;
  }

  fullName(): string {
    const u = this.auth.user();
    return u ? `${u.first_name} ${u.last_name}` : '';
  }

  initial(): string {
    return this.fullName().charAt(0) || 'A';
  }
}
