import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ClientServiceRequest } from '../../core/models';
import { AdminPager, csvStamp, downloadCsv, matchesQuery, requestModerationLabel, requestStatusLabel, uniqueSorted } from './admin-ui';

@Component({
  selector: 'app-admin-requests-page',
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './templates/requests.html',
})
export class AdminRequestsPageComponent implements OnInit {
  all: ClientServiceRequest[] = [];
  q = '';
  filter: '' | 'pending' | 'accepted' | 'completed' | 'cancelled' | 'rejected' = '';
  moderationFilter: '' | 'pending' | 'approved' | 'rejected' = '';
  cityFilter = '';
  serviceFilter = '';
  sort = 'recent';
  periodFilter = '';
  pager = new AdminPager();

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.requests().subscribe({ next: (res) => (this.all = res.requests) });
  }

  reload(): void {
    this.api.requests().subscribe({ next: (res) => (this.all = res.requests) });
  }

  onFilterChange(): void {
    this.pager.resetPage();
  }

  resetFilters(): void {
    this.q = '';
    this.filter = '';
    this.moderationFilter = '';
    this.cityFilter = '';
    this.serviceFilter = '';
    this.sort = 'recent';
    this.periodFilter = '';
    this.pager.resetPage();
  }

  inPeriod(iso: string, period: string): boolean {
    const date = new Date(iso).getTime();
    if (Number.isNaN(date)) {
      return false;
    }
    const now = Date.now();
    if (period === 'today') {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      return date >= start.getTime();
    }
    if (period === '7d') {
      return date >= now - 7 * 24 * 60 * 60 * 1000;
    }
    if (period === '30d') {
      return date >= now - 30 * 24 * 60 * 60 * 1000;
    }
    if (period === 'month') {
      const start = new Date();
      start.setDate(1);
      start.setHours(0, 0, 0, 0);
      return date >= start.getTime();
    }
    return true;
  }

  cityOptions(): string[] {
    return uniqueSorted(this.all.map((r) => r.city));
  }

  serviceOptions(): string[] {
    return uniqueSorted(this.all.map((r) => r.service?.name));
  }

  get requests(): ClientServiceRequest[] {
    let list = this.all.filter((r) => {
      if (!matchesQuery([r.id, r.title, r.client_name_snapshot, r.artisan_profile?.display_name, r.service?.name, r.city], this.q)) {
        return false;
      }
      if (this.filter && r.status !== this.filter) {
        return false;
      }
      if (this.moderationFilter && r.moderation_status !== this.moderationFilter) {
        return false;
      }
      if (this.cityFilter && r.city !== this.cityFilter) {
        return false;
      }
      if (this.serviceFilter && r.service?.name !== this.serviceFilter) {
        return false;
      }
      if (this.periodFilter && !this.inPeriod(r.created_at, this.periodFilter)) {
        return false;
      }
      return true;
    });
    list = [...list];
    list.sort((a, b) => {
      if (this.sort === 'oldest') {
        return a.created_at.localeCompare(b.created_at);
      }
      if (this.sort === 'preferred') {
        return (a.preferred_date || '9999').localeCompare(b.preferred_date || '9999');
      }
      return b.created_at.localeCompare(a.created_at);
    });
    return list;
  }

  paged(): ClientServiceRequest[] {
    return this.pager.slice(this.requests);
  }

  count(status: string): number {
    return this.all.filter((r) => r.status === status).length;
  }

  moderationCount(status: string): number {
    return this.all.filter((r) => r.moderation_status === status).length;
  }

  label(status: string): string {
    return requestStatusLabel(status);
  }

  moderationLabel(status?: string | null): string {
    return requestModerationLabel(status);
  }

  badgeClass(status: string): string {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-900';
      case 'accepted':
        return 'bg-primary/10 text-primary';
      case 'completed':
        return 'bg-secondary-container text-on-secondary-container';
      case 'rejected':
        return 'bg-surface-container-high text-on-surface';
      case 'cancelled':
        return 'bg-error-container text-on-error-container';
      default:
        return 'bg-surface-container text-on-surface';
    }
  }

  exportCsv(): void {
    downloadCsv(
      csvStamp('demandes'),
      ['id', 'titre', 'statut', 'moderation', 'client', 'artisan', 'service', 'ville', 'cree_le'],
      this.requests.map((r) => [
        r.id,
        r.title,
        this.label(r.status),
        this.moderationLabel(r.moderation_status),
        r.client_name_snapshot,
        r.artisan_profile?.display_name,
        r.service?.name,
        r.city,
        r.created_at,
      ]),
    );
  }
}
