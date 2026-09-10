import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClientApiService } from '../../core/api/client-api.service';
import { ClientReview } from '../../core/models';

@Component({
  selector: 'app-client-reviews-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './templates/reviews-live.html',
})
export class ClientReviewsPageComponent implements OnInit {
  reviews: ClientReview[] = [];

  constructor(private readonly api: ClientApiService) {}

  ngOnInit(): void {
    this.api.reviews().subscribe({ next: (res) => (this.reviews = res.reviews) });
  }
}
