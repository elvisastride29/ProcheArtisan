import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminApiService } from '../../core/api/admin-api.service';
import { Category, Service } from '../../core/models';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-services-page',
  imports: [FormsModule],
  templateUrl: './templates/services-live.html',
})
export class AdminServicesPageComponent implements OnInit {
  items: Service[] = [];
  categories: Category[] = [];
  name = '';
  category_id: number | null = null;
  description = '';
  error = '';

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.categories().subscribe({ next: (res) => (this.categories = res.categories) });
    this.reload();
  }

  reload(): void {
    this.api.services().subscribe({ next: (res) => (this.items = res.services) });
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
          this.reload();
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
}
