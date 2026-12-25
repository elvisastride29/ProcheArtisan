import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth/auth.service';
import { AdminApiService } from '../core/api/admin-api.service';
import { AdminStats } from '../core/models';
import { BrandLogoComponent } from '../shared/brand-logo.component';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule, BrandLogoComponent],
  templateUrl: './admin-layout.component.html',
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
export class AdminLayoutComponent implements OnInit {
  unread = 0;
  pendingArtisans = 0;
  stats: AdminStats | null = null;
  menuOpen = false;
  q = '';

  constructor(
    readonly auth: AuthService,
    private readonly api: AdminApiService,
    private readonly router: Router,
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
    this.api.stats().subscribe({
      next: (res) => (this.stats = res.stats),
      error: () => (this.stats = null),
    });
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

  onSearch(event: Event): void {
    event.preventDefault();
    const q = this.q.trim();
    void this.router.navigate(['/admin/artisans'], q ? { queryParams: { q } } : {});
  }
}
