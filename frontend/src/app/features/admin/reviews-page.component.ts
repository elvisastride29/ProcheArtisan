import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ClientReview } from '../../core/models';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-reviews-page',
  imports: [DatePipe],
  templateUrl: './templates/reviews-live.html',
})
export class AdminReviewsPageComponent implements OnInit {
  items: ClientReview[] = [];
  error = '';

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.reviews().subscribe({ next: (res) => (this.items = res.reviews) });
  }

  hide(item: ClientReview): void {
    this.api.hideReview(item.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }

  publish(item: ClientReview): void {
    this.api.publishReview(item.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }
}
