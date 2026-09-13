import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { User } from '../../core/models';
import { AdminPager, accountStatusLabel, csvStamp, downloadCsv, initials, matchesQuery } from './admin-ui';

@Component({
  selector: 'app-admin-clients-page',
  imports: [RouterLink, FormsModule, DatePipe],
  templateUrl: './templates/clients.html',
})
export class AdminClientsPageComponent implements OnInit {
  items: User[] = [];
  q = '';
  statusFilter = '';
  sort = 'recent';
  pager = new AdminPager();

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.clients().subscribe({ next: (res) => (this.items = res.clients) });
  }

  onFilterChange(): void {
    this.pager.resetPage();
  }

  resetFilters(): void {
    this.q = '';
    this.statusFilter = '';
    this.sort = 'recent';
    this.pager.resetPage();
  }

  filtered(): User[] {
    let list = this.items.filter((c) => {
      if (!matchesQuery([c.first_name, c.last_name, c.email, c.phone], this.q)) {
        return false;
      }
      if (this.statusFilter && c.account_status !== this.statusFilter) {
        return false;
      }
      return true;
    });
    list = [...list];
    list.sort((a, b) => {
      if (this.sort === 'name_asc') {
        return `${a.last_name} ${a.first_name}`.localeCompare(`${b.last_name} ${b.first_name}`, 'fr');
      }
      if (this.sort === 'oldest') {
        return (a.created_at || '').localeCompare(b.created_at || '');
      }
      if (this.sort === 'requests_desc') {
        return (b.requests_count || 0) - (a.requests_count || 0);
      }
      return (b.created_at || '').localeCompare(a.created_at || '') || b.id - a.id;
    });
    return list;
  }

  paged(): User[] {
    return this.pager.slice(this.filtered());
  }

  initialsOf(c: User): string {
    return initials(c.first_name, c.last_name);
  }

  statusLabel(status: string): string {
    return accountStatusLabel(status);
  }

  activeCount(): number {
    return this.items.filter((c) => c.account_status === 'active').length;
  }

  suspendedCount(): number {
    return this.items.filter((c) => c.account_status === 'suspended').length;
  }

  newCount(): number {
    const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return this.items.filter((c) => c.created_at && new Date(c.created_at).getTime() >= cutoff).length;
  }

  exportCsv(): void {
    downloadCsv(
      csvStamp('clients'),
      ['id', 'prenom', 'nom', 'email', 'telephone', 'statut', 'demandes', 'inscription'],
      this.filtered().map((c) => [
        c.id,
        c.first_name,
        c.last_name,
        c.email,
        c.phone,
        this.statusLabel(c.account_status),
        c.requests_count ?? 0,
        c.created_at ?? '',
      ]),
    );
  }
}
