import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth/auth.service';
import { AdminApiService } from '../core/api/admin-api.service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent implements OnInit {
  unread = 0;
  pendingArtisans = 0;
  menuOpen = false;

  constructor(
    readonly auth: AuthService,
    private readonly api: AdminApiService,
  ) {}

  ngOnInit(): void {
    this.api.unreadCount().subscribe({
      next: (res) => (this.unread = res.unread_count),
      error: () => (this.unread = 0),
    });
    this.api.pendingArtisans().subscribe({
      next: (res) => (this.pendingArtisans = res.meta?.total ?? res.artisans.length),
      error: () => (this.pendingArtisans = 0),
    });
  }

  asideClass(): string {
    const base =
      'w-72 h-screen shrink-0 bg-surface-container-lowest border-r border-outline-variant/30 z-30 flex-col';
    return this.menuOpen
      ? `${base} flex fixed inset-y-0 left-0`
      : `${base} hidden lg:flex`;
  }

  fullName(): string {
    const u = this.auth.user();
    return u ? `${u.first_name} ${u.last_name}` : '';
  }
}
