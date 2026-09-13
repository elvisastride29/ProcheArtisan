import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ClientReview } from '../../core/models';
import { initials } from './artisan-ui';

@Component({
  selector: 'app-artisan-reviews-page',
  imports: [DatePipe, FormsModule, RouterLink],
  templateUrl: './templates/reviews.html',
})
export class ArtisanReviewsPageComponent implements OnInit {
  reviews: ClientReview[] = [];
  q = '';
  rating: number | null = null;
  sort = 'recent';
  page = 1;
  pageSize = 6;

  constructor(private readonly api: ArtisanApiService) {}

  ngOnInit(): void {
    this.api.reviews().subscribe({ next: (res) => (this.reviews = res.reviews) });
  }

  get filtered(): ClientReview[] {
    const needle = this.q.trim().toLowerCase();
    let rows = this.reviews.filter((rv) => {
      if (this.rating && rv.rating !== this.rating) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return [rv.author_name, rv.comment, rv.service_request?.title]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
    rows = [...rows].sort((a, b) => {
      if (this.sort === 'oldest') {
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      }
      if (this.sort === 'highest') {
        return b.rating - a.rating;
      }
      if (this.sort === 'lowest') {
        return a.rating - b.rating;
      }
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return rows;
  }

  get pageItems(): ClientReview[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  lastPage(): number {
    return Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
  }

  pages(): number[] {
    return Array.from({ length: this.lastPage() }, (_, i) => i + 1);
  }

  goPage(p: number): void {
    this.page = Math.min(this.lastPage(), Math.max(1, p));
  }

  setRating(value: number | null): void {
    this.rating = value;
    this.page = 1;
  }

  resetFilters(): void {
    this.q = '';
    this.rating = null;
    this.sort = 'recent';
    this.page = 1;
  }

  average(): string {
    if (!this.reviews.length) {
      return '—';
    }
    return this.averageNum().toFixed(1).replace('.', ',');
  }

  averageNum(): number {
    if (!this.reviews.length) {
      return 0;
    }
    return this.reviews.reduce((acc, rv) => acc + rv.rating, 0) / this.reviews.length;
  }

  scorePct(): number {
    return Math.round((this.averageNum() / 5) * 100);
  }

  countRating(n: number): number {
    return this.reviews.filter((rv) => rv.rating === n).length;
  }

  pctRating(n: number): number {
    if (!this.reviews.length) {
      return 0;
    }
    return Math.round((this.countRating(n) / this.reviews.length) * 100);
  }

  initialsOf(name?: string | null): string {
    return initials(name);
  }

  stars(rating: number): number[] {
    return [1, 2, 3, 4, 5];
  }
}
