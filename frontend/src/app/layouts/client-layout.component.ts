import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth/auth.service';
import { ClientApiService } from '../core/api/client-api.service';

@Component({
  selector: 'app-client-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './client-layout.component.html',
})
export class ClientLayoutComponent implements OnInit {
  unread = 0;
  menuOpen = false;
  readonly logo =
    'https://lh3.googleusercontent.com/aida/AEtjO1X6ser3HsQSZUq2I80XTEPCNoDRVPo9LoBf7a03-SKbGoFvjtukOnj41Pyrfy8TxFBLohJVdnaMNaav5mUXzTIGIUVXu0pvJjD6hXu6uz5fNw4_cmaGkhZoMjyWm7YOW3EmVY5bFLIYNU1l0eQJMj5vENw4iCMyb2dctMiXmXoBXqxg16RDMZRWz9zJURyELJqfaFoaffnce1G7Dik05xjXEGzrDAqgRKxnJF6Sh1yYr_DC2VVeDIL3_Jg';

  constructor(
    readonly auth: AuthService,
    private readonly api: ClientApiService,
  ) {}

  ngOnInit(): void {
    this.api.unreadCount().subscribe({
      next: (res) => (this.unread = res.unread_count),
      error: () => (this.unread = 0),
    });
  }

  asideClass(): string {
    const base =
      'w-64 h-screen flex-col justify-between shrink-0 bg-surface-container-lowest border-r border-outline-variant/30 z-30 shadow-[0_1px_8px_rgba(0,0,0,0.04)]';
    return this.menuOpen
      ? `${base} flex fixed inset-y-0 left-0`
      : `${base} hidden lg:flex`;
  }

  fullName(): string {
    const u = this.auth.user();
    return u ? `${u.first_name} ${u.last_name}` : '';
  }
}
