import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { PublicApiService } from '../../core/api/public-api.service';
import { ArtisanProfile, ArtisanServiceOffer, Service } from '../../core/models';
import { apiError } from './artisan-ui';

@Component({
  selector: 'app-artisan-services-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/services-live.html',
})
export class ArtisanServicesPageComponent implements OnInit {
  profile: ArtisanProfile | null = null;
  offers: ArtisanServiceOffer[] = [];
  catalog: Service[] = [];
  selected = 0;
  error = '';

  constructor(
    private readonly api: ArtisanApiService,
    private readonly publicApi: PublicApiService,
  ) {}

  ngOnInit(): void {
    this.api.profile().subscribe({
      next: (res) => {
        this.profile = res.profile;
        if (res.profile?.category?.id) {
          this.publicApi.services(res.profile.category.id).subscribe({
            next: (list) => (this.catalog = list),
          });
        }
      },
    });
    this.reload();
  }

  reload(): void {
    this.api.services().subscribe({
      next: (res) => (this.offers = res.services),
      error: (err) => (this.error = apiError(err)),
    });
  }

  available(): Service[] {
    const taken = new Set(this.offers.map((o) => o.service.id));
    return this.catalog.filter((s) => !taken.has(s.id));
  }

  add(): void {
    if (!this.selected) {
      return;
    }
    this.api.addService(this.selected).subscribe({
      next: () => {
        this.selected = 0;
        this.reload();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  toggle(offer: ArtisanServiceOffer): void {
    this.api.setServiceActive(offer.id, !offer.is_active).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }
}
