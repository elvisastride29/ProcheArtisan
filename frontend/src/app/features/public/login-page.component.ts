import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { BrandLogoComponent } from '../../shared/brand-logo.component';
import { GoogleAuthButtonComponent } from '../../shared/google-auth-button.component';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink, BrandLogoComponent, GoogleAuthButtonComponent],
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
    private readonly route: ActivatedRoute,
  ) {
    this.form = fb.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
    const tab = this.route.snapshot.queryParamMap.get('tab');
    if (tab === 'artisan' || tab === 'client') {
      this.tab = tab;
    }
  }

  tabClass(which: 'client' | 'artisan'): string {
    const base = 'flex items-center justify-center gap-2 py-2.5 px-3 rounded-md font-label-md text-label-md transition-all duration-200';
    return this.tab === which
      ? `${base} bg-white text-primary shadow-sm font-semibold`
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
        void this.router.navigateByUrl(this.afterLoginUrl(res.user.role));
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

  private afterLoginUrl(role: string): string {
    const redirect = this.route.snapshot.queryParamMap.get('redirect') || '';
    if (role === 'artisan' && this.isSafeInternalPath(redirect, '/artisan/')) {
      return redirect;
    }
    if (role === 'client' && this.isSafeInternalPath(redirect, '/client/')) {
      return redirect;
    }
    if (role === 'admin' && this.isSafeInternalPath(redirect, '/admin/')) {
      return redirect;
    }
    return this.auth.homeForRole(role as 'client' | 'artisan' | 'admin');
  }

  private isSafeInternalPath(path: string, prefix: string): boolean {
    return path.startsWith(prefix) && !path.includes('//') && !path.includes('\\');
  }
}
