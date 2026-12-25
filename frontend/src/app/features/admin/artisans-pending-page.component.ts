import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ArtisansListBase } from './artisans-page.component';

@Component({
  selector: 'app-admin-artisans-pending-page',
  imports: [RouterLink, FormsModule, DatePipe],
  templateUrl: './templates/artisansPending.html',
})
export class AdminArtisansPendingPageComponent extends ArtisansListBase {
  constructor(api: AdminApiService, route: ActivatedRoute) {
    super(api, route);
  }
}
