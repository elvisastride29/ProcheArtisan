import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandLogoComponent } from '../../shared/brand-logo.component';

@Component({
  selector: 'app-register-choice-page',
  imports: [RouterLink, BrandLogoComponent],
  templateUrl: './templates/registerChoice.html',
})
export class RegisterChoicePageComponent {}
