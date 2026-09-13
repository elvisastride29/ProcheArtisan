import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ArtisanProfile } from '../../core/models';
import { apiError, initials } from './artisan-ui';

@Component({
  selector: 'app-artisan-account-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/account.html',
})
export class ArtisanAccountPageComponent implements OnInit {
  first_name = '';
  last_name = '';
  phone = '';
  profile: ArtisanProfile | null = null;
  photo: File | null = null;
  photoPreview: string | null = null;
  error = '';
  saved = '';
  deleteHint = '';

  constructor(
    readonly auth: AuthService,
    private readonly api: ArtisanApiService,
  ) {}

  ngOnInit(): void {
    const u = this.auth.user();
    this.first_name = u?.first_name ?? '';
    this.last_name = u?.last_name ?? '';
    this.phone = u?.phone ?? '';
    this.api.profile().subscribe({
      next: (res) => {
        this.profile = res.profile;
        this.photoPreview = res.profile?.photo_url ?? null;
      },
    });
  }

  initialsOf(): string {
    const u = this.auth.user();
    return u ? initials(`${u.first_name} ${u.last_name}`) : 'A';
  }

  onPhoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.photo = input.files?.[0] ?? null;
    if (this.photo) {
      this.photoPreview = URL.createObjectURL(this.photo);
    }
  }

  clearPhoto(): void {
    this.photo = null;
    this.photoPreview = this.profile?.photo_url ?? null;
  }

  logout(): void {
    this.auth.logout();
  }

  requestDelete(): void {
    this.deleteHint =
      'La suppression de compte n’est pas disponible ici. Contactez le support ProcheArtisan pour en faire la demande.';
  }

  save(): void {
    this.error = '';
    this.saved = '';
    this.auth
      .updateMe({
        first_name: this.first_name,
        last_name: this.last_name,
        phone: this.phone || null,
      })
      .subscribe({
        next: () => {
          if (this.photo) {
            this.api
              .updateProfile(
                {
                  display_name: this.profile?.display_name ?? `${this.first_name} ${this.last_name}`.trim(),
                },
                this.photo,
              )
              .subscribe({
                next: (res) => {
                  this.profile = res.profile;
                  this.photo = null;
                  this.photoPreview = res.profile.photo_url;
                  this.saved = 'Compte mis à jour.';
                },
                error: (err) => (this.error = apiError(err)),
              });
            return;
          }
          this.saved = 'Compte mis à jour.';
        },
        error: (err) => (this.error = apiError(err)),
      });
  }
}
