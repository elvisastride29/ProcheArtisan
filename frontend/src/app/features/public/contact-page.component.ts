import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PublicApiService } from '../../core/api/public-api.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact-page',
  imports: [RouterLink, ReactiveFormsModule, RevealDirective],
  templateUrl: './templates/contact.html',
})
export class ContactPageComponent implements OnInit {
  sent = false;
  sending = false;
  error = '';
  contactEmail = '';
  readonly form;

  constructor(
    fb: FormBuilder,
    private readonly api: PublicApiService,
  ) {
    this.form = fb.nonNullable.group({
      name: ['', [Validators.required, Validators.maxLength(120)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(4000)]],
    });
  }

  ngOnInit(): void {
    this.api.publicSettings().subscribe({
      next: (res) => {
        const email = res.settings?.['platform.contact_email'];
        this.contactEmail = typeof email === 'string' ? email : '';
      },
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Complétez tous les champs (message de 20 caractères minimum).';
      return;
    }

    this.sending = true;
    this.error = '';
    this.api.sendContact(this.form.getRawValue()).subscribe({
      next: () => {
        this.sending = false;
        this.sent = true;
        this.form.reset({ name: '', email: '', subject: '', message: '' });
      },
      error: (err) => {
        this.sending = false;
        this.error = err.error?.message ?? 'L’envoi a échoué. Réessayez dans un instant.';
      },
    });
  }

  sendAnother(): void {
    this.sent = false;
    this.error = '';
  }
}
