import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PublicArtisan } from '../../core/models';
import { PublicApiService } from '../../core/api/public-api.service';
import { ClientApiService } from '../../core/api/client-api.service';

@Component({
  selector: 'app-client-new-request-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './templates/new-request-live.html',
})
export class ClientNewRequestPageComponent implements OnInit {
  artisan: PublicArtisan | null = null;
  error = '';
  loading = false;
  readonly form;

  constructor(
    fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly publicApi: PublicApiService,
    private readonly clientApi: ClientApiService,
  ) {
    this.form = fb.nonNullable.group({
      service_id: ['', Validators.required],
      title: ['', Validators.required],
      description: ['', Validators.required],
      city: ['', Validators.required],
      district: [''],
      preferred_date: [''],
      preferred_time: [''],
    });
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.queryParamMap.get('artisan'));
    if (!id) {
      this.error = 'Choisissez un artisan avant d’envoyer une demande.';
      return;
    }
    this.publicApi.artisan(id).subscribe({
      next: (res) => {
        this.artisan = res.artisan;
        const city = res.artisan.primary_location?.city ?? '';
        this.form.patchValue({ city, district: res.artisan.primary_location?.district ?? '' });
        const first = res.artisan.services?.find((s) => s.is_active)?.service?.id;
        if (first) {
          this.form.patchValue({ service_id: String(first) });
        }
      },
      error: () => (this.error = 'Artisan introuvable.'),
    });
  }

  submit(): void {
    if (!this.artisan || this.form.invalid) {
      this.error = 'Complétez les champs obligatoires.';
      return;
    }
    this.loading = true;
    this.error = '';
    const v = this.form.getRawValue();
    const serviceName =
      this.artisan.services?.find((s) => String(s.service.id) === v.service_id)?.service.name ?? v.title;
    this.clientApi
      .createRequest({
        artisan_profile_id: this.artisan.id,
        service_id: Number(v.service_id),
        title: v.title || serviceName,
        description: v.description,
        city: v.city,
        district: v.district,
        preferred_date: v.preferred_date,
        preferred_time: v.preferred_time,
      })
      .subscribe({
        next: (res) => void this.router.navigate(['/client/requests', res.request.id]),
        error: (err) => {
          this.loading = false;
          const errors = err.error?.errors;
          this.error = errors
            ? (Object.values(errors).flat() as string[]).join(' ')
            : (err.error?.message ?? 'Envoi impossible.');
        },
      });
  }
}
