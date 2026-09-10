import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth/auth.service';
import { ArtisanApiService } from '../core/api/artisan-api.service';

@Component({
  selector: 'app-artisan-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './artisan-layout.component.html',
})
export class ArtisanLayoutComponent implements OnInit {
  unread = 0;
  pendingRequests = 0;
  menuOpen = false;
  subActive = false;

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
    this.api.currentSubscription().subscribe({
      next: (res) => (this.subActive = res.subscription?.status === 'active'),
      error: () => (this.subActive = false),
    });
  }

  asideClass(): string {
    const base =
      'w-72 h-screen flex-col justify-between shrink-0 bg-white border-r border-slate-200 z-30 select-none';
    return this.menuOpen
      ? `${base} flex fixed inset-y-0 left-0`
      : `${base} hidden lg:flex`;
  }

  fullName(): string {
    const u = this.auth.user();
    return u ? `${u.first_name} ${u.last_name}` : '';
  }
}
