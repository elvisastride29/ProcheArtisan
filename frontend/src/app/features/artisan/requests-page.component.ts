import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ClientServiceRequest } from '../../core/models';
import { apiError, initials, requestStatusLabel, statusBadgeClass } from './artisan-ui';

@Component({
  selector: 'app-artisan-requests-page',
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './templates/requests.html',
})
export class ArtisanRequestsPageComponent implements OnInit {
  all: ClientServiceRequest[] = [];
  visible: ClientServiceRequest[] = [];
  filter: '' | 'pending' | 'accepted' | 'completed' | 'cancelled' | 'rejected' = '';
  q = '';
  period = 'tous';
  sort = 'recent';
  serviceId: number | null = null;
  page = 1;
  pageSize = 10;
  loaded = false;
  error = '';
  busyId: number | null = null;
  readonly statusBadgeClass = statusBadgeClass;

  constructor(
    private readonly api: ArtisanApiService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loaded = false;
    this.api.requests().subscribe({
      next: (res) => {
        this.all = Array.isArray(res.requests) ? res.requests : [];
        this.applyFilters();
        this.loaded = true;
      },
      error: (err) => {
        this.error = apiError(err);
        this.loaded = true;
      },
    });
  }

  applyFilters(): void {
    const needle = this.q.trim().toLowerCase();
    let rows = this.all.filter((r) => {
      if (this.filter && r.status !== this.filter) {
        return false;
      }
      if (this.serviceId && Number(r.service?.id) !== Number(this.serviceId)) {
        return false;
      }
      if (!this.inPeriod(r)) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return [r.title, r.description, r.service?.name, r.client_name_snapshot, r.city, `DEM-${r.id}`, `DEMO-${r.id}`]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
    rows = [...rows].sort((a, b) => {
      if (this.sort === 'oldest') {
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      }
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    this.visible = rows;
  }

  get filtered(): ClientServiceRequest[] {
    return this.visible;
  }

  paged(): ClientServiceRequest[] {
    const start = (this.page - 1) * this.pageSize;
    return this.visible.slice(start, start + this.pageSize);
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

  onFilterChange(): void {
    this.page = 1;
    this.applyFilters();
  }

  setFilter(value: typeof this.filter): void {
    this.filter = value;
    this.page = 1;
    this.applyFilters();
  }

  tabClass(value: typeof this.filter): string {
    const active = this.filter === value;
    return active
      ? 'px-sm py-1.5 rounded-md bg-surface-container-lowest font-semibold text-on-surface shadow-sm whitespace-nowrap cursor-pointer'
      : 'px-sm py-1.5 rounded-md text-on-surface-variant hover:text-on-surface whitespace-nowrap transition-colors cursor-pointer';
  }

  serviceOptions(): { id: number; name: string }[] {
    const map = new Map<number, string>();
    this.all.forEach((r) => {
      if (r.service?.id) {
        map.set(r.service.id, r.service.name);
      }
    });
    return [...map.entries()].map(([id, name]) => ({ id, name }));
  }

  resetFilters(): void {
    this.filter = '';
    this.q = '';
    this.period = 'tous';
    this.sort = 'recent';
    this.serviceId = null;
    this.page = 1;
    this.applyFilters();
  }

  inPeriod(r: ClientServiceRequest): boolean {
    if (this.period === 'all' || this.period === 'tous') {
      return true;
    }
    const created = new Date(r.created_at).getTime();
    if (Number.isNaN(created)) {
      return true;
    }
    const day = 86_400_000;
    const age = Date.now() - created;
    if (this.period === 'ce-mois') {
      const now = new Date();
      const d = new Date(r.created_at);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }
    return age <= 30 * day;
  }

  count(status: string): number {
    return this.all.filter((r) => r.status === status).length;
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  initialsOf(name?: string | null): string {
    return initials(name);
  }

  open(item: ClientServiceRequest): void {
    void this.router.navigate(['/artisan/requests', item.id]);
  }

  accept(item: ClientServiceRequest, event: Event): void {
    event.stopPropagation();
    this.busyId = item.id;
    this.api.acceptRequest(item.id).subscribe({
      next: () => {
        this.busyId = null;
        this.reload();
      },
      error: (err) => {
        this.busyId = null;
        this.error = apiError(err);
      },
    });
  }

  reject(item: ClientServiceRequest, event: Event): void {
    event.stopPropagation();
    this.busyId = item.id;
    this.api.rejectRequest(item.id).subscribe({
      next: () => {
        this.busyId = null;
        this.reload();
      },
      error: (err) => {
        this.busyId = null;
        this.error = apiError(err);
      },
    });
  }
}
