import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { SubscriptionPlan } from '../../core/models';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-plans-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/plans.html',
})
export class AdminPlansPageComponent implements OnInit {
  items: SubscriptionPlan[] = [];
  name = '';
  slug = '';
  price_amount = 0;
  currency = 'XOF';
  duration_days = 30;
  description = '';
  error = '';
  showForm = false;

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  activeCount(): number {
    return this.items.filter((item) => item.is_active).length;
  }

  inactiveCount(): number {
    return this.items.filter((item) => !item.is_active).length;
  }

  lowestPriceLabel(): string {
    const active = this.items.filter((item) => item.is_active);
    if (!active.length) {
      return '—';
    }
    const lowest = active.reduce((min, item) => (item.price_amount < min.price_amount ? item : min));
    return this.formatPrice(lowest);
  }

  formatPrice(item: SubscriptionPlan): string {
    return `${Number(item.price_amount).toLocaleString('fr-FR')} ${item.currency}`;
  }

  durationLabel(days: number): string {
    if (days === 30) {
      return '30 jours';
    }
    if (days === 90) {
      return '3 mois';
    }
    if (days === 365) {
      return '1 an';
    }
    return `${days} jours`;
  }

  onNameChange(value: string): void {
    this.name = value;
    this.slug = this.slugFromName(value);
  }

  reload(): void {
    this.api.plans().subscribe({ next: (res) => (this.items = res.plans) });
  }

  add(): void {
    const name = this.name.trim();
    const slug = this.slug.trim() || this.slugFromName(name);
    if (!name || !slug) {
      this.error = 'Le nom du plan est obligatoire.';
      return;
    }
    this.error = '';
    this.api
      .createPlan({
        name,
        slug,
        price_amount: this.price_amount,
        currency: this.currency,
        duration_days: this.duration_days,
        description: this.description || null,
      })
      .subscribe({
        next: () => {
          this.name = '';
          this.slug = '';
          this.description = '';
          this.price_amount = 0;
          this.duration_days = 30;
          this.showForm = false;
          this.reload();
        },
        error: (err) => (this.error = apiError(err)),
      });
  }

  deactivate(item: SubscriptionPlan): void {
    this.api.deactivatePlan(item.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  private slugFromName(value: string): string {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}
