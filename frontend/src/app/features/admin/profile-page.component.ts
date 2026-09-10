import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-admin-profile-page',
  imports: [RouterLink],
  templateUrl: './templates/profile-live.html',
})
export class AdminProfilePageComponent {
  constructor(readonly auth: AuthService) {}
}
