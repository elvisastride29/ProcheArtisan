import { Component } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-client-settings-page',
  templateUrl: './templates/settings-live.html',
})
export class ClientSettingsPageComponent {
  constructor(readonly auth: AuthService) {}
}
