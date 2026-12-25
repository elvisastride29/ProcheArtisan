import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Category, ClientServiceRequest, PublicArtisan, Service } from '../../core/models';
import { PublicApiService } from '../../core/api/public-api.service';
import { ClientApiService } from '../../core/api/client-api.service';
import { VoiceRecorderComponent } from '../../shared/voice-recorder.component';
import { apiError } from './client-ui';

@Component({
  selector: 'app-client-new-request-page',
  imports: [ReactiveFormsModule, RouterLink, VoiceRecorderComponent],
  templateUrl: './templates/newRequest.html',
})
export class ClientNewRequestPageComponent implements OnInit, OnDestroy {
  artisan: PublicArtisan | null = null;
  categories: Category[] = [];
  services: Service[] = [];
  created: ClientServiceRequest | null = null;
  error = '';
  loading = false;
  catalogLoading = false;
  artisanLoading = false;
  voiceFile: File | null = null;
  photos: File[] = [];
  previews: { name: string; url: string }[] = [];
  readonly form;

  constructor(
    fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly publicApi: PublicApiService,
    private readonly clientApi: ClientApiService,
  ) {
    this.form = fb.nonNullable.group({
      category_id: [''],
      service_id: ['', Validators.required],
      title: ['', Validators.required],
      description: [''],
      city: ['', Validators.required],
      district: [''],
      preferred_date: [''],
      preferred_time: [''],
    });
  }

  get isDirect(): boolean {
    return !!this.artisan;
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.queryParamMap.get('artisan'));
    if (id) {
      this.artisanLoading = true;
      this.publicApi.artisan(id).subscribe({
        next: (res) => {
          this.artisan = res.artisan;
          this.artisanLoading = false;
          const city = res.artisan.primary_location?.city ?? '';
          this.form.patchValue({ city, district: res.artisan.primary_location?.district ?? '' });
          const first = res.artisan.services?.find((s) => s.is_active)?.service?.id;
          if (first) {
            this.form.patchValue({ service_id: String(first) });
          }
        },
        error: () => {
          this.artisanLoading = false;
          this.error = 'Artisan introuvable.';
        },
      });
      return;
    }

    this.catalogLoading = true;
    this.publicApi.categories().subscribe({
      next: (categories) => {
        this.categories = categories.filter((c) => c.is_active !== false);
        this.catalogLoading = false;
      },
      error: () => {
        this.catalogLoading = false;
        this.error = 'Impossible de charger les métiers.';
      },
    });
  }

  ngOnDestroy(): void {
    this.previews.forEach((item) => URL.revokeObjectURL(item.url));
  }

  onCategoryChange(): void {
    const categoryId = Number(this.form.controls.category_id.value);
    this.services = [];
    this.form.patchValue({ service_id: '' });
    if (!categoryId) {
      return;
    }
    this.publicApi.services(categoryId).subscribe({
      next: (services) => (this.services = services.filter((s) => s.is_active)),
      error: () => (this.error = 'Impossible de charger les services de ce métier.'),
    });
  }

  onVoice(file: File | null): void {
    this.voiceFile = file;
  }

  onPhotos(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    input.value = '';
    this.photos = [...this.photos, ...files].slice(0, 5);
    this.syncPreviews();
  }

  removePhoto(name: string): void {
    this.photos = this.photos.filter((file) => file.name !== name);
    this.syncPreviews();
  }

  private syncPreviews(): void {
    this.previews.forEach((item) => URL.revokeObjectURL(item.url));
    this.previews = this.photos.map((file) => ({ name: file.name, url: URL.createObjectURL(file) }));
  }

  selectedServiceName(): string {
    const id = this.form.controls.service_id.value;
    if (this.artisan) {
      return (
        this.artisan.services?.find((s) => String(s.service.id) === String(id))?.service.name ?? '—'
      );
    }
    return this.services.find((s) => String(s.id) === String(id))?.name ?? '—';
  }

  selectedCategoryName(): string {
    if (this.artisan) {
      return this.artisan.category?.name ?? '—';
    }
    const id = this.form.controls.category_id.value;
    return this.categories.find((c) => String(c.id) === String(id))?.name ?? '—';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Complétez les champs obligatoires.';
      return;
    }
    const v = this.form.getRawValue();
    if (!v.description.trim() && !this.voiceFile) {
      this.error = 'Ajoutez une description écrite, un message vocal, ou les deux.';
      return;
    }
    if (!this.isDirect && !v.description.trim()) {
      this.error = 'Décrivez votre besoin pour publier une demande ouverte.';
      return;
    }
    this.loading = true;
    this.error = '';
    this.clientApi
      .createRequest({
        artisan_profile_id: this.artisan?.id,
        service_id: Number(v.service_id),
        title: v.title.trim(),
        description: v.description,
        city: v.city,
        district: v.district,
        preferred_date: v.preferred_date,
        preferred_time: v.preferred_time,
        voice: this.voiceFile,
        photos: this.photos,
      })
      .subscribe({
        next: (res) => {
          this.loading = false;
          this.created = res.request;
        },
        error: (err) => {
          this.loading = false;
          this.error = apiError(err);
        },
      });
  }

  resetForm(): void {
    this.created = null;
    this.photos = [];
    this.syncPreviews();
    this.voiceFile = null;
    this.form.reset({
      category_id: '',
      service_id: '',
      title: '',
      description: '',
      city: '',
      district: '',
      preferred_date: '',
      preferred_time: '',
    });
  }
}
