import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PublicArtisan } from '../../core/models';
import { PublicApiService } from '../../core/api/public-api.service';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-artisan-public-page',
  imports: [],
  templateUrl: './templates/artisan.html',
})
export class ArtisanPublicPageComponent implements OnInit {
  artisan: PublicArtisan | null = null;
  error = '';
  readonly placeholderPhoto =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDFm0qLRvTulKStMCUNWYixMix7YcWMMptZoQpP6JLvmlO3Iz92-rIf-QYT7tDXDAouBPaBUsrWDgE4Bywgugy3roqmo6oB02DWTcErMvw883b7UzHKoaP92HCCy5WMWasXqtI8ueOPKSn2DXc6WtkOwaylw0v3BxMGMnxfhhpRx_ROltG_r4gfhue0r06gIzgtvrZzLAwoF63lUGzGZqlebf4h-4vvNbeXRrML1to8mBnHnvywPGq_';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly api: PublicApiService,
    private readonly router: Router,
    readonly auth: AuthService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.artisan(id).subscribe({
      next: (res) => (this.artisan = res.artisan),
      error: (err) => (this.error = err.error?.message ?? 'Artisan introuvable.'),
    });
  }

  askService(): void {
    if (!this.artisan) {
      return;
    }
    if (this.auth.role() === 'client') {
      void this.router.navigate(['/client/requests/new'], {
        queryParams: { artisan: this.artisan.id },
      });
      return;
    }
    void this.router.navigate(['/login'], {
      queryParams: { tab: 'client', redirect: `/client/requests/new?artisan=${this.artisan.id}` },
    });
  }
}
