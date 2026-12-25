import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ClientServiceRequest } from '../../core/models';
import { apiError, requestStatusLabel, statusBadgeClass } from './artisan-ui';

@Component({
  selector: 'app-artisan-available-requests-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/available-requests.html',
})
export class ArtisanAvailableRequestsPageComponent implements OnInit {
  items: ClientServiceRequest[] = [];
  loaded = false;
  error = '';
  readonly statusBadgeClass = statusBadgeClass;

  constructor(private readonly api: ArtisanApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loaded = false;
    this.error = '';
    this.api.availableRequests().subscribe({
      next: (res) => {
        this.items = Array.isArray(res.requests) ? res.requests : [];
        this.loaded = true;
      },
      error: (err) => {
        this.error = apiError(err);
        this.loaded = true;
      },
    });
  }

  statusLabel(status: string): string {
    return requestStatusLabel(status);
  }

  location(r: ClientServiceRequest): string {
    return [r.city, r.district].filter(Boolean).join(' — ');
  }
}
