import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { AppNotification } from '../../core/models';

@Component({
  selector: 'app-artisan-notifications-page',
  imports: [DatePipe, RouterLink],
  templateUrl: './templates/notifications.html',
})
export class ArtisanNotificationsPageComponent implements OnInit {
  items: AppNotification[] = [];
  tab: 'all' | 'unread' | 'read' = 'all';
  type = 'all';
  page = 1;
  pageSize = 8;

  constructor(private readonly api: ArtisanApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.notifications().subscribe({ next: (res) => (this.items = res.notifications) });
  }

  unreadCount(): number {
    return this.items.filter((n) => !n.read_at).length;
  }

  readCount(): number {
    return this.items.filter((n) => !!n.read_at).length;
  }

  typeCount(kind: string): number {
    return this.items.filter((n) => this.kindOf(n) === kind).length;
  }

  kindOf(item: AppNotification): string {
    const t = (item.type || '').toLowerCase();
    if (t.includes('review') || t.includes('avis')) {
      return 'review';
    }
    if (t.includes('subscr') || t.includes('abonnement')) {
      return 'subscription';
    }
    if (t.includes('account') || t.includes('profil') || t.includes('security') || t.includes('password')) {
      return 'account';
    }
    return 'request';
  }

  filtered(): AppNotification[] {
    return this.items.filter((n) => {
      if (this.tab === 'unread' && n.read_at) {
        return false;
      }
      if (this.tab === 'read' && !n.read_at) {
        return false;
      }
      if (this.type !== 'all' && this.kindOf(n) !== this.type) {
        return false;
      }
      return true;
    });
  }

  get pageItems(): AppNotification[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  }

  lastPage(): number {
    return Math.max(1, Math.ceil(this.filtered().length / this.pageSize));
  }

  pages(): number[] {
    return Array.from({ length: this.lastPage() }, (_, i) => i + 1);
  }

  goPage(p: number): void {
    this.page = Math.min(this.lastPage(), Math.max(1, p));
  }

  setTab(tab: typeof this.tab): void {
    this.tab = tab;
    this.page = 1;
  }

  setType(type: string): void {
    this.type = type;
    this.page = 1;
  }

  requestId(item: AppNotification): number | null {
    const raw = item.data?.['service_request_id'] ?? item.data?.['request_id'];
    const id = Number(raw);
    return Number.isFinite(id) && id > 0 ? id : null;
  }

  mark(item: AppNotification): void {
    this.api.markRead(item.id).subscribe({ next: () => this.reload() });
  }

  markAll(): void {
    this.api.markAllRead().subscribe({ next: () => this.reload() });
  }
}
