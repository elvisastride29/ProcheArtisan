import { Component } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-artisan-account-page',
  templateUrl: './templates/account-live.html',
})
export class ArtisanAccountPageComponent {
  constructor(readonly auth: AuthService) {}
}
