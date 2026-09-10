import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminApiService } from '../../core/api/admin-api.service';
import { Category } from '../../core/models';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-categories-page',
  imports: [FormsModule],
  templateUrl: './templates/categories-live.html',
})
export class AdminCategoriesPageComponent implements OnInit {
  items: Category[] = [];
  name = '';
  description = '';
  error = '';

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.categories().subscribe({ next: (res) => (this.items = res.categories) });
  }

  add(): void {
    if (!this.name.trim()) {
      return;
    }
    this.api.createCategory({ name: this.name.trim(), description: this.description || null }).subscribe({
      next: () => {
        this.name = '';
        this.description = '';
        this.reload();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  toggle(item: Category): void {
    this.api.updateCategory(item.id, { is_active: !item.is_active }).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }
}
