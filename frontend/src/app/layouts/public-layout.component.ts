import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth/auth.service';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './public-layout.component.html',
})
export class PublicLayoutComponent {
  constructor(
    readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  hideChrome(): boolean {
    const url = this.router.url.split('?')[0];
    return (
      url.startsWith('/login') ||
      url.startsWith('/register') ||
      url.startsWith('/mot-de-passe-oublie') ||
      url.startsWith('/reinitialiser-mot-de-passe')
    );
  }

  navClass(active: boolean): string {
    return active
      ? 'font-label-md text-label-md text-primary font-semibold transition-colors'
      : 'font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors';
  }
}
