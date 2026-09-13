import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ArtisanLocation, PlanUsageBucket } from '../../core/models';
import { apiError, quotaReached } from './artisan-ui';

@Component({
  selector: 'app-artisan-locations-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/locations.html',
})
export class ArtisanLocationsPageComponent implements OnInit {
  items: ArtisanLocation[] = [];
  city = '';
  district = '';
  is_primary = false;
  showAdd = false;
  editing: ArtisanLocation | null = null;
  q = '';
  cityFilter = '';
  error = '';
  toast = '';
  quota: PlanUsageBucket | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  readonly cities = ['Abomey-Calavi', 'Cotonou', 'Porto-Novo', 'Ouidah', 'Sèmè-Kpodji', 'Parakou', 'Bohicon'];

  constructor(private readonly api: ArtisanApiService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.locations().subscribe({
      next: (res) => (this.items = res.locations),
      error: (err) => (this.error = apiError(err)),
    });
    this.api.currentSubscription().subscribe({
      next: (res) => (this.quota = res.usage?.locations ?? null),
    });
  }

  atLimit(): boolean {
    return quotaReached(this.items.length, this.quota?.max);
  }

  filtered(): ArtisanLocation[] {
    const needle = this.q.trim().toLowerCase();
    return this.items.filter((l) => {
      if (this.cityFilter && l.city !== this.cityFilter) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return [l.city, l.district].filter(Boolean).join(' ').toLowerCase().includes(needle);
    });
  }

  cityCount(city: string): number {
    return this.items.filter((l) => l.city === city).length;
  }

  primary(): ArtisanLocation | null {
    return this.items.find((l) => l.is_primary) ?? this.items[0] ?? null;
  }

  communes(): string[] {
    return [...new Set(this.items.map((l) => l.city).filter(Boolean))];
  }

  modalTitle(): string {
    return this.editing ? 'Modifier la zone' : 'Ajouter une zone';
  }

  modalSubtitle(): string {
    return this.editing
      ? 'Mettez à jour les informations de cette zone d’intervention'
      : 'Définissez vos nouvelles coordonnées d’intervention';
  }

  submitLabel(): string {
    return this.editing ? 'Enregistrer les modifications' : 'Enregistrer la zone';
  }

  openAdd(): void {
    if (this.atLimit()) {
      this.error = 'Votre formule Gratuite autorise une seule zone. Passez en Premium pour en ajouter d’autres.';
      return;
    }
    this.editing = null;
    this.city = '';
    this.district = '';
    this.is_primary = this.items.length === 0;
    this.error = '';
    this.showAdd = true;
  }

  openEdit(item: ArtisanLocation | null = this.primary()): void {
    if (!item) {
      this.openAdd();
      return;
    }
    this.editing = item;
    this.city = item.city;
    this.district = item.district ?? '';
    this.is_primary = item.is_primary;
    this.error = '';
    this.showAdd = true;
  }

  closeModal(): void {
    this.showAdd = false;
    this.editing = null;
    this.city = '';
    this.district = '';
    this.is_primary = false;
    this.error = '';
  }

  save(): void {
    if (!this.city.trim()) {
      this.error = 'La ville est obligatoire.';
      return;
    }
    const payload = {
      city: this.city.trim(),
      district: this.district.trim() || null,
      is_primary: this.is_primary || this.items.length === 0,
    };
    const request = this.editing
      ? this.api.updateLocation(this.editing.id, payload)
      : this.api.addLocation(payload);
    request.subscribe({
      next: () => {
        const message = this.editing ? 'Zone mise à jour avec succès' : 'Zone ajoutée avec succès';
        this.closeModal();
        this.showToast(message);
        this.reload();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  add(): void {
    this.save();
  }

  makePrimary(item: ArtisanLocation): void {
    this.api.updateLocation(item.id, { is_primary: true }).subscribe({
      next: () => {
        this.showToast('Zone principale mise à jour');
        this.reload();
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  remove(item: ArtisanLocation): void {
    this.api.deleteLocation(item.id).subscribe({
      next: () => {
        this.showToast('Zone supprimée');
        this.reload();
      },
      error: (err) => (this.error = apiError(err)),
    });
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
}
