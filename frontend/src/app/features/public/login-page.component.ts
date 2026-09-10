import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './templates/login.html',
})
export class LoginPageComponent {
  tab: 'client' | 'artisan' = 'client';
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
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  tabClass(which: 'client' | 'artisan'): string {
    const base = 'flex items-center justify-center gap-2 py-2.5 px-3 rounded-md font-label-md text-label-md transition-all duration-200';
    return this.tab === which
      ? `${base} bg-surface-container-lowest text-primary shadow-sm`
      : `${base} text-secondary hover:text-on-surface`;
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }
    this.loading = true;
    this.error = '';
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: (res) => {
        void this.router.navigateByUrl(this.auth.homeForRole(res.user.role));
      },
      error: (err) => {
        this.loading = false;
        this.error =
          err.error?.errors?.email?.[0] ??
          err.error?.errors?.password?.[0] ??
          err.error?.message ??
          'Identifiants incorrects.';
      },
    });
  }
}
