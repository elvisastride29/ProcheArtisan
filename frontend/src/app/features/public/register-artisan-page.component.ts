import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, concatMap, from, of, throwError } from 'rxjs';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { PublicApiService } from '../../core/api/public-api.service';
import { AuthService } from '../../core/auth/auth.service';
import { Category, Service } from '../../core/models';
import { BrandLogoComponent } from '../../shared/brand-logo.component';
import { GoogleAuthButtonComponent } from '../../shared/google-auth-button.component';

@Component({
  selector: 'app-register-artisan-page',
  imports: [ReactiveFormsModule, FormsModule, RouterLink, BrandLogoComponent, GoogleAuthButtonComponent],
  templateUrl: './templates/registerArtisan.html',
})
export class RegisterArtisanPageComponent implements OnInit {
  step = 1;
  maxReached = 1;
  done = false;
  error = '';
  loading = false;
  showPassword = false;
  showConfirm = false;
  categories: Category[] = [];
  catalogServices: Service[] = [];
  selectedServiceIds = new Set<number>();
  customService = '';
  customServices: string[] = [];
  photo: File | null = null;
  photoPreview: string | null = null;
  readonly cities = ['Cotonou', 'Abomey-Calavi', 'Porto-Novo', 'Ouidah', 'Parakou'];
  readonly districtsByCity: Record<string, string[]> = {
    Cotonou: ['Haie Vive', 'Akpakpa', 'Cadjèhoun', 'Fidjrossè'],
    'Abomey-Calavi': ['Centre', 'Arconville'],
    'Porto-Novo': ['Centre', 'Djègan Daho'],
    Ouidah: ['Centre', 'Pahou'],
    Parakou: ['Centre', 'Titirou'],
  };
  selectedDistricts = new Set<string>();
  readonly account;
  readonly activity;
  readonly zone;

  constructor(
    fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly publicApi: PublicApiService,
    private readonly artisanApi: ArtisanApiService,
    private readonly router: Router,
  ) {
    this.account = fb.nonNullable.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\d\s]{8,14}$/)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required],
    });
    this.activity = fb.group({
      display_name: ['', Validators.required],
      category_id: [null as number | null, [Validators.required]],
      years_of_experience: [5, Validators.required],
      description: ['', [Validators.required, Validators.minLength(20)]],
    });
    this.zone = fb.nonNullable.group({
      city: ['Cotonou', Validators.required],
      can_travel: ['yes'],
      accepted: [false, Validators.requiredTrue],
    });
  }

  ngOnInit(): void {
    this.publicApi.categories().subscribe({
      next: (cats) => {
        this.categories = cats;
        if (cats[0] && !this.activity.controls.category_id.value) {
          this.activity.controls.category_id.setValue(cats[0].id);
          this.loadServices(cats[0].id);
        }
      },
      error: () => (this.error = 'Catalogue indisponible. Réessayez plus tard.'),
    });
  }

  districts(): string[] {
    return this.districtsByCity[this.zone.controls.city.value] ?? [];
  }

  districtList(): string[] {
    return [...this.selectedDistricts];
  }

  onCategoryChange(): void {
    this.selectedServiceIds = new Set();
    this.loadServices(this.activity.controls.category_id.value);
  }

  loadServices(categoryId: number | null): void {
    if (!categoryId) {
      this.catalogServices = [];
      return;
    }
    this.publicApi.services(categoryId).subscribe({
      next: (services) => (this.catalogServices = services),
      error: () => (this.catalogServices = []),
    });
  }

  toggleService(id: number): void {
    const next = new Set(this.selectedServiceIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    this.selectedServiceIds = next;
  }

  addCustomService(): void {
    const name = this.customService.trim();
    if (!name || this.customServices.includes(name)) {
      return;
    }
    this.customServices = [...this.customServices, name];
    this.customService = '';
  }

  removeCustomService(name: string): void {
    this.customServices = this.customServices.filter((item) => item !== name);
  }

  toggleDistrict(name: string): void {
    const next = new Set(this.selectedDistricts);
    if (next.has(name)) {
      next.delete(name);
    } else {
      next.add(name);
    }
    this.selectedDistricts = next;
  }

  onCityChange(): void {
    this.selectedDistricts = new Set();
  }

  onPhoto(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0] ?? null;
    this.photo = file;
    if (this.photoPreview) {
      URL.revokeObjectURL(this.photoPreview);
    }
    this.photoPreview = file ? URL.createObjectURL(file) : null;
  }

  clearPhoto(): void {
    this.photo = null;
    if (this.photoPreview) {
      URL.revokeObjectURL(this.photoPreview);
    }
    this.photoPreview = null;
  }

  passwordStrength(): number {
    const value = this.account.controls.password.value;
    let score = 0;
    if (value.length >= 8) {
      score += 1;
    }
    if (/[A-Za-z]/.test(value) && /\d/.test(value)) {
      score += 1;
    }
    if (value.length >= 12 || /[^A-Za-z0-9]/.test(value)) {
      score += 1;
    }
    return score;
  }

  strengthLabel(): string {
    return ['8 car. min', 'Faible', 'Correct', 'Fort'][this.passwordStrength()] ?? '8 car. min';
  }

  barClass(index: number): string {
    const score = this.passwordStrength();
    if (score < index) {
      return 'h-1 flex-1 rounded-full bg-surface-container-highest';
    }
    if (score === 1) {
      return 'h-1 flex-1 rounded-full bg-red-400';
    }
    if (score === 2) {
      return 'h-1 flex-1 rounded-full bg-amber-400';
    }
    return 'h-1 flex-1 rounded-full bg-primary';
  }

  passwordsMatch(): boolean {
    const { password, password_confirmation } = this.account.getRawValue();
    return password.length > 0 && password === password_confirmation;
  }

  goToStep(step: number): void {
    if (step < 1 || step > 5 || step > this.maxReached) {
      return;
    }
    this.error = '';
    this.step = step;
  }

  nextFromAccount(): void {
    this.account.markAllAsTouched();
    const digits = this.account.controls.phone.value.replace(/\D/g, '');
    if (this.account.invalid || !this.passwordsMatch() || digits.length !== 8) {
      this.error =
        'Complétez l’étape 1 : e-mail valide, téléphone WhatsApp à 8 chiffres et mots de passe identiques (8 caractères min.).';
      return;
    }
    this.error = '';
    this.unlock(2);
  }

  nextFromActivity(): void {
    this.activity.markAllAsTouched();
    if (this.activity.invalid) {
      this.error = 'Indiquez le nom professionnel, le métier, l’expérience et une description d’au moins 20 caractères.';
      return;
    }
    this.error = '';
    this.unlock(3);
  }

  nextFromServices(): void {
    if (this.selectedServiceIds.size < 1 && this.customServices.length < 1) {
      this.error = 'Sélectionnez au moins un service du catalogue, ou ajoutez un service personnalisé.';
      return;
    }
    this.error = '';
    this.unlock(4);
  }

  nextFromZone(): void {
    if (!this.zone.controls.city.value) {
      this.error = 'Choisissez votre ville principale.';
      return;
    }
    this.error = '';
    this.unlock(5);
  }

  submit(): void {
    if (this.zone.controls.accepted.invalid) {
      this.error = 'Veuillez accepter les conditions d’utilisation.';
      return;
    }
    const categoryId = Number(this.activity.controls.category_id.value);
    if (!categoryId) {
      this.error = 'Choisissez un métier à l’étape 2.';
      return;
    }
    this.loading = true;
    this.error = '';
    const account = this.account.getRawValue();
    const activity = this.activity.getRawValue();
    const ignoreConflict = (err: { status?: number }) =>
      err.status === 409 ? of(null) : throwError(() => err);
    this.auth
      .registerArtisan({
        first_name: account.first_name,
        last_name: account.last_name,
        email: account.email,
        phone: this.formatPhone(account.phone),
        password: account.password,
        password_confirmation: account.password_confirmation,
      })
      .pipe(
        concatMap(() =>
          this.artisanApi
            .createProfile(
              {
                category_id: categoryId,
                display_name: String(activity.display_name ?? ''),
                description: String(activity.description ?? ''),
                years_of_experience: Number(activity.years_of_experience ?? 0),
                specialties: this.customServices,
                contact_phone: this.formatPhone(account.phone),
              },
              this.photo,
            )
            .pipe(catchError(ignoreConflict)),
        ),
        concatMap(() => {
          const ids = [...this.selectedServiceIds];
          if (!ids.length) {
            return of(null);
          }
          return from(ids).pipe(concatMap((id) => this.artisanApi.addService(id).pipe(catchError(ignoreConflict))));
        }),
        concatMap(() => {
          const city = this.zone.controls.city.value;
          const districts = [...this.selectedDistricts];
          const locations =
            districts.length > 0
              ? districts.map((district, index) => ({
                  city,
                  district,
                  is_primary: index === 0,
                }))
              : [{ city, district: null as string | null, is_primary: true }];
          return from(locations).pipe(
            concatMap((payload) => this.artisanApi.addLocation(payload).pipe(catchError(ignoreConflict))),
          );
        }),
      )
      .subscribe({
        next: () => {
          this.loading = false;
          this.done = true;
        },
        error: (err) => {
          this.loading = false;
          const errors = err.error?.errors;
          this.error = errors
            ? (Object.values(errors).flat() as string[]).join(' ')
            : (err.error?.message ?? 'Inscription impossible.');
          if (this.auth.isLoggedIn()) {
            this.error += ' Votre compte existe : terminez le profil depuis l’espace artisan.';
          }
        },
      });
  }

  categoryName(): string {
    const id = this.activity.controls.category_id.value;
    return this.categories.find((c) => c.id === id)?.name ?? '';
  }

  experienceLabel(): string {
    const value = Number(this.activity.controls.years_of_experience.value);
    if (value <= 3) {
      return '1 à 3 ans';
    }
    if (value <= 7) {
      return '4 à 7 ans';
    }
    if (value <= 12) {
      return '10 ans';
    }
    return 'Plus de 15 ans';
  }

  selectedServiceNames(): string {
    return this.catalogServices
      .filter((s) => this.selectedServiceIds.has(s.id))
      .map((s) => s.name)
      .join(', ');
  }

  goDashboard(): void {
    void this.router.navigateByUrl('/artisan/dashboard');
  }

  stepClass(index: number): string {
    const base = 'step-pill flex items-center gap-xs p-xs md:p-sm rounded-lg text-left transition-all';
    if (this.step === index) {
      return `${base} bg-surface-container-low`;
    }
    if (index <= this.maxReached) {
      return `${base} bg-surface-container-low hover:bg-surface-container cursor-pointer`;
    }
    return `${base} bg-surface-container-lowest opacity-70`;
  }

  private unlock(step: number): void {
    this.maxReached = Math.max(this.maxReached, step);
    this.step = step;
  }

  private formatPhone(raw: string): string {
    const digits = raw.replace(/\D/g, '');
    if (!digits) {
      return '';
    }
    if (digits.startsWith('229')) {
      return `+${digits}`;
    }
    return `+229${digits}`;
  }
}
