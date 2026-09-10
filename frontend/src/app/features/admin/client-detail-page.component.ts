import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { User } from '../../core/models';
import { apiError } from './admin-ui';

@Component({
  selector: 'app-admin-client-detail-page',
  imports: [RouterLink],
  templateUrl: './templates/client-detail-live.html',
})
export class AdminClientDetailPageComponent implements OnInit {
  item: User | null = null;
  requestsCount = 0;
  error = '';

  constructor(
    private readonly api: AdminApiService,
    private readonly route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.client(id).subscribe({
      next: (res) => {
        this.item = res.client;
        this.requestsCount = res.requests_count;
      },
      error: (err) => (this.error = apiError(err)),
    });
  }
}
