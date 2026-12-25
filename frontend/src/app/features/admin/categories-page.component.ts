import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminApiService } from '../../core/api/admin-api.service';
import { Category } from '../../core/models';
import { AdminPager, apiError, csvStamp, downloadCsv, matchesQuery } from './admin-ui';

@Component({
  selector: 'app-admin-categories-page',
  imports: [FormsModule],
  templateUrl: './templates/categories.html',
})
export class AdminCategoriesPageComponent implements OnInit {
  items: Category[] = [];
  name = '';
  description = '';
  error = '';
  showForm = false;
  toastVisible = false;
  toastMessage = '';
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  q = '';
  statusFilter = '';
  sort = 'name-asc';
  pager = new AdminPager();

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.categories().subscribe({ next: (res) => (this.items = res.categories) });
  }

  onFilterChange(): void {
    this.pager.resetPage();
  }

  resetFilters(): void {
    this.q = '';
    this.statusFilter = '';
    this.sort = 'name-asc';
    this.pager.resetPage();
  }

  filtered(): Category[] {
    let list = this.items.filter((c) => {
      if (!matchesQuery([c.name, c.slug, c.description], this.q)) {
        return false;
      }
      if (this.statusFilter === 'active' && c.is_active === false) {
        return false;
      }
      if (this.statusFilter === 'inactive' && c.is_active !== false) {
        return false;
      }
      return true;
    });
    list = [...list];
    list.sort((a, b) => {
      if (this.sort === 'name-desc') {
        return b.name.localeCompare(a.name, 'fr');
      }
      if (this.sort === 'recent') {
        return b.id - a.id;
      }
      return a.name.localeCompare(b.name, 'fr');
    });
    return list;
  }

  paged(): Category[] {
    return this.pager.slice(this.filtered());
  }

  activeCount(): number {
    return this.items.filter((c) => c.is_active !== false).length;
  }

  inactiveCount(): number {
    return this.items.filter((c) => c.is_active === false).length;
  }

  add(): void {
    if (!this.name.trim()) {
      return;
    }
    this.api.createCategory({ name: this.name.trim(), description: this.description || null }).subscribe({
      next: () => {
        this.name = '';
        this.description = '';
        this.showForm = false;
        this.error = '';
        this.reload();
        this.showToast('Catégorie créée avec succès');
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  closeForm(): void {
    this.showForm = false;
    this.error = '';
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

  toggle(item: Category): void {
    this.api.updateCategory(item.id, { is_active: !item.is_active }).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  exportCsv(): void {
    downloadCsv(
      csvStamp('categories'),
      ['id', 'nom', 'slug', 'description', 'actif'],
      this.filtered().map((c) => [c.id, c.name, c.slug, c.description, c.is_active !== false ? 'actif' : 'inactif']),
    );
  }
}
