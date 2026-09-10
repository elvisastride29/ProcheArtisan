import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './templates/home.html',
})
export class HomePageComponent {
  q = '';
  city = '';

  constructor(private readonly router: Router) {}

  goSearch(): void {
    void this.router.navigate(['/search'], {
      queryParams: {
        q: this.q || null,
        city: this.city || null,
      },
    });
  }
}
