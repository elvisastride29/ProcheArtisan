import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { PlatformSetting } from '../../core/models';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-settings-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/settings.html',
})
export class AdminSettingsPageComponent implements OnInit {
  items: PlatformSetting[] = [];
  drafts: Record<string, string | boolean | number> = {};
  error = '';
  saved = '';
  tab: 'general' | 'platform' | 'artisans' | 'demandes' | 'avis' | 'notifications' | 'system' = 'general';

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.settings().subscribe({
      next: (res) => {
        this.items = res.settings;
        this.items.forEach((s) => {
          this.drafts[s.key] = s.value as string | boolean | number;
        });
      },
    });
  }

  bool(key: string): boolean {
    return Boolean(this.drafts[key]);
  }

  setBool(key: string, value: boolean): void {
    this.drafts[key] = value;
  }

  str(key: string): string {
    const value = this.drafts[key];
    return value == null ? '' : String(value);
  }

  num(key: string): number {
    return Number(this.drafts[key] ?? 0);
  }

  setNum(key: string, value: number | string): void {
    this.drafts[key] = Number(value);
  }

  navClass(id: typeof this.tab): string {
    const base =
      'settings-nav-item w-full flex items-center justify-between px-sm py-xs rounded-lg font-label-md text-label-md transition-all text-left';
    return this.tab === id
      ? `${base} bg-primary text-on-primary font-semibold shadow-sm`
      : `${base} text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface`;
  }

  reset(): void {
    this.items.forEach((s) => {
      this.drafts[s.key] = s.value as string | boolean | number;
    });
    this.saved = '';
    this.error = '';
  }

  save(): void {
    this.api.updateSettings(this.drafts).subscribe({
      next: (res) => {
        this.items = res.settings;
        this.saved = 'Paramètres enregistrés.';
        this.error = '';
      },
      error: (err) => (this.error = apiError(err)),
    });
  }
}
