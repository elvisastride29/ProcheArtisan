import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-become-artisan-page',
  imports: [RouterLink],
  templateUrl: './templates/become.html',
})
export class BecomeArtisanPageComponent {}

@Component({
  selector: 'app-how-it-works-page',
  imports: [RouterLink],
  templateUrl: './templates/how.html',
})
export class HowItWorksPageComponent {}

@Component({
  selector: 'app-about-page',
  imports: [RouterLink],
  templateUrl: './templates/about.html',
})
export class AboutPageComponent {}

@Component({
  selector: 'app-contact-page',
  imports: [RouterLink],
  templateUrl: './templates/contact.html',
})
export class ContactPageComponent {}
