import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { apiError } from './client-ui';

const PREFS_KEY = 'pa_client_prefs';

export interface ClientPrefs {
  notifications_requests: boolean;
  notifications_reviews: boolean;
  notifications_account: boolean;
  email_communications: boolean;
  location_enabled: boolean;
  preferred_city: string;
  theme: 'system' | 'light';
}

@Component({
  selector: 'app-client-settings-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/settings.html',
})
export class ClientSettingsPageComponent implements OnInit {
  firstName = '';
  lastName = '';
  phone = '';
  saved = '';
  error = '';
  busy = false;
  prefs: ClientPrefs = {
    notifications_requests: true,
    notifications_reviews: true,
    notifications_account: true,
    email_communications: true,
    location_enabled: false,
    preferred_city: '',
    theme: 'system',
  };

  constructor(
    readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  get isProfile(): boolean {
    return this.router.url.includes('/client/profile');
  }

  email(): string {
    return this.auth.user()?.email ?? '';
  }

  ngOnInit(): void {
    const user = this.auth.user();
    this.firstName = user?.first_name ?? '';
    this.lastName = user?.last_name ?? '';
    this.phone = user?.phone ?? '';
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        this.prefs = { ...this.prefs, ...JSON.parse(raw) };
      }
    } catch {
      /* ignore */
    }
  }

  saveIdentity(): void {
    if (!this.firstName.trim() || !this.lastName.trim()) {
      this.error = 'Le prénom et le nom sont obligatoires.';
      this.saved = '';
      return;
    }
    this.busy = true;
    this.error = '';
    this.saved = '';
    this.auth
      .updateMe({
        first_name: this.firstName.trim(),
        last_name: this.lastName.trim(),
        phone: this.phone.trim() || null,
      })
      .subscribe({
        next: () => {
          this.busy = false;
          this.saved = 'Vos informations personnelles ont été enregistrées.';
        },
        error: (err) => {
          this.busy = false;
          this.error = apiError(err);
        },
      });
  }

  savePrefs(): void {
    this.error = '';
    localStorage.setItem(PREFS_KEY, JSON.stringify(this.prefs));
    this.saved = 'Vos préférences ont été enregistrées sur cet appareil.';
  }

  save(): void {
    if (this.isProfile) {
      this.saveIdentity();
      return;
    }
    if (!this.firstName.trim() || !this.lastName.trim()) {
      this.error = 'Le prénom et le nom sont obligatoires.';
      this.saved = '';
      return;
    }
    this.busy = true;
    this.error = '';
    this.saved = '';
    this.auth
      .updateMe({
        first_name: this.firstName.trim(),
        last_name: this.lastName.trim(),
        phone: this.phone.trim() || null,
      })
      .subscribe({
        next: () => {
          localStorage.setItem(PREFS_KEY, JSON.stringify(this.prefs));
          this.busy = false;
          this.saved = 'Vos informations et préférences ont été enregistrées.';
        },
        error: (err) => {
          this.busy = false;
          this.error = apiError(err);
        },
      });
  }
}
