import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { AdminStats } from '../../core/models';

@Component({
  selector: 'app-admin-statistics-page',
  imports: [RouterLink],
  templateUrl: './templates/statistics-live.html',
})
export class AdminStatisticsPageComponent implements OnInit {
  stats: AdminStats | null = null;

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.stats().subscribe({ next: (res) => (this.stats = res.stats) });
  }
}
