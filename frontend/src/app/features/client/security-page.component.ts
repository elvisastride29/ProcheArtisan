import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { apiError } from './client-ui';

@Component({
  selector: 'app-client-security-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/security.html',
})
export class ClientSecurityPageComponent {
  current_password = '';
  password = '';
  password_confirmation = '';
  error = '';
  saved = '';
  busy = false;
  showCurrent = false;
  showNew = false;
  showConfirm = false;

  constructor(readonly auth: AuthService) {}

  isGoogle(): boolean {
    return (this.auth.user()?.auth_provider || '').toLowerCase() === 'google';
  }

  email(): string {
    return this.auth.user()?.email ?? '';
  }

  strength(): number {
    const value = this.password;
    if (!value) {
      return 0;
    }
    let score = 0;
    if (value.length >= 8) {
      score += 1;
    }
    if (value.length >= 12) {
      score += 1;
    }
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) {
      score += 1;
    }
    if (/\d/.test(value) || /[^A-Za-z0-9]/.test(value)) {
      score += 1;
    }
    return score;
  }

  strengthLabel(): string {
    switch (this.strength()) {
      case 0:
        return 'Non renseigné';
      case 1:
        return 'Trop court';
      case 2:
        return 'Correct';
      case 3:
        return 'Solide';
      default:
        return 'Fort';
    }
  }

  mismatch(): boolean {
    return this.password_confirmation.length > 0 && this.password !== this.password_confirmation;
  }

  canSubmit(): boolean {
    return (
      !this.busy &&
      this.current_password.length > 0 &&
      this.password.length >= 8 &&
      this.password === this.password_confirmation
    );
  }

  reset(): void {
    this.current_password = '';
    this.password = '';
    this.password_confirmation = '';
    this.error = '';
    this.saved = '';
  }

  save(): void {
    if (this.isGoogle() || !this.canSubmit()) {
      return;
    }
    this.busy = true;
    this.error = '';
    this.saved = '';
    this.auth
      .updatePassword({
        current_password: this.current_password,
        password: this.password,
        password_confirmation: this.password_confirmation,
      })
      .subscribe({
        next: () => {
          this.busy = false;
          this.saved = 'Votre mot de passe a été modifié.';
          this.current_password = '';
          this.password = '';
          this.password_confirmation = '';
        },
        error: (err) => {
          this.busy = false;
          this.error = apiError(err);
        },
      });
  }
}
