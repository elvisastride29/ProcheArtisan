import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Category, PublicArtisan } from '../../core/models';
import { PublicApiService } from '../../core/api/public-api.service';
import { RevealDirective } from '../../shared/reveal.directive';

type SearchSort = 'featured' | 'rating' | 'reviews';

@Component({
  selector: 'app-search-page',
  imports: [FormsModule, RouterLink, RevealDirective],
  templateUrl: './templates/search.html',
})
export class SearchPageComponent implements OnInit {
  q = '';
  city = '';
  categoryId = 0;
  onlineOnly = false;
  minRating = 0;
  sort: SearchSort = 'featured';
  page = 1;
  lastPage = 1;
  artisans: PublicArtisan[] = [];
  categories: Category[] = [];
  total = 0;
  loaded = false;
  loading = false;
  error = '';
  filtersOpen = false;
  readonly cities = [
    'Cotonou',
    'Abomey-Calavi',
    'Porto-Novo',
    'Parakou',
    'Ouidah',
    'Abomey',
    'Bohicon',
  ];
  readonly featuredCategories = () => this.filterCategories().slice(0, 8);

  private requestSeq = 0;

  private readonly preferredCategorySlugs = [
    'electricite',
    'plomberie',
    'climatisation',
    'menuiserie',
    'maconnerie',
    'peinture',
    'serrurerie',
    'toiture',
    'soudure',
    'jardinage',
    'nettoyage',
    'mecanique-auto',
  ];

  constructor(
    private readonly api: PublicApiService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.api.categories().subscribe({
      next: (categories) => {
        this.categories = this.orderCategories(
          categories.filter((category) => category.is_active !== false),
        );
      },
    });
    this.route.queryParamMap.subscribe((params) => {
      this.q = params.get('q') ?? '';
      this.city = this.normalizeCity(params.get('city') ?? '');
      this.categoryId = Number(params.get('category_id') ?? 0) || 0;
      this.onlineOnly = params.get('online') === '1';
      this.minRating = Number(params.get('min_rating') ?? 0) || 0;
      const sort = params.get('sort');
      this.sort = sort === 'rating' || sort === 'reviews' || sort === 'featured' ? sort : 'featured';
      this.page = Number(params.get('page') ?? 1) || 1;
      this.fetch();
    });
  }

  selectedCategory(): Category | undefined {
    return this.categories.find((category) => category.id === this.categoryId);
  }

  activeFilters(): { key: string; label: string }[] {
    const chips: { key: string; label: string }[] = [];
    if (this.q) {
      chips.push({ key: 'q', label: this.q });
    }
    const category = this.selectedCategory();
    if (category) {
      chips.push({ key: 'category', label: category.name });
    }
    if (this.city) {
      chips.push({ key: 'city', label: this.city });
    }
    if (this.onlineOnly) {
      chips.push({ key: 'online', label: 'En ligne' });
    }
    if (this.minRating > 0) {
      chips.push({ key: 'rating', label: `${this.minRating.toFixed(1)}★ et plus` });
    }
    return chips;
  }

  applySearch(): void {
    this.city = this.normalizeCity(this.city);
    this.page = 1;
    this.syncUrl();
  }

  applyCategory(id: number): void {
    this.categoryId = id;
    this.page = 1;
    this.syncUrl();
  }

  applyCity(city: string): void {
    this.city = this.normalizeCity(city);
    this.page = 1;
    this.syncUrl();
  }

  applyOnline(online: boolean): void {
    this.onlineOnly = online;
    this.page = 1;
    this.syncUrl();
  }

  applyMinRating(value: number): void {
    this.minRating = value;
    this.page = 1;
    this.syncUrl();
  }

  applySort(): void {
    this.page = 1;
    this.syncUrl();
  }

  applyQuickCategory(category: Category): void {
    this.q = '';
    this.applyCategory(this.categoryId === category.id ? 0 : category.id);
  }

  clearChip(key: string): void {
    if (key === 'q') {
      this.q = '';
    }
    if (key === 'category') {
      this.categoryId = 0;
    }
    if (key === 'city') {
      this.city = '';
    }
    if (key === 'online') {
      this.onlineOnly = false;
    }
    if (key === 'rating') {
      this.minRating = 0;
    }
    this.page = 1;
    this.syncUrl();
  }

  reset(): void {
    this.q = '';
    this.city = '';
    this.categoryId = 0;
    this.onlineOnly = false;
    this.minRating = 0;
    this.sort = 'featured';
    this.page = 1;
    this.filtersOpen = false;
    this.syncUrl();
  }

  goPage(page: number): void {
    if (page < 1 || page > this.lastPage || page === this.page) {
      return;
    }
    this.page = page;
    this.syncUrl();
  }

  locationLabel(artisan: PublicArtisan): string {
    const city = artisan.primary_location?.city;
    const district = artisan.primary_location?.district;
    if (city && district) {
      return `${city}, ${district}`;
    }
    return city || 'Zone à confirmer';
  }

  ratingLabel(value: string | number | null | undefined): string {
    const rating = Number(value ?? 0);
    return Number.isFinite(rating) ? rating.toFixed(1) : '0.0';
  }

  specialties(artisan: PublicArtisan): string[] {
    const fromProfile = (artisan.specialties ?? []).filter(Boolean);
    if (fromProfile.length) {
      return fromProfile.slice(0, 3);
    }
    return (artisan.services ?? [])
      .map((offer) => offer.service?.name)
      .filter((name): name is string => !!name)
      .slice(0, 3);
  }

  photoSrc(artisan: PublicArtisan): string {
    return artisan.photo_url || this.initialsPhoto(artisan.display_name);
  }

  onPhotoLoad(event: Event, artisan: PublicArtisan): void {
    const image = event.target as HTMLImageElement;
    if (image.naturalWidth < 8 || image.naturalHeight < 8) {
      this.onPhotoError(event, artisan);
    }
  }

  onPhotoError(event: Event, artisan: PublicArtisan): void {
    const image = event.target as HTMLImageElement;
    if (image.getAttribute('data-fallback') === '1') {
      return;
    }
    image.setAttribute('data-fallback', '1');
    image.src = this.initialsPhoto(artisan.display_name);
  }

  resultsLabel(): string {
    if (this.city) {
      return `à ${this.city}`;
    }
    return 'sur tout le Bénin';
  }

  private orderCategories(categories: Category[]): Category[] {
    const remaining = new Map(categories.map((category) => [category.slug, category]));
    const picked: Category[] = [];

    for (const slug of this.preferredCategorySlugs) {
      const match = remaining.get(slug);
      if (match) {
        picked.push(match);
        remaining.delete(slug);
      }
    }

    for (const category of remaining.values()) {
      picked.push(category);
    }

    return picked;
  }

  private syncUrl(): void {
    this.filtersOpen = false;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: this.q || null,
        city: this.city || null,
        category_id: this.categoryId || null,
        online: this.onlineOnly ? 1 : null,
        min_rating: this.minRating || null,
        sort: this.sort !== 'featured' ? this.sort : null,
        page: this.page > 1 ? this.page : null,
      },
    });
  }

  filterCategories(): Category[] {
    return this.categories.filter(
      (category) => this.preferredCategorySlugs.includes(category.slug) || category.id === this.categoryId,
    );
  }

  private normalizeCity(city: string): string {
    const trimmed = city.trim();
    if (!trimmed) {
      return '';
    }
    const known = this.cities.find((place) => place.toLowerCase() === trimmed.toLowerCase());
    return known ?? trimmed;
  }

  private fetch(): void {
    const seq = ++this.requestSeq;
    this.loading = true;
    this.error = '';
    this.api
      .searchArtisans({
        q: this.q,
        city: this.city,
        category_id: this.categoryId || undefined,
        online: this.onlineOnly ? 1 : undefined,
        min_rating: this.minRating || undefined,
        sort: this.sort,
        per_page: 12,
        page: this.page,
      })
      .subscribe({
        next: (res) => {
          if (seq !== this.requestSeq) {
            return;
          }
          this.artisans = res.artisans;
          this.total = res.meta?.total ?? res.artisans.length;
          this.page = res.meta?.current_page ?? this.page;
          this.lastPage = res.meta?.last_page ?? 1;
          this.loading = false;
          this.loaded = true;
        },
        error: (err) => {
          if (seq !== this.requestSeq) {
            return;
          }
          this.error = err.error?.message ?? 'Recherche impossible.';
          this.artisans = [];
          this.total = 0;
          this.loading = false;
          this.loaded = true;
        },
      });
  }

  private initialsPhoto(name: string): string {
    const initials =
      name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('') || 'PA';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
      <rect width="160" height="160" fill="#006a42"/>
      <text x="80" y="94" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="52" font-weight="700">${this.escapeXml(initials)}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  private escapeXml(value: string): string {
    return value.replace(/[<>&'"]/g, (character) => {
      switch (character) {
        case '<':
          return '&lt;';
        case '>':
          return '&gt;';
        case '&':
          return '&amp;';
        case "'":
          return '&apos;';
        case '"':
          return '&quot;';
        default:
          return character;
      }
    });
  }
}
