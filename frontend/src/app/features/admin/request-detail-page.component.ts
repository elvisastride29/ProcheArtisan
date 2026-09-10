import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ClientServiceRequest } from '../../core/models';
import { apiError, requestStatusLabel } from './admin-ui';

@Component({
  selector: 'app-admin-request-detail-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/request-detail-live.html',
})
export class AdminRequestDetailPageComponent implements OnInit {
  item: ClientServiceRequest | null = null;
  error = '';

  constructor(
    private readonly api: AdminApiService,
    private readonly route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.request(id).subscribe({
      next: (res) => (this.item = res.request),
      error: (err) => (this.error = apiError(err)),
    });
  }

  label(status: string): string {
    return requestStatusLabel(status);
  }
}
