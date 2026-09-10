import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AdminApiService } from '../../core/api/admin-api.service';
import { AppNotification } from '../../core/models';

@Component({
  selector: 'app-admin-notifications-page',
  imports: [DatePipe],
  templateUrl: './templates/notifications-live.html',
})
export class AdminNotificationsPageComponent implements OnInit {
  items: AppNotification[] = [];

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.notifications().subscribe({ next: (res) => (this.items = res.notifications) });
  }

  mark(item: AppNotification): void {
    this.api.markRead(item.id).subscribe({ next: () => this.reload() });
  }

  markAll(): void {
    this.api.markAllRead().subscribe({ next: () => this.reload() });
  }
}
