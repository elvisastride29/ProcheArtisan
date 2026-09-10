import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PublicArtisan } from '../../core/models';
import { PublicApiService } from '../../core/api/public-api.service';

@Component({
  selector: 'app-client-artisan-page',
  imports: [RouterLink],
  templateUrl: './templates/artisan-live.html',
})
export class ClientArtisanPageComponent implements OnInit {
  artisan: PublicArtisan | null = null;
  error = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly api: PublicApiService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.artisan(id).subscribe({
      next: (res) => (this.artisan = res.artisan),
      error: (err) => (this.error = err.error?.message ?? 'Artisan introuvable.'),
    });
  }

  ask(): void {
    if (!this.artisan) {
      return;
    }
    void this.router.navigate(['/client/requests/new'], { queryParams: { artisan: this.artisan.id } });
  }
}
