import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { AppNotification } from '../../core/models';

@Component({
  selector: 'app-artisan-notifications-page',
  imports: [DatePipe],
  templateUrl: './templates/notifications-live.html',
})
export class ArtisanNotificationsPageComponent implements OnInit {
  items: AppNotification[] = [];

  constructor(private readonly api: ArtisanApiService) {}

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
