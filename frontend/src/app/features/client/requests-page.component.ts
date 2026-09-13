import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClientApiService } from '../../core/api/client-api.service';
import { ClientServiceRequest } from '../../core/models';
import { publicationBadgeClass, requestPublicationLabel, requestStatusLabel, statusBadgeClass } from './client-ui';

@Component({
  selector: 'app-client-requests-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './templates/requests.html',
})
export class ClientRequestsPageComponent implements OnInit {
  all: ClientServiceRequest[] = [];
  filter = 'all';
  period = 'all';
  q = '';
  loaded = false;
  error = '';
  cancelling: ClientServiceRequest | null = null;
  busy = false;
  toast = '';
  page = 1;
  readonly pageSize = 8;
  readonly statusBadgeClass = statusBadgeClass;
  readonly publicationBadgeClass = publicationBadgeClass;

  constructor(
    private readonly api: ClientApiService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loaded = false;
    this.error = '';
    this.api.requests().subscribe({
      next: (res) => {
        this.all = res.requests;
        this.loaded = true;
      },
      error: () => {
        this.error = 'Impossible de charger vos demandes.';
        this.loaded = true;
      },
    });
  }

  get filtered(): ClientServiceRequest[] {
    const needle = this.q.trim().toLowerCase();
    return this.all.filter((r) => {
      if (this.filter !== 'all' && this.filter && r.status !== this.filter) {
        return false;
      }
      if (!this.inPeriod(r)) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return [r.title, r.description, r.service?.name, r.artisan_profile?.display_name, r.city, `DEM-${r.id}`]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }

  inPeriod(r: ClientServiceRequest): boolean {
    if (this.period === 'all') {
      return true;
    }
    const created = new Date(r.created_at).getTime();
    if (Number.isNaN(created)) {
      return true;
    }
    const day = 86_400_000;
    const age = Date.now() - created;
    if (this.period === 'week') {
      return age <= 7 * day;
    }
    if (this.period === 'month') {
      return age <= 30 * day;
    }
    if (this.period === 'quarter') {
      return age <= 90 * day;
    }
    return true;
  }

  get requests(): ClientServiceRequest[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  lastPage(): number {
    return Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
  }

  pages(): number[] {
    return Array.from({ length: this.lastPage() }, (_, i) => i + 1);
  }

  goPage(page: number): void {
    this.page = Math.min(this.lastPage(), Math.max(1, page));
  }

  onFilterChange(): void {
    this.page = 1;
  }

  setFilter(status: string): void {
    this.filter = status;
    this.page = 1;
  }

  resetFilters(): void {
    this.filter = 'all';
    this.period = 'all';
    this.q = '';
    this.page = 1;
  }

  count(status: string): number {
    return this.all.filter((r) => r.status === status).length;
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  publicationLabel(r: ClientServiceRequest): string {
    return requestPublicationLabel(r);
  }

  statusDotClass(status: string): string {
    switch (status) {
      case 'accepted':
        return 'w-1.5 h-1.5 rounded-full bg-brand-500';
      case 'completed':
        return 'w-1.5 h-1.5 rounded-full bg-indigo-500';
      case 'rejected':
      case 'cancelled':
        return 'w-1.5 h-1.5 rounded-full bg-rose-500';
      default:
        return 'w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse';
    }
  }

  tagClass(status: string): string {
    const active = this.filter === status;
    if (status === 'all') {
      return active
        ? 'px-2.5 py-1 rounded-full bg-slate-900 text-white font-semibold transition-all'
        : 'px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold border border-slate-200 transition-all';
    }
    const palettes: Record<string, [string, string]> = {
      pending: [
        'px-2.5 py-1 rounded-full bg-amber-600 text-white font-semibold transition-all',
        'px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold border border-amber-200/70 transition-all',
      ],
      accepted: [
        'px-2.5 py-1 rounded-full bg-brand-600 text-white font-semibold transition-all',
        'px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 text-brand-800 font-semibold border border-emerald-200/70 transition-all',
      ],
      completed: [
        'px-2.5 py-1 rounded-full bg-indigo-600 text-white font-semibold transition-all',
        'px-2.5 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-800 font-semibold border border-indigo-200/70 transition-all',
      ],
      rejected: [
        'px-2.5 py-1 rounded-full bg-rose-600 text-white font-semibold transition-all',
        'px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-800 font-semibold border border-rose-200/70 transition-all',
      ],
    };
    const pair = palettes[status] ?? palettes['pending'];
    return active ? pair[0] : pair[1];
  }

  artisanName(r: ClientServiceRequest): string {
    return r.artisan_profile?.display_name || (r.visibility === 'open' || r.is_open ? 'Publication ouverte' : 'Artisan');
  }

  artisanInitial(r: ClientServiceRequest): string {
    return this.artisanName(r).charAt(0).toUpperCase();
  }

  isVerified(r: ClientServiceRequest): boolean {
    return r.artisan_profile?.verification_status === 'verified';
  }

  canCancel(r: ClientServiceRequest): boolean {
    return r.status === 'pending' || r.status === 'accepted';
  }

  formatDate(iso: string): string {
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso));
  }

  openDetail(r: ClientServiceRequest): void {
    void this.router.navigate(['/client/requests', r.id]);
  }

  openCancel(r: ClientServiceRequest, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.cancelling = r;
  }

  closeCancel(): void {
    if (!this.busy) {
      this.cancelling = null;
    }
  }

  confirmCancel(): void {
    if (!this.cancelling || this.busy) {
      return;
    }
    this.busy = true;
    const id = this.cancelling.id;
    this.api.cancelRequest(id).subscribe({
      next: (res) => {
        this.all = this.all.map((item) => (item.id === id ? res.request : item));
        this.cancelling = null;
        this.busy = false;
        this.showToast('Votre demande a été annulée.');
      },
      error: () => {
        this.busy = false;
        this.showToast('Impossible d’annuler cette demande.');
      },
    });
  }

  private showToast(message: string): void {
    this.toast = message;
    window.setTimeout(() => {
      if (this.toast === message) {
        this.toast = '';
      }
    }, 3200);
  }
}
