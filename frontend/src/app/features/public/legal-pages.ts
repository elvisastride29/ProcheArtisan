import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

/** Date affichée en tête des pages juridiques. Les textes se modifient dans templates/privacy.html et templates/terms.html. */
export const LEGAL_UPDATED_AT = '13 septembre 2026';

@Component({
  selector: 'app-privacy-page',
  imports: [RouterLink, RevealDirective],
  templateUrl: './templates/privacy.html',
})
export class PrivacyPageComponent {
  readonly updatedAt = LEGAL_UPDATED_AT;
}

@Component({
  selector: 'app-terms-page',
  imports: [RouterLink, RevealDirective],
  templateUrl: './templates/terms.html',
})
export class TermsPageComponent {
  readonly updatedAt = LEGAL_UPDATED_AT;
}
