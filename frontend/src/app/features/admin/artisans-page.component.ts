import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { AdminArtisan } from '../../core/models';
import { verificationLabel } from './admin-ui';

@Component({
  selector: 'app-admin-artisans-page',
  imports: [RouterLink],
  templateUrl: './templates/artisans-live.html',
})
export class AdminArtisansPageComponent implements OnInit {
  items: AdminArtisan[] = [];
  status = '';

  constructor(
    private readonly api: AdminApiService,
    private readonly route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.status = (data['status'] as string) || '';
      const req = this.status === 'pending' ? this.api.pendingArtisans() : this.api.artisans(this.status || undefined);
      req.subscribe({ next: (res) => (this.items = res.artisans) });
    });
  }

  title(): string {
    if (this.status === 'pending') {
      return 'Artisans en attente';
    }
    if (this.status === 'suspended') {
      return 'Artisans suspendus';
    }
    return 'Artisans';
  }

  label(status: string): string {
    return verificationLabel(status);
  }
}
