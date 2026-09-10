import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ArtisanSubscription } from '../../core/models';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-subscriptions-page',
  imports: [DatePipe],
  templateUrl: './templates/subscriptions-live.html',
})
export class AdminSubscriptionsPageComponent implements OnInit {
  items: ArtisanSubscription[] = [];
  error = '';

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.subscriptions().subscribe({ next: (res) => (this.items = res.subscriptions) });
  }

  activate(item: ArtisanSubscription): void {
    this.api.activateSubscription(item.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }
}
