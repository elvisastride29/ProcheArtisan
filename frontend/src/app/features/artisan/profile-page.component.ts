import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { PublicApiService } from '../../core/api/public-api.service';
import { ArtisanProfile, Category } from '../../core/models';
import { apiError } from './artisan-ui';

@Component({
  selector: 'app-artisan-profile-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/profile-live.html',
})
export class ArtisanProfilePageComponent implements OnInit {
  profile: ArtisanProfile | null = null;
  categories: Category[] = [];
  display_name = '';
  category_id: number | null = null;
  description = '';
  years_of_experience: number | null = null;
  specialties = '';
  contact_phone = '';
  photo: File | null = null;
  error = '';
  saved = '';
  loading = false;

  constructor(
    private readonly api: ArtisanApiService,
    private readonly publicApi: PublicApiService,
  ) {}

  ngOnInit(): void {
    this.publicApi.categories().subscribe({ next: (cats) => (this.categories = cats) });
    this.reload();
  }

  reload(): void {
    this.api.profile().subscribe({
      next: (res) => {
        this.profile = res.profile;
        if (res.profile) {
          this.display_name = res.profile.display_name;
          this.category_id = res.profile.category?.id ?? null;
          this.description = res.profile.description ?? '';
          this.years_of_experience = res.profile.years_of_experience;
          this.specialties = (res.profile.specialties ?? []).join(', ');
          this.contact_phone = res.profile.contact_phone ?? '';
        }
      },
    });
  }

  onPhoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.photo = input.files?.[0] ?? null;
  }

  save(): void {
    this.error = '';
    this.saved = '';
    if (!this.display_name.trim()) {
      this.error = 'Le nom d’affichage est obligatoire.';
      return;
    }
    if (!this.profile && !this.category_id) {
      this.error = 'Choisissez une catégorie d’activité.';
      return;
    }
    const specialties = this.specialties
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const fields: Record<string, string | number | string[] | null> = {
      display_name: this.display_name.trim(),
      description: this.description || null,
      years_of_experience: this.years_of_experience,
      specialties,
      contact_phone: this.contact_phone || null,
    };
    this.loading = true;
    const req = this.profile
      ? this.api.updateProfile(fields, this.photo)
      : this.api.createProfile({ ...fields, category_id: this.category_id as number }, this.photo);
    req.subscribe({
      next: (res) => {
        this.loading = false;
        this.profile = res.profile;
        this.photo = null;
        this.saved = 'Profil enregistré.';
      },
      error: (err) => {
        this.loading = false;
        this.error = apiError(err);
      },
    });
  }
}
