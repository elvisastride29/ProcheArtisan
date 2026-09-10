import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ClientServiceRequest } from '../../core/models';
import { requestStatusLabel } from './artisan-ui';

@Component({
  selector: 'app-artisan-requests-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/requests-live.html',
})
export class ArtisanRequestsPageComponent implements OnInit {
  all: ClientServiceRequest[] = [];
  filter: '' | 'pending' | 'accepted' | 'completed' | 'cancelled' | 'rejected' = '';

  constructor(private readonly api: ArtisanApiService) {}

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
    return requestStatusLabel(status);
  }
}
