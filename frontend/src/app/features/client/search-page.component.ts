import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Category, PublicArtisan } from '../../core/models';
import { PublicApiService } from '../../core/api/public-api.service';

const PREFS_KEY = 'pa_client_prefs';

@Component({
  selector: 'app-client-search-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/results.html',
})
export class ClientSearchPageComponent implements OnInit {
  q = '';
  city = '';
  categoryId = '';
  minRating = '';
  zoneKey = '';
  sort = 'featured';
  onlineOnly = false;
  customCity = false;
  page = 1;
  lastPage = 1;
  artisans: PublicArtisan[] = [];
  categories: Category[] = [];
  total = 0;
  loaded = false;
  error = '';

  constructor(
    private readonly api: PublicApiService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.api.categories().subscribe({
      next: (cats) => (this.categories = cats.filter((c) => c.is_active !== false)),
    });
    this.route.queryParamMap.subscribe((params) => {
      this.q = params.get('q') ?? '';
      this.city = params.get('city') ?? this.defaultCity();
      this.categoryId = params.get('category_id') ?? '';
      this.minRating = params.get('min_rating') ?? '';
      this.sort = params.get('sort') || 'featured';
      this.onlineOnly = params.get('online') === '1';
      this.page = Math.max(1, Number(params.get('page') || 1));
      this.zoneKey = this.knownZone(this.city);
      this.customCity = this.zoneKey === 'autre';
      this.fetch();
    });
  }

  private defaultCity(): string {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) {
        return '';
      }
      const prefs = JSON.parse(raw) as { location_enabled?: boolean; preferred_city?: string };
      return prefs.location_enabled ? prefs.preferred_city || '' : '';
    } catch {
      return '';
    }
  }

  private knownZone(city: string): string {
    const known = ['Cotonou', 'Abomey-Calavi', 'Porto-Novo', 'Ouidah', 'Sèmè-Podji'];
    if (!city) {
      return '';
    }
    return known.includes(city) ? city : 'autre';
  }

  onZoneChange(): void {
    if (this.zoneKey === 'autre') {
      this.customCity = true;
      if (this.knownZone(this.city) !== 'autre') {
        this.city = '';
      }
      return;
    }
    this.customCity = false;
    this.city = this.zoneKey;
    this.apply();
  }

  suggest(value: string): void {
    this.q = value;
    this.apply();
  }

  apply(): void {
    this.page = 1;
    void this.router
      .navigate([], {
        relativeTo: this.route,
        queryParams: {
          q: this.q || null,
          city: this.city || null,
          category_id: this.categoryId || null,
          min_rating: this.minRating || null,
          sort: this.sort !== 'featured' ? this.sort : null,
          online: this.onlineOnly ? '1' : null,
          page: null,
        },
        queryParamsHandling: 'merge',
      })
      .then((navigated) => {
        if (!navigated) {
          this.fetch();
        }
      });
  }

  goPage(page: number): void {
    const next = Math.min(this.lastPage, Math.max(1, page));
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: next > 1 ? next : null },
      queryParamsHandling: 'merge',
    });
  }

  reset(): void {
    this.q = '';
    this.city = '';
    this.categoryId = '';
    this.minRating = '';
    this.zoneKey = '';
    this.sort = 'featured';
    this.onlineOnly = false;
    this.customCity = false;
    this.page = 1;
    void this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }

  searchCotonou(): void {
    this.q = '';
    this.city = 'Cotonou';
    this.zoneKey = 'Cotonou';
    this.apply();
  }

  private fetch(): void {
    this.error = '';
    this.loaded = false;
    this.api
      .searchArtisans({
        q: this.q,
        city: this.city,
        category_id: this.categoryId || undefined,
        min_rating: this.minRating || undefined,
        sort: this.sort,
        online: this.onlineOnly ? 1 : undefined,
        per_page: 12,
        page: this.page,
      })
      .subscribe({
        next: (res) => {
          this.artisans = res.artisans ?? [];
          this.total = res.meta?.total ?? this.artisans.length;
          this.lastPage = res.meta?.last_page ?? 1;
          this.page = res.meta?.current_page ?? this.page;
          this.loaded = true;
        },
        error: (err) => {
          this.error = err.error?.message ?? 'Recherche impossible.';
          this.loaded = true;
        },
      });
  }

  activeFilters(): number {
    return [this.q, this.city, this.categoryId, this.minRating, this.onlineOnly ? '1' : ''].filter(Boolean).length;
  }

  pages(): number[] {
    const max = this.lastPage;
    const current = this.page;
    const window = 5;
    const start = Math.max(1, current - 2);
    const end = Math.min(max, start + window - 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }
}
