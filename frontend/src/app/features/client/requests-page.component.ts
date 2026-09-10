import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClientApiService } from '../../core/api/client-api.service';
import { ClientServiceRequest } from '../../core/models';

@Component({
  selector: 'app-client-requests-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/requests-live.html',
})
export class ClientRequestsPageComponent implements OnInit {
  all: ClientServiceRequest[] = [];
  filter: '' | 'pending' | 'accepted' | 'completed' | 'cancelled' | 'rejected' = '';

  constructor(private readonly api: ClientApiService) {}

  ngOnInit(): void {
    this.api.requests().subscribe({ next: (res) => (this.all = res.requests) });
  }

  get requests(): ClientServiceRequest[] {
    return this.filter ? this.all.filter((r) => r.status === this.filter) : this.all;
  }

  count(status: string): number {
    return this.all.filter((r) => r.status === status).length;
  }

  statusLabel(status: string): string {
    const map: Record<string, string> = {
      pending: 'En attente',
      accepted: 'Acceptée',
      rejected: 'Refusée',
      completed: 'Terminée',
      cancelled: 'Annulée',
    };
    return map[status] ?? status;
  }
}
