import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-security-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './templates/security.html',
})
export class AdminSecurityPageComponent {
  current_password = '';
  password = '';
  password_confirmation = '';
  error = '';
  saved = '';
  showCurrent = false;
  showNew = false;
  showConfirm = false;

  constructor(readonly auth: AuthService) {}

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
