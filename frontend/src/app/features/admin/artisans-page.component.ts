import { Component, Directive, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { AdminArtisan, AdminStats } from '../../core/models';
import {
  AdminPager,
  apiError,
  csvStamp,
  downloadCsv,
  initials,
  matchesQuery,
  uniqueSorted,
  verificationLabel,
} from './admin-ui';

@Directive()
export class ArtisansListBase implements OnInit {
  items: AdminArtisan[] = [];
  stats: AdminStats | null = null;
  status = '';
  q = '';
  statusFilter = '';
  categoryFilter = '';
  cityFilter = '';
  completenessFilter = '';
  ifuFilter = '';
  sort = 'recent';
  error = '';
  pager = new AdminPager();
  selected = new Set<number>();
  previewUrl: string | null = null;
  previewTitle = '';

  constructor(
    protected readonly api: AdminApiService,
    protected readonly route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.api.stats().subscribe({ next: (res) => (this.stats = res.stats) });
    this.route.data.subscribe((data) => {
      this.status = (data['status'] as string) || '';
      this.reload();
    });
    this.route.queryParamMap.subscribe((params) => {
      const q = params.get('q');
      if (q) {
        this.q = q;
      }
    });
  }

  reload(): void {
    const req = this.status === 'pending' ? this.api.pendingArtisans() : this.api.artisans(this.status || undefined);
    req.subscribe({
      next: (res) => {
        this.items = res.artisans;
        this.selected.clear();
      },
    });
  }

  onFilterChange(): void {
    this.pager.resetPage();
  }

  resetFilters(): void {
    this.q = '';
    this.statusFilter = '';
    this.categoryFilter = '';
    this.cityFilter = '';
    this.completenessFilter = '';
    this.ifuFilter = '';
    this.sort = 'recent';
    this.pager.resetPage();
  }

  categoryOptions(): string[] {
    return uniqueSorted(this.items.map((a) => a.category?.name));
  }

  cityOptions(): string[] {
    return uniqueSorted(this.items.flatMap((a) => (a.locations || []).map((l) => l.city)));
  }

  filtered(): AdminArtisan[] {
    let list = this.items.filter((a) => {
      const hay = matchesQuery(
        [
          a.display_name,
          a.user?.email,
          a.user?.phone,
          a.contact_phone,
          a.category?.name,
          a.user?.first_name,
          a.user?.last_name,
          this.city(a),
        ],
        this.q,
      );
      if (!hay) {
        return false;
      }
      if (this.statusFilter && a.verification_status !== this.statusFilter) {
        return false;
      }
      if (this.categoryFilter && a.category?.name !== this.categoryFilter) {
        return false;
      }
      if (this.cityFilter && !this.city(a).toLowerCase().includes(this.cityFilter.toLowerCase())) {
        return false;
      }
      if (this.completenessFilter === 'complet' && !a.completeness?.is_ready_for_validation) {
        return false;
      }
      if (this.completenessFilter === 'incomplet' && a.completeness?.is_ready_for_validation) {
        return false;
      }
      if (this.ifuFilter === 'verified' && a.verification_status !== 'verified') {
        return false;
      }
      if (this.ifuFilter === 'unverified' && a.verification_status === 'verified') {
        return false;
      }
      return true;
    });
    list = [...list];
    list.sort((a, b) => {
      if (this.sort === 'name_asc') {
        return a.display_name.localeCompare(b.display_name, 'fr');
      }
      if (this.sort === 'name_desc') {
        return b.display_name.localeCompare(a.display_name, 'fr');
      }
      if (this.sort === 'rating') {
        return Number(b.rating_average) - Number(a.rating_average);
      }
      if (this.sort === 'oldest') {
        return a.id - b.id;
      }
      return b.id - a.id;
    });
    return list;
  }

  paged(): AdminArtisan[] {
    return this.pager.slice(this.filtered());
  }

  verifiedShare(): string {
    const total = this.stats?.artisans_total || 0;
    const verified = this.stats?.artisans_verified || 0;
    if (!total) {
      return '0';
    }
    return ((verified / total) * 100).toFixed(1);
  }

  filterVerified(): void {
    this.statusFilter = 'verified';
    this.pager.resetPage();
  }

  clearStatus(): void {
    this.statusFilter = '';
    this.pager.resetPage();
  }

  label(status: string): string {
    return verificationLabel(status);
  }

  initialsOf(a: AdminArtisan): string {
    return initials(a.user?.first_name, a.user?.last_name, a.display_name.slice(0, 2).toUpperCase());
  }

  city(a: AdminArtisan): string {
    const loc = a.locations?.find((l) => l.is_primary) ?? a.locations?.[0];
    return loc ? [loc.city, loc.district].filter(Boolean).join(' · ') : '—';
  }

  isSelected(id: number): boolean {
    return this.selected.has(id);
  }

  toggle(id: number, checked: boolean): void {
    if (checked) {
      this.selected.add(id);
    } else {
      this.selected.delete(id);
    }
  }

  toggleAll(checked: boolean): void {
    if (checked) {
      this.paged().forEach((a) => this.selected.add(a.id));
    } else {
      this.paged().forEach((a) => this.selected.delete(a.id));
    }
  }

  allOnPageSelected(): boolean {
    const rows = this.paged();
    return rows.length > 0 && rows.every((a) => this.selected.has(a.id));
  }

  clearSelection(): void {
    this.selected.clear();
  }

  exportCsv(): void {
    const source = this.selected.size ? this.filtered().filter((a) => this.selected.has(a.id)) : this.filtered();
    downloadCsv(
      csvStamp('artisans'),
      ['id', 'nom', 'email', 'telephone', 'categorie', 'ville', 'statut', 'note', 'avis'],
      source.map((a) => [
        a.id,
        a.display_name,
        a.user?.email,
        a.contact_phone || a.user?.phone,
        a.category?.name,
        this.city(a),
        this.label(a.verification_status),
        a.rating_average,
        a.reviews_count,
      ]),
    );
  }

  openPreview(url: string | null | undefined, title: string): void {
    if (!url) {
      return;
    }
    this.previewUrl = url;
    this.previewTitle = title;
  }

  closePreview(): void {
    this.previewUrl = null;
    this.previewTitle = '';
  }

  isOnline(a: AdminArtisan): boolean {
    return Boolean(a.user?.is_online);
  }

  presenceLabel(a: AdminArtisan): string {
    return a.user?.presence_label || 'Hors ligne';
  }

  verify(a: AdminArtisan): void {
    this.api.verifyArtisan(a.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  reject(a: AdminArtisan): void {
    this.api.rejectArtisan(a.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  restore(a: AdminArtisan): void {
    this.api.restoreArtisan(a.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  suspendSelected(): void {
    const ids = [...this.selected];
    ids.forEach((id) => {
      this.api.suspendArtisan(id).subscribe({
        next: () => this.reload(),
        error: (err) => (this.error = apiError(err)),
      });
    });
  }
}

const artisanImports = [RouterLink, FormsModule, DatePipe];

@Component({
  selector: 'app-admin-artisans-page',
  imports: artisanImports,
  templateUrl: './templates/artisans.html',
})
export class AdminArtisansPageComponent extends ArtisansListBase {
  constructor(api: AdminApiService, route: ActivatedRoute) {
    super(api, route);
  }
}
