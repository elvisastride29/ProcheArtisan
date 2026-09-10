import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { PlatformSetting } from '../../core/models';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-settings-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/settings-live.html',
})
export class AdminSettingsPageComponent implements OnInit {
  items: PlatformSetting[] = [];
  drafts: Record<string, string | boolean | number> = {};
  error = '';
  saved = '';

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
