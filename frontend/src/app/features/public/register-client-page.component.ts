import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { BrandLogoComponent } from '../../shared/brand-logo.component';
import { GoogleAuthButtonComponent } from '../../shared/google-auth-button.component';

@Component({
  selector: 'app-register-client-page',
  imports: [ReactiveFormsModule, RouterLink, BrandLogoComponent, GoogleAuthButtonComponent],
  templateUrl: './templates/registerClient.html',
})
export class RegisterClientPageComponent {
  error = '';
  loading = false;
  showPassword = false;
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
      accepted: [false, Validators.requiredTrue],
    });
  }

  passwordsMatch(): boolean {
    const { password, password_confirmation } = this.form.getRawValue();
    return password.length > 0 && password === password_confirmation;
  }

  passwordStrength(): number {
    const value = this.form.controls.password.value;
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
      return 'h-full w-full bg-outline/40';
    }
    if (score === 1) {
      return 'h-full w-full bg-red-400';
    }
    if (score === 2) {
      return 'h-full w-full bg-amber-400';
    }
    return 'h-full w-full bg-primary';
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || !this.passwordsMatch()) {
      this.error = 'Complétez tous les champs obligatoires, avec deux mots de passe identiques (8 caractères min.).';
      return;
    }
    this.loading = true;
    this.error = '';
    const { accepted, ...payload } = this.form.getRawValue();
    this.auth.registerClient(payload).subscribe({
      next: (res) => void this.router.navigateByUrl(this.auth.homeForRole(res.user.role)),
      error: (err) => {
        this.loading = false;
        const errors = err.error?.errors;
        this.error = errors
          ? (Object.values(errors).flat() as string[]).join(' ')
          : (err.error?.message ?? 'Inscription impossible.');
      },
    });
  }
}
