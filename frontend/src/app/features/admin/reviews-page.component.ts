import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ClientReview } from '../../core/models';
import { AdminPager, apiError, csvStamp, downloadCsv, matchesQuery, moderationLabel } from './admin-ui';

@Component({
  selector: 'app-admin-reviews-page',
  imports: [DatePipe, RouterLink, FormsModule],
  templateUrl: './templates/reviews.html',
})
export class AdminReviewsPageComponent implements OnInit {
  items: ClientReview[] = [];
  error = '';
  q = '';
  filter: '' | 'published' | 'hidden' = '';
  ratingFilter: number | '' | 'low' = '';
  sort = 'recent';
  pager = new AdminPager();

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.reviews().subscribe({ next: (res) => (this.items = res.reviews) });
  }

  onFilterChange(): void {
    this.pager.resetPage();
  }

  resetFilters(): void {
    this.q = '';
    this.filter = '';
    this.ratingFilter = '';
    this.sort = 'recent';
    this.pager.resetPage();
  }

  get visible(): ClientReview[] {
    let list = this.items.filter((r) => {
      if (!matchesQuery([r.author_name, r.comment, r.service_request?.title, r.service_request?.artisan_profile?.display_name], this.q)) {
        return false;
      }
      if (this.filter && r.moderation_status !== this.filter) {
        return false;
      }
      if (this.ratingFilter === 'low') {
        return r.rating <= 2;
      }
      if (this.ratingFilter !== '' && r.rating !== Number(this.ratingFilter)) {
        return false;
      }
      return true;
    });
    list = [...list];
    list.sort((a, b) => {
      if (this.sort === 'oldest') {
        return a.created_at.localeCompare(b.created_at);
      }
      if (this.sort === 'rating_asc') {
        return a.rating - b.rating;
      }
      if (this.sort === 'rating_desc') {
        return b.rating - a.rating;
      }
      return b.created_at.localeCompare(a.created_at);
    });
    return list;
  }

  paged(): ClientReview[] {
    return this.pager.slice(this.visible);
  }

  hiddenCount(): number {
    return this.items.filter((r) => r.moderation_status === 'hidden').length;
  }

  publishedCount(): number {
    return this.items.filter((r) => r.moderation_status === 'published').length;
  }

  averageRating(): string {
    if (!this.items.length) {
      return '—';
    }
    const avg = this.items.reduce((sum, r) => sum + r.rating, 0) / this.items.length;
    return avg.toFixed(2);
  }

  label(status: string): string {
    return moderationLabel(status);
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

  exportCsv(): void {
    downloadCsv(
      csvStamp('avis'),
      ['id', 'note', 'commentaire', 'statut', 'auteur', 'artisan', 'demande'],
      this.visible.map((r) => [
        r.id,
        r.rating,
        r.comment,
        this.label(r.moderation_status),
        r.author_name,
        r.service_request?.artisan_profile?.display_name,
        r.service_request?.title,
      ]),
    );
  }
}
