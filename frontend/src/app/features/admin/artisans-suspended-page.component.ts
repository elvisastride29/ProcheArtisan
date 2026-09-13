import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { ArtisansListBase } from './artisans-page.component';

@Component({
  selector: 'app-admin-artisans-suspended-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './templates/artisansSuspended.html',
})
export class AdminArtisansSuspendedPageComponent extends ArtisansListBase {
  constructor(api: AdminApiService, route: ActivatedRoute) {
    super(api, route);
  }
}
