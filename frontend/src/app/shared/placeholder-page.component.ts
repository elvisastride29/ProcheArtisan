import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-placeholder-page',
  template: `
    <section class="card">
      <h1>{{ title }}</h1>
      <p>
        Branchez ici le HTML / le composant de votre page existante.
        Les appels Laravel se font via les services <code>core/auth</code> et <code>core/api</code>
        — jamais en imposant un <code>role</code> ou un <code>status</code> depuis Angular.
      </p>
    </section>
  `,
})
export class PlaceholderPageComponent {
  readonly title = inject(ActivatedRoute).snapshot.data['title'] as string;
}
