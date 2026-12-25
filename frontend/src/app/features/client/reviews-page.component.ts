import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClientApiService } from '../../core/api/client-api.service';
import { ClientReview, ClientServiceRequest } from '../../core/models';

@Component({
  selector: 'app-client-reviews-page',
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './templates/reviews.html',
})
export class ClientReviewsPageComponent implements OnInit {
  reviews: ClientReview[] = [];
  pending: ClientServiceRequest[] = [];
  q = '';
  ratingFilter = 0;
  loaded = false;
  error = '';

  constructor(private readonly api: ClientApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loaded = false;
    this.error = '';
    this.api.reviews().subscribe({
      next: (res) => {
        this.reviews = res.reviews ?? [];
        this.loaded = true;
      },
      error: () => {
        this.error = 'Impossible de charger vos avis.';
        this.loaded = true;
      },
    });
    this.api.requests().subscribe({
      next: (res) => {
        this.pending = (res.requests ?? []).filter((r) => r.can_leave_review);
      },
    });
  }

  average(): string {
    if (!this.reviews.length) {
      return '—';
    }
    const sum = this.reviews.reduce((acc, rv) => acc + Number(rv.rating || 0), 0);
    return (sum / this.reviews.length).toFixed(1);
  }

  countFor(rating: number): number {
    return this.reviews.filter((rv) => Number(rv.rating) === rating).length;
  }

  filtered(): ClientReview[] {
    const needle = this.q.trim().toLowerCase();
    return this.reviews.filter((rv) => {
      if (this.ratingFilter && Number(rv.rating) !== this.ratingFilter) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return [rv.comment, rv.service_request?.title, rv.service_request?.artisan_profile?.display_name]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }

  reset(): void {
    this.q = '';
    this.ratingFilter = 0;
  }

  artisanName(rv: ClientReview): string {
    return rv.service_request?.artisan_profile?.display_name || 'Artisan';
  }
}
