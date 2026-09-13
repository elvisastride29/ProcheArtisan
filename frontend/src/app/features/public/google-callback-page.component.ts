import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { BrandLogoComponent } from '../../shared/brand-logo.component';

@Component({
  selector: 'app-google-callback-page',
  imports: [RouterLink, BrandLogoComponent],
  template: `
    <main class="min-h-screen flex items-center justify-center bg-surface p-lg">
      <div class="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-sm p-xl text-center space-y-md">
        <app-brand-logo [compact]="true" svgClass="h-12 w-12 rounded-xl mx-auto block" />
        @if (error) {
          <h1 class="font-headline-sm text-on-surface font-bold">Connexion Google interrompue</h1>
          <p class="font-body-sm text-error">{{ error }}</p>
          <a class="inline-flex h-11 px-lg items-center rounded-lg bg-primary text-on-primary font-label-md font-semibold" routerLink="/login">Retour à la connexion</a>
        } @else {
          <h1 class="font-headline-sm text-on-surface font-bold">Connexion en cours…</h1>
          <p class="font-body-sm text-secondary">Nous finalisons votre accès ProcheArtisan.</p>
        }
      </div>
    </main>
  `,
})
export class GoogleCallbackPageComponent implements OnInit {
  error = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly auth: AuthService,
  ) {}

  ngOnInit(): void {
    const query = this.route.snapshot.queryParamMap;
    const error = query.get('error');
    const exchange = query.get('exchange');
    const legacyToken = query.get('token');
    if (error) {
      this.error = error;
      return;
    }
    if (exchange) {
      this.auth.exchangeGoogleCode(exchange).subscribe({
        next: (res) => {
          void this.router.navigateByUrl(this.auth.homeForUser(res.user));
        },
        error: () => {
          this.error = 'Impossible de récupérer votre session. Réessayez.';
        },
      });
      return;
    }
    if (legacyToken) {
      this.auth.acceptToken(legacyToken).subscribe({
        next: (res) => {
          void this.router.navigateByUrl(this.auth.homeForUser(res.user));
        },
        error: () => {
          this.error = 'Impossible de récupérer votre session. Réessayez.';
        },
      });
      return;
    }
    this.error = 'Réponse Google incomplète. Réessayez.';
  }
}
