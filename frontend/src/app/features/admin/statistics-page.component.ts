import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { AdminArtisan, AdminStats } from '../../core/models';
import { csvStamp, downloadCsv } from './admin-ui';

@Component({
  selector: 'app-admin-statistics-page',
  imports: [RouterLink],
  templateUrl: './templates/statistics.html',
})
export class AdminStatisticsPageComponent implements OnInit {
  stats: AdminStats | null = null;
  artisans: AdminArtisan[] = [];

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.stats().subscribe({ next: (res) => (this.stats = res.stats) });
    this.api.artisans().subscribe({ next: (res) => (this.artisans = res.artisans) });
  }

  pct(part: number, total: number): number {
    if (!total) {
      return 0;
    }
    return Math.round((part / total) * 1000) / 10;
  }

  usersTotal(): number {
    if (!this.stats) {
      return 0;
    }
    return this.stats.artisans_total + this.stats.clients_total;
  }

  completionPct(): number {
    return this.pct(this.stats?.requests_completed || 0, this.stats?.requests_total || 0);
  }

  topArtisans(): AdminArtisan[] {
    return [...this.artisans]
      .sort((a, b) => Number(b.rating_average) - Number(a.rating_average) || b.reviews_count - a.reviews_count)
      .slice(0, 8);
  }

  cityBreakdown(): Array<{ city: string; count: number }> {
    const map = new Map<string, number>();
    this.artisans.forEach((a) => {
      const loc = a.locations?.find((l) => l.is_primary) ?? a.locations?.[0];
      const city = loc?.city || 'Non renseignée';
      map.set(city, (map.get(city) || 0) + 1);
    });
    return [...map.entries()]
      .map(([city, count]) => ({ city, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }

  cityShare(count: number): number {
    return this.pct(count, this.artisans.length);
  }

  artisanInitial(a: AdminArtisan): string {
    return (a.display_name || '?').charAt(0).toUpperCase();
  }

  categoryBreakdown(): Array<{ name: string; count: number }> {
    const map = new Map<string, number>();
    this.artisans.forEach((a) => {
      const name = a.category?.name || 'Sans catégorie';
      map.set(name, (map.get(name) || 0) + 1);
    });
    return [...map.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }

  categoryShare(count: number): number {
    return this.pct(count, this.artisans.length);
  }

  exportCsv(): void {
    if (!this.stats) {
      return;
    }
    downloadCsv(
      csvStamp('statistiques'),
      ['indicateur', 'valeur'],
      Object.entries(this.stats).map(([key, value]) => [key, value]),
    );
  }
}
