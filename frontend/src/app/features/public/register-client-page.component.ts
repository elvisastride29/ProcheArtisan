import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-register-client-page',
  imports: [ReactiveFormsModule, RouterLink],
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

  submit(): void {
    if (this.form.invalid) {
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
