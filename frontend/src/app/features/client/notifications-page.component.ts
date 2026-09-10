import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ClientApiService } from '../../core/api/client-api.service';
import { AppNotification } from '../../core/models';

@Component({
  selector: 'app-client-notifications-page',
  imports: [DatePipe],
  templateUrl: './templates/notifications-live.html',
})
export class ClientNotificationsPageComponent implements OnInit {
  items: AppNotification[] = [];

  constructor(private readonly api: ClientApiService) {}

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
