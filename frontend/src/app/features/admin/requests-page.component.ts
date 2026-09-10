import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ClientServiceRequest } from '../../core/models';
import { requestStatusLabel } from './admin-ui';

@Component({
  selector: 'app-admin-requests-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/requests-live.html',
})
export class AdminRequestsPageComponent implements OnInit {
  all: ClientServiceRequest[] = [];
  filter: '' | 'pending' | 'accepted' | 'completed' | 'cancelled' | 'rejected' = '';

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.requests().subscribe({ next: (res) => (this.all = res.requests) });
  }

  get requests(): ClientServiceRequest[] {
    return this.filter ? this.all.filter((r) => r.status === this.filter) : this.all;
  }

  label(status: string): string {
    return requestStatusLabel(status);
  }
}
