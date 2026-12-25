import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

const PREFS_KEY = 'pa_artisan_prefs';

interface ArtisanPrefs {
  notify_demandes: boolean;
  notify_status: boolean;
  notify_reviews: boolean;
  notify_subscription: boolean;
  notify_security: boolean;
  email_weekly_summary: boolean;
  theme: 'system' | 'light' | 'dark';
  language: string;
  prioritize_main_zone: boolean;
}

@Component({
  selector: 'app-artisan-settings-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/settings.html',
})
export class ArtisanSettingsPageComponent implements OnInit {
  saved = false;
  prefs: ArtisanPrefs = {
    notify_demandes: true,
    notify_status: true,
    notify_reviews: true,
    notify_subscription: true,
    notify_security: true,
    email_weekly_summary: true,
    theme: 'system',
    language: 'fr',
    prioritize_main_zone: true,
  };

  ngOnInit(): void {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        this.prefs = { ...this.prefs, ...JSON.parse(raw) };
      }
    } catch {
      /* ignore */
    }
  }

  save(): void {
    localStorage.setItem(PREFS_KEY, JSON.stringify(this.prefs));
    this.saved = true;
  }

  reset(): void {
    this.ngOnInit();
    this.saved = false;
  }

  resetDefaults(): void {
    this.prefs = {
      notify_demandes: true,
      notify_status: true,
      notify_reviews: true,
      notify_subscription: true,
      notify_security: true,
      email_weekly_summary: true,
      theme: 'system',
      language: 'fr',
      prioritize_main_zone: true,
    };
    localStorage.setItem(PREFS_KEY, JSON.stringify(this.prefs));
    this.saved = true;
  }
}
