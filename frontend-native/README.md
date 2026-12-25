# Frontend natif ProcheArtisan

HTML, CSS et modules ES, en parallèle de `../frontend` (Angular), qui reste la référence.

**Migré :** pages publiques, authentification, espaces client, artisan et administrateur. **Reste :** retirer Angular et adapter le déploiement.

```bash
# 1. API Laravel sur http://127.0.0.1:8000 (php artisan serve)
npm install
npm start                 # http://localhost:4300
npm test                  # tests unitaires
npm run build             # dist/  (API_URL=https://… pour la production)
```

## Tests navigateur

Ils utilisent Playwright (installé par `npm install`), Microsoft Edge sous Windows, et un serveur `npm start`
déjà lancé (`BASE_URL`). Ailleurs : `npx playwright install chromium`.

- `npm run test:e2e` : fondations, avec les comptes de démonstration (remplace leurs jetons de connexion).
- `npm run test:e2e:public` (pages publiques et authentification), `npm run test:e2e:client`, `test:e2e:artisan` et `test:e2e:admin` (les trois espaces,
  avec les données de démonstration). **Ils écrivent des données** (comptes, demandes, messages, fichiers) :
  uniquement contre une base jetable. Lancer l'API avec `DB_DATABASE=<base_jetable> MAIL_MAILER=array`,
  et les tests avec les mêmes variables (ils préparent certaines données par `php artisan tinker`).

## Pages avec état (espaces connectés)

`createView(élément, gabarit, vm)` (`src/utils/component.js`) : le gabarit est une fonction `(vm) => html`…``,
les actions se posent avec `data-click="${vm.act(() => …)}"`, et `view.update()` met le DOM à jour sans perdre
la saisie. Un composant (messagerie, micro) se place dans un élément `data-keep="nom"`.
Les composants `src/components/request-chat.js` et `voice-recorder.js` sont partagés par les espaces client et artisan.

## Migrer une page
1. Créer `src/pages/<espace>/<page>.js` : `export default function (element, { params, query, signal, navigate })`.
2. Dans `src/router/routes.js`, passer son `load` à la place de la page provisoire.
3. Passer `signal` aux appels API ; retourner une fonction de nettoyage (minuteries, micro, URL blob).
4. Données : soit `html```… (échappement automatique, `safeUrl()` pour les liens issus de données),
   soit un gabarit `.html` rempli par `fill()` / `list()` de `src/utils/view.js`.

Dans un gabarit, `data-bind="class.nom:clé"` est pris en compte par Tailwind (voir `tailwind.config.js`).

`/_composants` est une page de démonstration à retirer avant la mise en production.
