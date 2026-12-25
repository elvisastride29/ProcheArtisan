import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PublicArtisan } from '../../core/models';
import { PublicApiService } from '../../core/api/public-api.service';

@Component({
  selector: 'app-client-artisan-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/artisan.html',
})
export class ClientArtisanPageComponent implements OnInit {
  artisan: PublicArtisan | null = null;
  error = '';
  loaded = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly api: PublicApiService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.artisan(id).subscribe({
      next: (res) => {
        this.artisan = res.artisan;
        this.loaded = true;
      },
      error: (err) => {
        this.error = err.error?.message ?? 'Artisan introuvable.';
        this.loaded = true;
      },
    });
  }

  locationLabel(): string {
    const locations = this.artisan?.locations ?? [];
    if (locations.length) {
      return [...new Set(locations.map((l) => l.city).filter(Boolean))].join(' & ');
    }
    return this.artisan?.primary_location?.city ?? '';
  }

  primaryCity(): string {
    return this.artisan?.primary_location?.city || this.artisan?.locations?.find((l) => l.is_primary)?.city || '';
  }

  phoneHref(): string | null {
    const phone = (this.artisan?.contact_phone || '').replace(/\D/g, '');
    if (!phone || this.artisan?.can_contact === false) {
      return null;
    }
    return `tel:+${phone.startsWith('229') ? phone : '229' + phone}`;
  }

  ask(): void {
    if (!this.artisan) {
      return;
    }
    void this.router.navigate(['/client/requests/new'], { queryParams: { artisan: this.artisan.id } });
  }
}
