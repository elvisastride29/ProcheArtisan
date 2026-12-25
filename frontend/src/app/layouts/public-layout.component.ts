import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { PublicApiService } from '../core/api/public-api.service';
import { AuthService } from '../core/auth/auth.service';
import { BrandLogoComponent } from '../shared/brand-logo.component';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, BrandLogoComponent],
  templateUrl: './public-layout.component.html',
})
export class PublicLayoutComponent implements OnInit {
  menuOpen = false;
  contactEmail = '';

  constructor(
    readonly auth: AuthService,
    private readonly router: Router,
    private readonly publicApi: PublicApiService,
  ) {}

  ngOnInit(): void {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.menuOpen = false;
    });
    this.publicApi.publicSettings().subscribe({
      next: (res) => {
        const email = res.settings?.['platform.contact_email'];
        this.contactEmail = typeof email === 'string' ? email : '';
      },
    });
  }

  hideChrome(): boolean {
    const url = this.router.url.split('?')[0];
    return (
      url.startsWith('/login') ||
      url.startsWith('/auth/google') ||
      url.startsWith('/register') ||
      url.startsWith('/mot-de-passe-oublie') ||
      url.startsWith('/reinitialiser-mot-de-passe')
    );
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
