import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminApiService } from '../../core/api/admin-api.service';
import { AdminStats, AppNotification } from '../../core/models';
import { AdminPager, matchesQuery, uniqueSorted } from './admin-ui';

@Component({
  selector: 'app-admin-notifications-page',
  imports: [DatePipe, FormsModule],
  templateUrl: './templates/notifications.html',
})
export class AdminNotificationsPageComponent implements OnInit {
  items: AppNotification[] = [];
  stats: AdminStats | null = null;
  q = '';
  readFilter: '' | 'unread' | 'read' = '';
  typeFilter = '';
  periodFilter = '';
  topicFilter: '' | 'verified' | 'reviews' | 'subscriptions' | 'system' = '';
  pager = new AdminPager();

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.stats().subscribe({ next: (res) => (this.stats = res.stats) });
    this.reload();
  }

  reload(): void {
    this.api.notifications().subscribe({ next: (res) => (this.items = res.notifications) });
    this.api.stats().subscribe({ next: (res) => (this.stats = res.stats) });
  }

  onFilterChange(): void {
    this.pager.resetPage();
  }

  resetFilters(): void {
    this.q = '';
    this.readFilter = '';
    this.typeFilter = '';
    this.periodFilter = '';
    this.topicFilter = '';
    this.pager.resetPage();
  }

  setTopic(topic: typeof this.topicFilter): void {
    this.topicFilter = this.topicFilter === topic ? '' : topic;
    this.onFilterChange();
  }

  typeOptions(): string[] {
    return uniqueSorted(this.items.map((n) => n.type));
  }

  get visible(): AppNotification[] {
    return this.items.filter((n) => {
      if (!matchesQuery([n.title, n.body, n.type], this.q)) {
        return false;
      }
      if (this.readFilter === 'unread' && n.read_at) {
        return false;
      }
      if (this.readFilter === 'read' && !n.read_at) {
        return false;
      }
      if (this.typeFilter && !n.type.toLowerCase().includes(this.typeFilter.toLowerCase())) {
        return false;
      }
      if (this.topicFilter && !this.matchesTopic(n, this.topicFilter)) {
        return false;
      }
      if (this.periodFilter && !this.inPeriod(n.created_at, this.periodFilter)) {
        return false;
      }
      return true;
    });
  }

  paged(): AppNotification[] {
    return this.pager.slice(this.visible);
  }

  unreadCount(): number {
    return this.items.filter((n) => !n.read_at).length;
  }

  readCount(): number {
    return this.items.filter((n) => !!n.read_at).length;
  }

  verifiedCount(): number {
    return this.items.filter((n) => n.type === 'profile.verified').length;
  }

  reviewAlertCount(): number {
    return this.stats?.reviews_hidden ?? this.items.filter((n) => n.type.includes('review')).length;
  }

  subscriptionAlertCount(): number {
    return this.stats?.subscriptions_expiring_soon ?? this.items.filter((n) => n.type.includes('subscription')).length;
  }

  systemAlertCount(): number {
    return (this.stats?.artisans_pending || 0) + (this.stats?.reviews_hidden || 0) + (this.stats?.requests_pending || 0);
  }

  systemHealthy(): boolean {
    return this.systemAlertCount() === 0;
  }

  mark(item: AppNotification): void {
    this.api.markRead(item.id).subscribe({ next: () => this.reload() });
  }

  markAll(): void {
    this.api.markAllRead().subscribe({ next: () => this.reload() });
  }

  private matchesTopic(note: AppNotification, topic: string): boolean {
    if (topic === 'verified') {
      return note.type === 'profile.verified';
    }
    if (topic === 'reviews') {
      return note.type.includes('review');
    }
    if (topic === 'subscriptions') {
      return note.type.includes('subscription');
    }
    if (topic === 'system') {
      return note.type.startsWith('request.') || note.type === 'message.received' || note.type === 'artisan.pending';
    }
    return true;
  }

  private inPeriod(iso: string, period: string): boolean {
    const date = new Date(iso).getTime();
    if (Number.isNaN(date)) {
      return false;
    }
    const now = Date.now();
    if (period === '7d') {
      return date >= now - 7 * 24 * 60 * 60 * 1000;
    }
    if (period === '30d') {
      return date >= now - 30 * 24 * 60 * 60 * 1000;
    }
    return true;
  }
}
