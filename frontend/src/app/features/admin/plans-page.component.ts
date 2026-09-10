import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminApiService } from '../../core/api/admin-api.service';
import { SubscriptionPlan } from '../../core/models';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-plans-page',
  imports: [FormsModule],
  templateUrl: './templates/plans-live.html',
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

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.plans().subscribe({ next: (res) => (this.items = res.plans) });
  }

  add(): void {
    if (!this.name.trim() || !this.slug.trim()) {
      this.error = 'Nom et slug obligatoires.';
      return;
    }
    this.api
      .createPlan({
        name: this.name.trim(),
        slug: this.slug.trim(),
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
}
