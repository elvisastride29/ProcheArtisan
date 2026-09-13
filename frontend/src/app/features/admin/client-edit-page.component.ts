import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { User } from '../../core/models';
import { apiError, initials } from './admin-ui';

@Component({
  selector: 'app-admin-client-edit-page',
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './templates/clientEdit.html',
})
export class AdminClientEditPageComponent implements OnInit {
  item: User | null = null;
  first_name = '';
  last_name = '';
  phone = '';
  account_status: 'active' | 'suspended' = 'active';
  error = '';
  saved = false;

  constructor(
    private readonly api: AdminApiService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.client(id).subscribe({
      next: (res) => {
        this.item = res.client;
        this.first_name = res.client.first_name;
        this.last_name = res.client.last_name;
        this.phone = res.client.phone ?? '';
        this.account_status = res.client.account_status;
      },
      error: (err) => (this.error = apiError(err)),
    });
  }

  initialsOf(): string {
    return this.item ? initials(this.item.first_name, this.item.last_name) : '—';
  }

  save(): void {
    if (!this.item) {
      return;
    }
    this.api
      .updateClient(this.item.id, {
        first_name: this.first_name,
        last_name: this.last_name,
        phone: this.phone || null,
        account_status: this.account_status,
      })
      .subscribe({
        next: () => {
          this.saved = true;
          this.error = '';
          void this.router.navigate(['/admin/clients', this.item!.id]);
        },
        error: (err) => (this.error = apiError(err)),
      });
  }
}
