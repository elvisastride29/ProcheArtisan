import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { AuthService } from '../core/auth/auth.service';
import { UnreadNotificationsService } from '../core/unread-notifications.service';
import { BrandLogoComponent } from '../shared/brand-logo.component';

@Component({
  selector: 'app-client-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, BrandLogoComponent],
  templateUrl: './client-layout.component.html',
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
export class ClientLayoutComponent implements OnInit, OnDestroy {
  menuOpen = false;
  private routerSub?: Subscription;

  constructor(
    readonly auth: AuthService,
    readonly unread: UnreadNotificationsService,
    private readonly router: Router,
  ) {}

  get unreadCount(): number {
    return this.unread.count();
  }

  ngOnInit(): void {
    this.unread.refresh();
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.menuOpen = false;
        this.unread.refresh();
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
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
    return this.fullName().charAt(0) || 'C';
  }
}
