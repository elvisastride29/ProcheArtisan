import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ArtisanApiService } from '../../core/api/artisan-api.service';
import { ClientReview } from '../../core/models';

@Component({
  selector: 'app-artisan-reviews-page',
  imports: [DatePipe],
  templateUrl: './templates/reviews-live.html',
})
export class ArtisanReviewsPageComponent implements OnInit {
  reviews: ClientReview[] = [];

  constructor(private readonly api: ArtisanApiService) {}

  ngOnInit(): void {
    this.api.reviews().subscribe({ next: (res) => (this.reviews = res.reviews) });
  }
}
