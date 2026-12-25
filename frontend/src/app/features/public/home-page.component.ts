import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Params, Router, RouterLink } from '@angular/router';
import { PublicApiService } from '../../core/api/public-api.service';
import { AuthService } from '../../core/auth/auth.service';
import { Category, PublicArtisan, PublicServiceRequest } from '../../core/models';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, FormsModule, RevealDirective, DatePipe],
  templateUrl: './templates/home.html',
})
export class HomePageComponent implements OnInit {
  q = '';
  city = '';
  categories: Category[] = [];
  artisans: PublicArtisan[] = [];
  recentRequests: PublicServiceRequest[] = [];
  totalArtisans = 0;
  artisansLoaded = false;
  artisansError = '';
  requestsLoaded = false;
  requestsError = '';
  readonly cities = ['Cotonou', 'Abomey-Calavi', 'Porto-Novo'];
  readonly heroImage = '/assets/hero-menuisier.jpg';

  private readonly preferredCategorySlugs = [
    'electricite',
    'plomberie',
    'climatisation',
    'menuiserie',
    'maconnerie',
    'peinture',
    'serrurerie',
    'toiture',
  ];

  private readonly categoryIcons: Record<string, string> = {
    electricite: 'electric_bolt',
    plomberie: 'plumbing',
    climatisation: 'ac_unit',
    menuiserie: 'carpenter',
    maconnerie: 'foundation',
    peinture: 'format_paint',
    carrelage: 'grid_view',
    soudure: 'hardware',
    serrurerie: 'key',
    toiture: 'roofing',
    jardinage: 'yard',
    nettoyage: 'cleaning_services',
    'mecanique-auto': 'car_repair',
    coiffure: 'content_cut',
    couture: 'checkroom',
    tapisserie: 'chair',
  };

  constructor(
    private readonly router: Router,
    private readonly api: PublicApiService,
    readonly auth: AuthService,
  ) {}

  ngOnInit(): void {
    this.api.categories().subscribe({
      next: (categories) => {
        this.categories = this.pickCategories(categories);
      },
    });
    this.api.searchArtisans({ per_page: 8, sort: 'featured' }).subscribe({
      next: (res) => {
        this.artisans = this.orderFeatured(res.artisans);
        this.totalArtisans = res.meta?.total ?? res.artisans.length;
        this.artisansLoaded = true;
      },
      error: () => {
        this.artisansError = 'Impossible de charger les artisans pour le moment.';
        this.artisansLoaded = true;
      },
    });
    this.api.recentRequests().subscribe({
      next: (res) => {
        this.recentRequests = Array.isArray(res.requests) ? res.requests.slice(0, 3) : [];
        this.requestsLoaded = true;
      },
      error: () => {
        this.requestsError = 'Impossible de charger les demandes pour le moment.';
        this.requestsLoaded = true;
      },
    });
  }

  goSearch(): void {
    void this.router.navigate(['/search'], {
      queryParams: {
        q: this.q || null,
        city: this.city || null,
      },
    });
  }

  searchCity(city: string): void {
    this.city = city;
    this.goSearch();
  }

  searchCategory(category: Category): void {
    void this.router.navigate(['/search'], {
      queryParams: { category_id: category.id },
    });
  }

  categoryIcon(slug: string): string {
    return this.categoryIcons[slug] || 'handyman';
  }

  requestLocation(request: PublicServiceRequest): string {
    return [request.city, request.district].filter(Boolean).join(', ') || 'Zone à confirmer';
  }

  requestExcerpt(request: PublicServiceRequest): string {
    const text = (request.description || '').replace(/\s+/g, ' ').trim();
    if (text.length <= 140) {
      return text || 'Le client a publié un besoin ouvert aux artisans concernés.';
    }
    return `${text.slice(0, 137).trimEnd()}…`;
  }

  requestPhoto(request: PublicServiceRequest): string | null {
    return request.photo_urls?.[0] || null;
  }

  requestLink(request: PublicServiceRequest): (string | number)[] {
    const role = this.auth.role();
    if (role === 'artisan') {
      return ['/artisan/requests', request.id];
    }
    if (role === 'admin') {
      return ['/admin/requests', request.id];
    }
    return ['/login'];
  }

  requestQuery(request: PublicServiceRequest): Params | null {
    if (this.auth.role() === 'artisan' || this.auth.role() === 'admin') {
      return null;
    }
    return { tab: 'artisan', redirect: `/artisan/requests/${request.id}` };
  }

  allRequestsLink(): string[] {
    return this.auth.role() === 'artisan' ? ['/artisan/requests/available'] : ['/login'];
  }

  allRequestsQuery(): Params | null {
    return this.auth.role() === 'artisan'
      ? null
      : { tab: 'artisan', redirect: '/artisan/requests/available' };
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

  ratingSummary(): string {
    const average = this.averageRating();
    return average === null ? '—' : average.toFixed(1);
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

  onlineCount(): number {
    return this.artisans.filter((artisan) => artisan.is_online).length;
  }

  averageRating(): number | null {
    const rated = this.artisans.filter((artisan) => Number(artisan.reviews_count) > 0);
    if (!rated.length) {
      return null;
    }
    const sum = rated.reduce((total, artisan) => total + Number(artisan.rating_average || 0), 0);
    return sum / rated.length;
  }

  featuredArtisan(): PublicArtisan | null {
    return this.artisans[0] ?? null;
  }

  heroAvatars(): PublicArtisan[] {
    return this.artisans.slice(0, 4);
  }

  photoSrc(artisan: PublicArtisan | null | undefined): string {
    if (!artisan) {
      return this.initialsPhoto('Proche Artisan');
    }
    return artisan.photo_url || this.initialsPhoto(artisan.display_name);
  }

  onPhotoLoad(event: Event, artisan?: PublicArtisan): void {
    const image = event.target as HTMLImageElement;
    if (image.naturalWidth < 8 || image.naturalHeight < 8) {
      this.onPhotoError(event, artisan);
    }
  }

  onPhotoError(event: Event, artisan?: PublicArtisan): void {
    const image = event.target as HTMLImageElement;
    if (image.getAttribute('data-fallback') === '1') {
      return;
    }
    image.setAttribute('data-fallback', '1');
    image.src = this.initialsPhoto(artisan?.display_name || 'Proche Artisan');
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

  private pickCategories(categories: Category[]): Category[] {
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
      if (picked.length >= 8) {
        break;
      }
      if (this.categoryIcons[category.slug]) {
        picked.push(category);
      }
    }

    return picked.slice(0, 8);
  }

  private orderFeatured(artisans: PublicArtisan[]): PublicArtisan[] {
    return [...artisans].sort((a, b) => {
      if (!!a.is_premium !== !!b.is_premium) {
        return a.is_premium ? -1 : 1;
      }
      if (!!a.is_online !== !!b.is_online) {
        return a.is_online ? -1 : 1;
      }
      return Number(b.rating_average || 0) - Number(a.rating_average || 0);
    });
  }
}
