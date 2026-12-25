import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { PublicApiService } from '../../core/api/public-api.service';
import { ArtisanProfile, Category } from '../../core/models';
import { apiError, initials } from './artisan-ui';

@Component({
  selector: 'app-artisan-profile-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/profile.html',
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
  photoPreview: string | null = null;
  cipPhoto: File | null = null;
  cipPreview: string | null = null;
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
          this.photoPreview = res.profile.photo_url;
          this.cipPreview = res.profile.cip_photo_url ?? null;
        }
      },
    });
  }

  onPhoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.photo = input.files?.[0] ?? null;
    if (this.photo) {
      this.photoPreview = URL.createObjectURL(this.photo);
    }
  }

  onCipPhoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.cipPhoto = input.files?.[0] ?? null;
    if (this.cipPhoto) {
      this.cipPreview = URL.createObjectURL(this.cipPhoto);
    }
  }

  clearPhoto(): void {
    this.photo = null;
    this.photoPreview = this.profile?.photo_url ?? null;
  }

  clearCipPhoto(): void {
    this.cipPhoto = null;
    this.cipPreview = this.profile?.cip_photo_url ?? null;
  }

  initialsOf(): string {
    return initials(this.display_name || this.profile?.display_name);
  }

  completenessPct(): number {
    if (!this.profile) {
      return 20;
    }
    const checks = [
      Boolean(this.profile.display_name),
      Boolean(this.profile.category),
      Boolean(this.profile.description),
      Boolean(this.profile.photo_url),
      Boolean(this.profile.cip_photo_url),
      Boolean(this.profile.contact_phone),
      Boolean(this.profile.years_of_experience),
      Boolean(this.profile.specialties?.length),
      Boolean(this.profile.completeness?.has_active_service),
      Boolean(this.profile.completeness?.has_primary_location),
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }

  remainingCount(): number {
    return Math.max(0, 10 - Math.round((this.completenessPct() / 100) * 10));
  }

  verificationLabel(): string {
    const map: Record<string, string> = {
      pending: 'En attente',
      verified: 'Vérifié',
      rejected: 'Refusé',
      suspended: 'Suspendu',
    };
    return map[this.profile?.verification_status ?? ''] ?? 'Incomplet';
  }

  cityLabel(): string {
    const loc = this.profile?.locations?.find((l) => l.is_primary) ?? this.profile?.locations?.[0];
    return loc ? [loc.city, loc.district].filter(Boolean).join(', ') : '';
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
    if (this.category_id) {
      fields['category_id'] = this.category_id;
    }
    this.loading = true;
    const req = this.profile
      ? this.api.updateProfile(fields, this.photo, this.cipPhoto)
      : this.api.createProfile({ ...fields, category_id: this.category_id as number }, this.photo, this.cipPhoto);
    req.subscribe({
      next: (res) => {
        this.loading = false;
        this.profile = res.profile;
        this.photo = null;
        this.cipPhoto = null;
        this.photoPreview = res.profile.photo_url;
        this.cipPreview = res.profile.cip_photo_url ?? null;
        this.saved = 'Profil enregistré.';
      },
      error: (err) => {
        this.loading = false;
        this.error = apiError(err);
      },
    });
  }
}
