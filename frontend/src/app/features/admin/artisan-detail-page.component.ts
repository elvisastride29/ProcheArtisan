import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { AdminArtisan } from '../../core/models';
import { apiError, verificationLabel } from './admin-ui';

@Component({
  selector: 'app-admin-artisan-detail-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './templates/artisan-detail-live.html',
})
export class AdminArtisanDetailPageComponent implements OnInit {
  item: AdminArtisan | null = null;
  error = '';
  reason = '';

  constructor(
    private readonly api: AdminApiService,
    private readonly route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.artisan(id).subscribe({
      next: (res) => (this.item = res.artisan),
      error: (err) => (this.error = apiError(err)),
    });
  }

  label(status: string): string {
    return verificationLabel(status);
  }

  run(action: 'verify' | 'reject' | 'suspend' | 'reopen' | 'restore'): void {
    if (!this.item) {
      return;
    }
    const id = this.item.id;
    const req =
      action === 'verify'
        ? this.api.verifyArtisan(id)
        : action === 'reject'
          ? this.api.rejectArtisan(id, this.reason)
          : action === 'suspend'
            ? this.api.suspendArtisan(id)
            : action === 'reopen'
              ? this.api.reopenArtisan(id)
              : this.api.restoreArtisan(id);
    req.subscribe({
      next: (res) => {
        this.item = res.artisan;
        this.error = '';
      },
      error: (err) => (this.error = apiError(err)),
    });
  }
}
