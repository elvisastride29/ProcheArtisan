import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-become-artisan-page',
  imports: [RouterLink, RevealDirective],
  templateUrl: './templates/become.html',
})
export class BecomeArtisanPageComponent {}

@Component({
  selector: 'app-how-it-works-page',
  imports: [RouterLink, RevealDirective],
  templateUrl: './templates/how.html',
})
export class HowItWorksPageComponent {
  openFaq = 1;

  toggleFaq(index: number): void {
    this.openFaq = this.openFaq === index ? 0 : index;
  }
}

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, RevealDirective],
  templateUrl: './templates/about.html',
})
export class AboutPageComponent {}
