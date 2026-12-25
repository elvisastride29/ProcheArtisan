import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { apiError, initials } from './admin-ui';

@Component({
  selector: 'app-admin-profile-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './templates/profile.html',
})
export class AdminProfilePageComponent {
  first_name = '';
  last_name = '';
  phone = '';
  error = '';
  saved = '';

  constructor(readonly auth: AuthService) {
    const u = auth.user();
    this.first_name = u?.first_name ?? '';
    this.last_name = u?.last_name ?? '';
    this.phone = u?.phone ?? '';
  }

  initialsOf(): string {
    const u = this.auth.user();
    return u ? initials(u.first_name, u.last_name) : 'A';
  }

  save(): void {
    this.auth
      .updateMe({
        first_name: this.first_name,
        last_name: this.last_name,
        phone: this.phone || null,
      })
      .subscribe({
        next: () => {
          this.saved = 'Profil enregistré.';
          this.error = '';
        },
        error: (err) => (this.error = apiError(err)),
      });
  }
}
