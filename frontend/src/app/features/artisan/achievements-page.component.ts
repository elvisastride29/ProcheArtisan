import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ArtisanAchievement, ArtisanServiceOffer, PlanUsageBucket } from '../../core/models';
import { apiError, quotaReached } from './artisan-ui';

@Component({
  selector: 'app-artisan-achievements-page',
  imports: [FormsModule, DatePipe, RouterLink],
  templateUrl: './templates/achievements.html',
})
export class ArtisanAchievementsPageComponent implements OnInit {
  items: ArtisanAchievement[] = [];
  offers: ArtisanServiceOffer[] = [];
  title = '';
  description = '';
  service_id: number | null = null;
  completed_on = '';
  image: File | null = null;
  showAdd = false;
  pendingDelete: ArtisanAchievement | null = null;
  q = '';
  statusFilter: 'all' | 'published' | 'draft' = 'all';
  categoryFilter = '';
  sortBy: 'recent' | 'ancien' | 'alpha' = 'recent';
  publishNow = true;
  toast = '';
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  error = '';
  quota: PlanUsageBucket | null = null;

  constructor(private readonly api: ArtisanApiService) {}

  ngOnInit(): void {
    this.reload();
    this.api.currentSubscription().subscribe({
      next: (res) => (this.quota = res.usage?.achievements ?? null),
    });
    this.api.services().subscribe({
      next: (res) => (this.offers = res.services),
      error: () => (this.offers = []),
    });
  }

  reload(): void {
    this.api.achievements().subscribe({
      next: (res) => (this.items = res.achievements),
      error: (err) => (this.error = apiError(err)),
    });
  }

  filtered(): ArtisanAchievement[] {
    const needle = this.q.trim().toLowerCase();
    const rows = this.items.filter((a) => {
      const published = a.publication_status === 'published';
      if (this.statusFilter === 'published' && !published) {
        return false;
      }
      if (this.statusFilter === 'draft' && published) {
        return false;
      }
      if (this.categoryFilter && (a.service?.name ?? '') !== this.categoryFilter) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return [a.title, a.description, a.service?.name].filter(Boolean).join(' ').toLowerCase().includes(needle);
    });
    return [...rows].sort((a, b) => {
      if (this.sortBy === 'alpha') {
        return a.title.localeCompare(b.title, 'fr');
      }
      const aDate = new Date(a.completed_on || 0).getTime();
      const bDate = new Date(b.completed_on || 0).getTime();
      return this.sortBy === 'ancien' ? aDate - bDate : bDate - aDate;
    });
  }

  categories(): string[] {
    return [...new Set(this.items.map((a) => a.service?.name).filter((name): name is string => !!name))];
  }

  atLimit(): boolean {
    return quotaReached(this.items.length, this.quota?.max);
  }

  openAdd(): void {
    if (this.atLimit()) {
      this.error = 'Quota de réalisations atteint. Passez en Premium pour une galerie de 30 chantiers HD.';
      return;
    }
    this.showAdd = true;
  }

  setStatus(value: 'all' | 'published' | 'draft'): void {
    this.statusFilter = value;
  }

  statusTabClass(value: 'all' | 'published' | 'draft'): string {
    return this.statusFilter === value
      ? 'px-sm py-1.5 rounded-md bg-surface-container-lowest font-semibold text-on-surface shadow-sm cursor-pointer'
      : 'px-sm py-1.5 rounded-md text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer';
  }

  showToast(message: string): void {
    this.toast = message;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastTimer = setTimeout(() => {
      this.toast = '';
    }, 4000);
  }

  publishedCount(): number {
    return this.items.filter((a) => a.publication_status === 'published').length;
  }

  draftCount(): number {
    return this.items.filter((a) => a.publication_status !== 'published').length;
  }

  onImage(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.image = input.files?.[0] ?? null;
  }

  add(): void {
    if (!this.title.trim() || !this.image) {
      this.error = 'Titre et photo sont obligatoires.';
      return;
    }
    this.api
      .createAchievement(
        {
          title: this.title.trim(),
          description: this.description || null,
          service_id: this.service_id,
          completed_on: this.completed_on || null,
          publication_status: this.publishNow ? 'published' : 'draft',
        },
        this.image,
      )
      .subscribe({
        next: () => {
          this.title = '';
          this.description = '';
          this.service_id = null;
          this.completed_on = '';
          this.image = null;
          this.publishNow = true;
          this.showAdd = false;
          this.error = '';
          this.showToast('Réalisation ajoutée avec succès');
          this.reload();
        },
        error: (err) => (this.error = apiError(err)),
      });
  }

  confirmDelete(item: ArtisanAchievement): void {
    this.pendingDelete = item;
  }

  remove(): void {
    if (!this.pendingDelete) {
      return;
    }
    this.api.deleteAchievement(this.pendingDelete.id).subscribe({
      next: () => {
        this.pendingDelete = null;
        this.reload();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }
}
