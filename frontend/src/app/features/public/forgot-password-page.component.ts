import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { BrandLogoComponent } from '../../shared/brand-logo.component';

@Component({
  selector: 'app-forgot-password-page',
  imports: [ReactiveFormsModule, RouterLink, BrandLogoComponent],
  templateUrl: './templates/forgot-password.html',
})
export class ForgotPasswordPageComponent {
  sent = false;
  loading = false;
  error = '';
  emailSent = '';
  readonly form;

  constructor(
    fb: FormBuilder,
    private readonly auth: AuthService,
  ) {
    this.form = fb.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.error = 'Veuillez saisir une adresse e-mail valide.';
      return;
    }
    this.loading = true;
    this.error = '';
    const email = this.form.controls.email.value;
    this.auth.forgotPassword(email).subscribe({
      next: () => {
        this.loading = false;
        this.emailSent = email;
        this.sent = true;
      },
      error: (err) => {
        this.loading = false;
        this.error = err.status === 429
          ? 'Veuillez patienter une minute avant de renvoyer un e-mail.'
          : (err.error?.message ?? 'Envoi impossible. Réessayez.');
      },
    });
  }

  resend(): void {
    const email = this.emailSent || this.form.controls.email.value;
    if (!email) {
      this.sent = false;
      return;
    }
    this.loading = true;
    this.error = '';
    this.auth.forgotPassword(email).subscribe({
      next: () => {
        this.loading = false;
        this.emailSent = email;
        this.sent = true;
      },
      error: (err) => {
        this.loading = false;
        this.error = err.status === 429
          ? 'Veuillez patienter une minute avant de renvoyer un e-mail.'
          : (err.error?.message ?? 'Envoi impossible. Réessayez.');
      },
    });
  }

  editEmail(): void {
    this.sent = false;
    this.error = '';
  }
}
