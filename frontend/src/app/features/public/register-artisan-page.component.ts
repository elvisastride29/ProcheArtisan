import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-register-artisan-page',
  imports: [ReactiveFormsModule],
  templateUrl: './templates/registerArtisan.html',
})
export class RegisterArtisanPageComponent {
  step = 1;
  error = '';
  loading = false;
  readonly form;

  constructor(
    fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {
    this.form = fb.nonNullable.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required],
    });
  }

  goToStep(step: number): void {
    this.step = step;
  }

  submitAccount(): void {
    if (this.form.invalid) {
      this.error = 'Complétez les champs obligatoires de l’étape 1.';
      this.step = 1;
      return;
    }
    this.loading = true;
    this.error = '';
    this.auth.registerArtisan(this.form.getRawValue()).subscribe({
      next: (res) => void this.router.navigateByUrl(this.auth.homeForRole(res.user.role)),
      error: (err) => {
        this.loading = false;
        this.step = 1;
        const errors = err.error?.errors;
        this.error = errors
          ? (Object.values(errors).flat() as string[]).join(' ')
          : (err.error?.message ?? 'Inscription impossible.');
      },
    });
  }
}
