import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { PublicApiService } from '../../core/api/public-api.service';
import { ArtisanProfile, ArtisanServiceOffer, PlanUsageBucket, Service } from '../../core/models';
import { apiError, quotaReached } from './artisan-ui';

@Component({
  selector: 'app-artisan-services-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/services.html',
})
export class ArtisanServicesPageComponent implements OnInit {
  profile: ArtisanProfile | null = null;
  offers: ArtisanServiceOffer[] = [];
  catalog: Service[] = [];
  selected = 0;
  q = '';
  status: '' | 'active' | 'inactive' = '';
  showAdd = false;
  error = '';
  quota: PlanUsageBucket | null = null;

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
    this.api.currentSubscription().subscribe({
      next: (res) => (this.quota = res.usage?.services ?? null),
    });
  }

  atLimit(): boolean {
    return quotaReached(this.offers.length, this.quota?.max);
  }

  quotaHint(): string {
    if (!this.quota || this.quota.max == null) {
      return '';
    }
    return `${this.offers.length} / ${this.quota.max} services sur la formule Gratuite`;
  }

  openAdd(): void {
    if (this.atLimit()) {
      this.error = 'Quota de services atteint. Passez en Premium pour en ajouter d’autres.';
      return;
    }
    this.showAdd = true;
  }

  reload(): void {
    this.api.services().subscribe({
      next: (res) => (this.offers = res.services),
      error: (err) => (this.error = apiError(err)),
    });
    this.api.currentSubscription().subscribe({
      next: (res) => (this.quota = res.usage?.services ?? null),
    });
  }

  available(): Service[] {
    const taken = new Set(this.offers.map((o) => o.service.id));
    return this.catalog.filter((s) => !taken.has(s.id));
  }

  filtered(): ArtisanServiceOffer[] {
    const needle = this.q.trim().toLowerCase();
    return this.offers.filter((o) => {
      if (this.status === 'active' && !o.is_active) {
        return false;
      }
      if (this.status === 'inactive' && o.is_active) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return [o.service.name, o.service.description, o.service.slug]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }

  activeCount(): number {
    return this.offers.filter((o) => o.is_active).length;
  }

  inactiveCount(): number {
    return this.offers.filter((o) => !o.is_active).length;
  }

  add(): void {
    if (!this.selected) {
      return;
    }
    this.api.addService(this.selected).subscribe({
      next: () => {
        this.selected = 0;
        this.showAdd = false;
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
