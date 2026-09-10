import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PublicArtisan } from '../../core/models';
import { PublicApiService } from '../../core/api/public-api.service';

@Component({
  selector: 'app-search-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './templates/search.html',
})
export class SearchPageComponent implements OnInit {
  q = '';
  city = '';
  artisans: PublicArtisan[] = [];
  total = 0;
  loaded = false;
  error = '';
  readonly placeholderPhoto =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAI-5cyhqk2pmZVD-sCutFXFFB_pKfAQuUDGAwwG4ELF1RcymFkL6Sw0RdCqdiwnBS4gwKcllpSwtp0Rf7QB4eoBhO6UXZko1xg-2ZLc4qw9X5YBsDvH7M7j8vKnSvro2yuJPRxeWlTXcYcKfiNZ1qGxhZ4DstXCPxy0pf3r1q_uS0qHEHsp9hYnq2YDhft1ugtRMSyJgqspO96oDT70SoKgSErDVqhBwXCIg7MnT5NqddnXpmPjtFo';

  constructor(
    private readonly api: PublicApiService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.q = params.get('q') ?? '';
      this.city = params.get('city') ?? '';
      this.search(false);
    });
  }

  search(updateUrl = true): void {
    if (updateUrl) {
      void this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { q: this.q || null, city: this.city || null },
        queryParamsHandling: 'merge',
      });
    }
    this.error = '';
    this.api.searchArtisans({ city: this.city }).subscribe({
      next: (res) => {
        this.artisans = res.artisans;
        this.total = res.meta?.total ?? res.artisans.length;
        this.loaded = true;
      },
      error: (err) => {
        this.error = err.error?.message ?? 'Recherche impossible.';
        this.loaded = true;
      },
    });
  }
}
