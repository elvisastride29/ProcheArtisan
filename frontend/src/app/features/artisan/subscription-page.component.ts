import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { PublicApiService } from '../../core/api/public-api.service';
import { ArtisanSubscription, PlanUsage, SubscriptionPlan } from '../../core/models';
import { apiError, formatFcfa, quotaLabel, quotaPercent } from './artisan-ui';

@Component({
  selector: 'app-artisan-subscription-page',
  imports: [DatePipe, FormsModule],
  templateUrl: './templates/subscription.html',
})
export class ArtisanSubscriptionPageComponent implements OnInit {
  current: ArtisanSubscription | null = null;
  history: ArtisanSubscription[] = [];
  plans: SubscriptionPlan[] = [];
  usage: PlanUsage | null = null;
  error = '';
  modal: '' | 'change' | 'cancel' = '';
  selectedPlanId: number | string | null = null;
  readonly formatFcfa = formatFcfa;
  readonly quotaLabel = quotaLabel;
  readonly quotaPercent = quotaPercent;

  constructor(
    private readonly api: ArtisanApiService,
    private readonly publicApi: PublicApiService,
  ) {}

  ngOnInit(): void {
    this.reload();
    this.publicApi.subscriptionPlans().subscribe({
      next: (plans) => {
        this.plans = plans;
      },
    });
  }

  reload(): void {
    this.api.currentSubscription().subscribe({
      next: (res) => {
        this.current = res.subscription;
        this.usage = res.usage ?? null;
      },
    });
    this.api.subscriptions().subscribe({
      next: (res) => (this.history = res.subscriptions),
    });
  }

  isCurrent(plan: SubscriptionPlan): boolean {
    return this.current?.plan?.id === plan.id && this.current?.status === 'active';
  }

  statusLabel(status?: string | null): string {
    const map: Record<string, string> = {
      active: 'Actif',
      pending: 'En attente',
      cancelled: 'Annulé',
      expired: 'Expiré',
    };
    return map[status ?? ''] ?? (status || 'Aucun');
  }

  subscribe(plan?: SubscriptionPlan): void {
    const id = plan?.id ?? (this.selectedPlanId ? Number(this.selectedPlanId) : null) ?? this.current?.plan?.id ?? null;
    if (!id) {
      this.error = 'Choisissez une formule.';
      return;
    }
    this.api.subscribe(id).subscribe({
      next: () => {
        this.modal = '';
        this.reload();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  isFree(plan?: SubscriptionPlan | null): boolean {
    return !!plan?.is_free || Number(plan?.price_amount ?? 0) <= 0;
  }

  currentFeatures(): string[] {
    return this.current?.plan?.features ?? [];
  }

  planFeatures(plan: SubscriptionPlan): string[] {
    return plan.features ?? [];
  }

  displayCurrency(plan?: SubscriptionPlan | null): string {
    return plan?.display_currency || (plan?.currency === 'XOF' ? 'FCFA' : plan?.currency) || 'FCFA';
  }

  priceLabel(plan?: SubscriptionPlan | null): string {
    return this.formatFcfa(plan?.price_amount, this.displayCurrency(plan));
  }

  remainingLabel(used: number, max: number | null | undefined, unit: string): string {
    if (max == null) {
      return `Volume illimité activé sur votre formule actuelle`;
    }
    const left = Math.max(0, max - used);
    return left > 0
      ? `${left} ${unit} encore disponibles`
      : `Quota atteint — passez en Premium pour continuer`;
  }

  cancel(): void {
    if (!this.current) {
      return;
    }
    this.api.cancelSubscription(this.current.id).subscribe({
      next: () => {
        this.modal = '';
        this.reload();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }
}
