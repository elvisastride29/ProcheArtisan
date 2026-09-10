import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ArtisanAchievement, ArtisanServiceOffer } from '../../core/models';
import { apiError } from './artisan-ui';

@Component({
  selector: 'app-artisan-achievements-page',
  imports: [FormsModule],
  templateUrl: './templates/achievements-live.html',
})
export class ArtisanAchievementsPageComponent implements OnInit {
  items: ArtisanAchievement[] = [];
  offers: ArtisanServiceOffer[] = [];
  title = '';
  description = '';
  service_id: number | null = null;
  completed_on = '';
  image: File | null = null;
  error = '';

  constructor(private readonly api: ArtisanApiService) {}

  ngOnInit(): void {
    this.reload();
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
          publication_status: 'published',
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
          this.reload();
        },
        error: (err) => (this.error = apiError(err)),
      });
  }

  remove(item: ArtisanAchievement): void {
    this.api.deleteAchievement(item.id).subscribe({
      next: () => this.reload(),
      error: (err) => (this.error = apiError(err)),
    });
  }
}
