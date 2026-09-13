import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { apiError } from './artisan-ui';

@Component({
  selector: 'app-artisan-security-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/security.html',
})
export class ArtisanSecurityPageComponent {
  current_password = '';
  password = '';
  password_confirmation = '';
  error = '';
  saved = '';
  showCurrent = false;
  showNew = false;
  showConfirm = false;

  constructor(readonly auth: AuthService) {}

  strengthLabel(): string {
    const n = this.password.length;
    if (!n) {
      return 'Non renseigné';
    }
    if (n < 8) {
      return 'Trop court';
    }
    if (n < 12) {
      return 'Correct';
    }
    return 'Fort';
  }

  mismatch(): boolean {
    return this.password_confirmation.length > 0 && this.password !== this.password_confirmation;
  }

  save(): void {
    this.auth
      .updatePassword({
        current_password: this.current_password,
        password: this.password,
        password_confirmation: this.password_confirmation,
      })
      .subscribe({
        next: () => {
          this.saved = 'Mot de passe mis à jour.';
          this.error = '';
          this.current_password = '';
          this.password = '';
          this.password_confirmation = '';
        },
        error: (err) => (this.error = apiError(err)),
      });
  }
}
