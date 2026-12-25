import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PublicApiService } from '../../core/api/public-api.service';
import { AuthService } from '../../core/auth/auth.service';
import { SubscriptionPlan } from '../../core/models';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-pricing-page',
  imports: [RouterLink, RevealDirective],
  templateUrl: './templates/pricing.html',
})
export class PricingPageComponent implements OnInit {
  plans: SubscriptionPlan[] = [];
  loading = true;
  error = '';
  openFaq = 1;

  constructor(
    private readonly api: PublicApiService,
    readonly auth: AuthService,
  ) {}

  ngOnInit(): void {
    this.api.subscriptionPlans().subscribe({
      next: (plans) => {
        this.plans = [...plans].sort((left, right) => (left.sort_order ?? 0) - (right.sort_order ?? 0));
        this.loading = false;
      },
      error: () => {
        this.error = 'Impossible de charger les formules pour le moment.';
        this.loading = false;
      },
    });
  }

  toggleFaq(index: number): void {
    this.openFaq = this.openFaq === index ? 0 : index;
  }

  isPremium(plan: SubscriptionPlan): boolean {
    return plan.slug === 'premium';
  }

  isFeatured(plan: SubscriptionPlan): boolean {
    if (this.plans.some((item) => item.slug === 'premium')) {
      return plan.slug === 'premium';
    }
    const top = Math.max(0, ...this.plans.map((item) => Number(item.price_amount ?? 0)));
    return top > 0 && Number(plan.price_amount) === top;
  }

  choosePlanLink(plan: SubscriptionPlan): string {
    if (this.auth.role() === 'artisan') {
      return '/artisan/subscription';
    }
    return '/register/artisan';
  }

  choosePlanLabel(plan: SubscriptionPlan): string {
    if (this.auth.role() === 'artisan') {
      return this.isPremium(plan) ? 'Passer en Premium' : 'Gérer mon abonnement';
    }
    return this.isPremium(plan) ? 'Choisir Premium' : 'Commencer gratuitement';
  }

  priceLabel(plan: SubscriptionPlan): string {
    return Math.round(Number(plan.price_amount ?? 0)).toLocaleString('fr-FR');
  }

  compareLabel(plan: SubscriptionPlan): string | null {
    const compare = Number(plan.compare_at_amount ?? 0);
    const price = Number(plan.price_amount ?? 0);
    if (!compare || compare <= price) {
      return null;
    }
    return Math.round(compare).toLocaleString('fr-FR');
  }

  currency(plan: SubscriptionPlan): string {
    return plan.display_currency || (plan.currency === 'XOF' ? 'FCFA' : plan.currency);
  }

  durationLabel(plan: SubscriptionPlan): string {
    if (plan.is_free || Number(plan.price_amount) <= 0) {
      return 'pour toujours';
    }
    if (plan.duration_days === 30) {
      return '/ mois';
    }
    if (plan.duration_days === 365) {
      return '/ an';
    }
    return `/ ${plan.duration_days} jours`;
  }

  features(plan: SubscriptionPlan): string[] {
    return (plan.features ?? []).filter(Boolean);
  }
}
