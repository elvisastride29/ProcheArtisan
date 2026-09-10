import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { PublicApiService } from '../../core/api/public-api.service';
import { ArtisanSubscription, SubscriptionPlan } from '../../core/models';
import { apiError } from './artisan-ui';

@Component({
  selector: 'app-artisan-subscription-page',
  imports: [DatePipe],
  templateUrl: './templates/subscription-live.html',
})
export class ArtisanSubscriptionPageComponent implements OnInit {
  current: ArtisanSubscription | null = null;
  history: ArtisanSubscription[] = [];
  plans: SubscriptionPlan[] = [];
  error = '';

  constructor(
    private readonly api: ArtisanApiService,
    private readonly publicApi: PublicApiService,
  ) {}

  ngOnInit(): void {
    this.reload();
    this.publicApi.subscriptionPlans().subscribe({
      next: (res) => {
        this.plans = Array.isArray(res) ? res : (res.plans ?? []);
      },
    });
  }

  reload(): void {
    this.api.currentSubscription().subscribe({
      next: (res) => (this.current = res.subscription),
    });
    this.api.subscriptions().subscribe({
      next: (res) => (this.history = res.subscriptions),
    });
  }

  subscribe(plan: SubscriptionPlan): void {
    this.api.subscribe(plan.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  cancel(): void {
    if (!this.current) {
      return;
    }
    this.api.cancelSubscription(this.current.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }
}
