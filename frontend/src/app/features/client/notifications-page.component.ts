import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ClientApiService } from '../../core/api/client-api.service';
import { AppNotification } from '../../core/models';
import { UnreadNotificationsService } from '../../core/unread-notifications.service';

@Component({
  selector: 'app-client-notifications-page',
  imports: [DatePipe, RouterLink],
  templateUrl: './templates/notifications.html',
})
export class ClientNotificationsPageComponent implements OnInit {
  items: AppNotification[] = [];
  tab: 'all' | 'unread' | 'read' = 'all';
  loaded = false;
  error = '';
  busy = false;

  constructor(
    private readonly api: ClientApiService,
    private readonly unread: UnreadNotificationsService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loaded = false;
    this.error = '';
    this.api.notifications().subscribe({
      next: (res) => {
        this.items = res.notifications ?? [];
        this.unread.set(res.unread_count ?? this.items.filter((n) => !n.read_at).length);
        this.loaded = true;
      },
      error: () => {
        this.error = 'Impossible de charger vos notifications.';
        this.loaded = true;
      },
    });
  }

  unreadCount(): number {
    return this.items.filter((n) => !n.read_at).length;
  }

  readCount(): number {
    return this.items.filter((n) => !!n.read_at).length;
  }

  filtered(): AppNotification[] {
    if (this.tab === 'unread') {
      return this.items.filter((n) => !n.read_at);
    }
    if (this.tab === 'read') {
      return this.items.filter((n) => !!n.read_at);
    }
    return this.items;
  }

  requestId(item: AppNotification): number | null {
    const raw = item.data?.['service_request_id'] ?? item.data?.['request_id'];
    const id = Number(raw);
    return Number.isFinite(id) && id > 0 ? id : null;
  }

  open(item: AppNotification): void {
    const id = this.requestId(item);
    if (!item.read_at) {
      this.mark(item, false);
    }
    if (id) {
      void this.router.navigate(['/client/requests', id]);
    }
  }

  mark(item: AppNotification, reload = true): void {
    if (item.read_at) {
      return;
    }
    this.api.markRead(item.id).subscribe({
      next: () => {
        item.read_at = new Date().toISOString();
        this.unread.set(this.unreadCount());
        if (reload) {
          this.reload();
        }
      },
    });
  }

  markAll(): void {
    if (!this.unreadCount() || this.busy) {
      return;
    }
    this.busy = true;
    this.api.markAllRead().subscribe({
      next: () => {
        this.busy = false;
        this.unread.set(0);
        this.reload();
      },
      error: () => {
        this.busy = false;
        this.error = 'Impossible de tout marquer comme lu.';
      },
    });
  }

  setTab(tab: 'all' | 'unread' | 'read'): void {
    this.tab = tab;
  }
}
