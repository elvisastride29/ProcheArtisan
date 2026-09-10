import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ArtisanLocation } from '../../core/models';
import { apiError } from './artisan-ui';

@Component({
  selector: 'app-artisan-locations-page',
  imports: [FormsModule],
  templateUrl: './templates/locations-live.html',
})
export class ArtisanLocationsPageComponent implements OnInit {
  items: ArtisanLocation[] = [];
  city = '';
  district = '';
  is_primary = false;
  error = '';

  constructor(private readonly api: ArtisanApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.locations().subscribe({
      next: (res) => (this.items = res.locations),
      error: (err) => (this.error = apiError(err)),
    });
  }

  add(): void {
    if (!this.city.trim()) {
      this.error = 'La ville est obligatoire.';
      return;
    }
    this.api
      .addLocation({
        city: this.city.trim(),
        district: this.district.trim() || null,
        is_primary: this.is_primary || this.items.length === 0,
      })
      .subscribe({
        next: () => {
          this.city = '';
          this.district = '';
          this.is_primary = false;
          this.reload();
        },
        error: (err) => (this.error = apiError(err)),
      });
  }

  makePrimary(item: ArtisanLocation): void {
    this.api.updateLocation(item.id, { is_primary: true }).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  remove(item: ArtisanLocation): void {
    this.api.deleteLocation(item.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }
}
