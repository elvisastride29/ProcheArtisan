import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ArtisanSubscription } from '../../core/models';
import { AdminPager, apiError, csvStamp, downloadCsv, initials, matchesQuery, subscriptionLabel, uniqueSorted } from './admin-ui';

@Component({
  selector: 'app-admin-subscriptions-page',
  imports: [DatePipe, FormsModule, RouterLink],
  templateUrl: './templates/subscriptions.html',
})
export class AdminSubscriptionsPageComponent implements OnInit {
  items: ArtisanSubscription[] = [];
  error = '';
  q = '';
  filter = '';
  planFilter = '';
  dateFilter = '';
  sort = 'ends';
  pager = new AdminPager();

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.subscriptions().subscribe({ next: (res) => (this.items = res.subscriptions) });
  }

  onFilterChange(): void {
    this.pager.resetPage();
  }

  resetFilters(): void {
    this.q = '';
    this.filter = '';
    this.planFilter = '';
    this.dateFilter = '';
    this.sort = 'ends';
    this.pager.resetPage();
  }

  startedWithinDays(item: ArtisanSubscription, days: number): boolean {
    const start = new Date(item.starts_at).getTime();
    if (Number.isNaN(start)) {
      return false;
    }
    return start >= Date.now() - days * 24 * 60 * 60 * 1000;
  }

  expiresThisMonth(item: ArtisanSubscription): boolean {
    if (!item.ends_at) {
      return false;
    }
    const ends = new Date(item.ends_at);
    const now = new Date();
    return ends.getFullYear() === now.getFullYear() && ends.getMonth() === now.getMonth();
  }

  planOptions(): string[] {
    return uniqueSorted(this.items.map((s) => s.plan?.name));
  }

  get visible(): ArtisanSubscription[] {
    let list = this.items.filter((s) => {
      if (!matchesQuery([this.artisanName(s), s.artisan?.email, s.plan?.name, s.status], this.q)) {
        return false;
      }
      if (this.filter === 'expiring' && !this.isExpiringSoon(s)) {
        return false;
      }
      if (this.filter && this.filter !== 'expiring' && s.status !== this.filter) {
        return false;
      }
      if (this.planFilter && s.plan?.name !== this.planFilter) {
        return false;
      }
      if (this.dateFilter === '7d' && !this.startedWithinDays(s, 7)) {
        return false;
      }
      if (this.dateFilter === '30d' && !this.startedWithinDays(s, 30)) {
        return false;
      }
      if (this.dateFilter === 'soon' && !this.isExpiringSoon(s)) {
        return false;
      }
      if (this.dateFilter === 'month' && !this.expiresThisMonth(s)) {
        return false;
      }
      if (this.dateFilter === 'expired' && s.status !== 'expired') {
        return false;
      }
      return true;
    });
    list = [...list];
    list.sort((a, b) => {
      if (this.sort === 'name') {
        return this.artisanName(a).localeCompare(this.artisanName(b), 'fr');
      }
      if (this.sort === 'recent') {
        return b.starts_at.localeCompare(a.starts_at);
      }
      return (a.ends_at || '').localeCompare(b.ends_at || '');
    });
    return list;
  }

  paged(): ArtisanSubscription[] {
    return this.pager.slice(this.visible);
  }

  count(status: string): number {
    return this.items.filter((s) => s.status === status).length;
  }

  isExpiringSoon(item: ArtisanSubscription): boolean {
    if (item.status !== 'active' || !item.ends_at) {
      return false;
    }
    const ends = new Date(item.ends_at).getTime();
    const now = Date.now();
    return ends >= now && ends <= now + 15 * 24 * 60 * 60 * 1000;
  }

  expiringSoonCount(): number {
    return this.items.filter((s) => this.isExpiringSoon(s)).length;
  }

  revenueTotal(): number {
    return this.items
      .filter((s) => s.status === 'active')
      .reduce((sum, s) => sum + Number(s.plan?.price_amount || 0), 0);
  }

  label(status: string): string {
    return subscriptionLabel(status);
  }

  artisanName(item: ArtisanSubscription): string {
    if (!item.artisan) {
      return 'Artisan';
    }
    return `${item.artisan.first_name} ${item.artisan.last_name}`;
  }

  initialsOf(item: ArtisanSubscription): string {
    return initials(item.artisan?.first_name, item.artisan?.last_name);
  }

  activate(item: ArtisanSubscription): void {
    this.api.activateSubscription(item.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  exportCsv(): void {
    downloadCsv(
      csvStamp('abonnements'),
      ['id', 'artisan', 'email', 'plan', 'statut', 'debut', 'fin'],
      this.visible.map((s) => [
        s.id,
        this.artisanName(s),
        s.artisan?.email,
        s.plan?.name,
        this.label(s.status),
        s.starts_at,
        s.ends_at,
      ]),
    );
  }
}
