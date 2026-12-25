import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminApiService } from '../../core/api/admin-api.service';
import { Category, Service } from '../../core/models';
import { AdminPager, apiError, csvStamp, downloadCsv, matchesQuery } from './admin-ui';

@Component({
  selector: 'app-admin-services-page',
  imports: [FormsModule],
  templateUrl: './templates/services.html',
})
export class AdminServicesPageComponent implements OnInit {
  items: Service[] = [];
  categories: Category[] = [];
  name = '';
  category_id: number | null = null;
  description = '';
  error = '';
  showForm = false;
  toastVisible = false;
  toastMessage = '';
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  q = '';
  categoryFilter: number | '' = '';
  statusFilter = '';
  sort = 'name-asc';
  pager = new AdminPager();

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.categories().subscribe({ next: (res) => (this.categories = res.categories) });
    this.reload();
  }

  reload(): void {
    this.api.services().subscribe({ next: (res) => (this.items = res.services) });
  }

  onFilterChange(): void {
    this.pager.resetPage();
  }

  resetFilters(): void {
    this.q = '';
    this.categoryFilter = '';
    this.statusFilter = '';
    this.sort = 'name-asc';
    this.pager.resetPage();
  }

  filtered(): Service[] {
    let list = this.items.filter((s) => {
      if (!matchesQuery([s.name, s.slug, s.description, this.categoryName(s.category_id)], this.q)) {
        return false;
      }
      if (this.categoryFilter !== '' && s.category_id !== Number(this.categoryFilter)) {
        return false;
      }
      if (this.statusFilter === 'ACTIF' && !s.is_active) {
        return false;
      }
      if (this.statusFilter === 'INACTIF' && s.is_active) {
        return false;
      }
      return true;
    });
    list = [...list];
    list.sort((a, b) => {
      if (this.sort === 'name-desc') {
        return b.name.localeCompare(a.name, 'fr');
      }
      return a.name.localeCompare(b.name, 'fr');
    });
    return list;
  }

  paged(): Service[] {
    return this.pager.slice(this.filtered());
  }

  activeCount(): number {
    return this.items.filter((s) => s.is_active).length;
  }

  inactiveCount(): number {
    return this.items.filter((s) => !s.is_active).length;
  }

  add(): void {
    if (!this.name.trim() || !this.category_id) {
      this.error = 'Nom et catégorie obligatoires.';
      return;
    }
    this.api
      .createService({
        name: this.name.trim(),
        category_id: this.category_id,
        description: this.description || null,
      })
      .subscribe({
        next: () => {
          this.name = '';
          this.description = '';
          this.showForm = false;
          this.error = '';
          this.reload();
          this.showToast('Service ajouté au catalogue.');
        },
        error: (err) => (this.error = apiError(err)),
      });
  }

  toggle(item: Service): void {
    this.api.updateService(item.id, { is_active: !item.is_active }).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  categoryName(id: number): string {
    return this.categories.find((c) => c.id === id)?.name ?? '';
  }

  clearCache(): void {
    this.resetFilters();
    this.reload();
    this.showToast('Cache vidé. Catalogue rechargé.');
  }

  showInactive(): void {
    this.statusFilter = 'INACTIF';
    this.pager.resetPage();
  }

  showToast(message: string): void {
    this.toastMessage = message;
    this.toastVisible = true;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastTimer = setTimeout(() => {
      this.toastVisible = false;
    }, 4000);
  }

  exportCsv(): void {
    downloadCsv(
      csvStamp('services'),
      ['id', 'nom', 'slug', 'categorie', 'description', 'actif'],
      this.filtered().map((s) => [
        s.id,
        s.name,
        s.slug,
        this.categoryName(s.category_id),
        s.description,
        s.is_active ? 'actif' : 'inactif',
      ]),
    );
  }
}
