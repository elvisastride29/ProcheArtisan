import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { BrandLogoComponent } from '../../shared/brand-logo.component';

@Component({
  selector: 'app-reset-password-page',
  imports: [ReactiveFormsModule, RouterLink, BrandLogoComponent],
  templateUrl: './templates/reset-password.html',
})
export class ResetPasswordPageComponent implements OnInit {
  view: 'form' | 'success' | 'expired' = 'form';
  loading = false;
  error = '';
  showPassword = false;
  showConfirm = false;
  token = '';
  email = '';
  readonly form;

  constructor(
    fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly auth: AuthService,
  ) {
    this.form = fb.nonNullable.group({
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token') ?? '';
    this.email = this.route.snapshot.queryParamMap.get('email') ?? '';
    if (!this.token || !this.email) {
      this.view = 'expired';
      return;
    }
    this.auth.validateResetToken(this.email, this.token).subscribe({
      next: (res) => {
        if (!res.valid) {
          this.view = 'expired';
        }
      },
      error: () => (this.view = 'expired'),
    });
  }

  strength(): number {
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
    const map = ['8 car. min', 'Faible', 'Correct', 'Fort'];
    return map[this.strength()] ?? '8 car. min';
  }

  barClass(index: number): string {
    const score = this.strength();
    if (score < index) {
      return 'h-1 flex-1 rounded-full bg-slate-200';
    }
    if (score === 1) {
      return 'h-1 flex-1 rounded-full bg-red-400';
    }
    if (score === 2) {
      return 'h-1 flex-1 rounded-full bg-amber-400';
    }
    return 'h-1 flex-1 rounded-full bg-emerald-500';
  }

  passwordsMatch(): boolean {
    const { password, password_confirmation } = this.form.getRawValue();
    return password.length > 0 && password === password_confirmation;
  }

  submit(): void {
    if (this.form.invalid || !this.passwordsMatch()) {
      this.error = 'Vérifiez le mot de passe et sa confirmation.';
      return;
    }
    this.loading = true;
    this.error = '';
    const { password, password_confirmation } = this.form.getRawValue();
    this.auth
      .resetPassword({
        email: this.email,
        token: this.token,
        password,
        password_confirmation,
      })
      .subscribe({
        next: () => {
          this.loading = false;
          this.view = 'success';
        },
        error: (err) => {
          this.loading = false;
          const errors = err.error?.errors ?? {};
          if (errors.token) {
            this.view = 'expired';
            return;
          }
          this.error =
            errors.password?.[0] ??
            errors.email?.[0] ??
            err.error?.message ??
            'Réinitialisation impossible.';
        },
      });
  }
}
