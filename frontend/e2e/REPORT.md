# Rapport E2E Playwright — ProcheArtisan

Date: 15 septembre 2026  
Branche de travail: `cursor/migrate-cip-private-storage`  
Environnement: Angular `localhost:4200` + Laravel `127.0.0.1:8000` + MySQL WAMP

## Commandes

```bash
cd frontend
npm run e2e              # suite desktop (setup + app + auth-ui)
npm run e2e:headed
npm run e2e:ui
npx playwright test --project=tablet --project=mobile
npx playwright show-report
```

Prérequis: MySQL démarré, `php artisan serve`, `npm start`, comptes seed `*@procheartisan.test` / `password`.

---

## Résultat final (régression desktop)

| Métrique | Valeur |
|----------|--------|
| Exécutés (desktop setup+app+auth) | **45** |
| Réussis | **44** |
| Ignorés | **1** (messagerie si aucune conversation ouverte) |
| Échoués | **0** |
| Durée | ~5,3 min |

Mobile Chromium (Pixel 5) + tablette Chromium (768×1024): **22/22 passed**.  
Tablette: projet sur Chromium (WebKit non installé sur la machine).

---

## Tests réussis (couverture)

### Public
- Accueil (hero, nav, sections dynamiques, footer)
- Recherche artisans + résultats
- Comment ça marche, Tarifs (API plans), Contact (validation + envoi)
- Pages juridiques via footer

### Auth
- Mauvais identifiants
- Login client / artisan / admin + déconnexion
- Inscription client
- Inscription artisan multi-étapes

### Client
- Dashboard, publication demande ouverte, liste/détail, recherche, profil, notifications

### Artisan
- Dashboard, profil, demandes reçues, disponibles, services/locations/abonnement, Premium

### Admin
- Dashboard, artisans, clients, catégories/services, demandes/modération, abonnements/plans/notifications/paramètres

### Sécurité
- Invité bloqué hors espaces privés
- Client ≠ Admin/Artisan, Artisan ≠ Admin/Client
- CIP non publique sans URL signée
- API admin refusée avec token client

### Responsive
- Overflow desktop, login, navigation
- Mobile Chromium: accueil / tarifs / contact / légal / overflow

### Parcours
- Client publie demande ouverte → visible admin (filtre à valider)
- Demande directe si artisan public listé
- Messagerie: skip si aucune demande acceptée avec chat

---

## Bugs trouvés et corrigés

### 1. Inscription artisan — services personnalisés ignorés
- **Étape:** Continuer à l’étape 3 avec seulement un service personnalisé
- **Erreur:** reste bloqué (« Sélectionnez au moins un service du catalogue »)
- **Cause:** `nextFromServices()` n’acceptait que `selectedServiceIds`
- **Correction:** accepter aussi `customServices.length > 0` dans `register-artisan-page.component.ts`
- **Vérif:** test inscription artisan OK

### 2. E2E auth / storageState invalidés
- **Cause:** `AuthService::login()` supprime tous les tokens Sanctum de l’utilisateur
- **Correction tests:** projets Playwright ordonnés (`setup` → `desktop-app` → `desktop-auth-ui`)
- **Pas de contournement métier** (comportement single-session conservé)

### 3. Sélecteurs E2E fragiles
- Liens `/artisan/requests/available` et `/client/requests/new` matchaient trop large
- Catégorie seed « Menusierie » sans services → select index 1 vide
- **Correction:** liens numériques only + select `Plomberie`

### 4. Environnement local
- MySQL WAMP arrêté → API 500 (redémarré `mysqld`)
- Frontend écoute `localhost` (::1) pas `127.0.0.1`
- Rate-limit login/register 429 → retries + `cache:clear` + storageState

---

## Tests non réalisables / partiels

| Sujet | Raison |
|-------|--------|
| Google OAuth E2E | Nécessite credentials Google + interaction manuelle |
| Messagerie audio/image/document bout-en-bout | Skip si aucune demande `accepted` avec chat; flux média non automatisé entièrement |
| Paiement Premium réel | UI stub (FedaPay/Kkiapay) hors scope |
| WebKit / iPad natif | Binaire WebKit non installé; tablette simulée via Chromium |
| Validation admin CIP manquante | Couvert partiellement (accès CIP signé); scénario reject sans docs à renforcer |

---

## Problèmes restants / dette

1. **Catalogue:** catégorie « Menusierie » (typo) sans services → UX vide côté publication.
2. **Throttle auth** (`5/min`) sensible en campagne E2E intensive.
3. **Messagerie E2E complète** (audio/fichier bilatéral + avis fin de parcours) à enrichir avec fixture de demande acceptée dédiée.
4. **Projects tablet/mobile** non inclus dans `npm run e2e` par défaut (desktop only).

---

## Verdict

La suite Playwright desktop est **verte (44/45, 1 skip)**. Un bug produit d’inscription artisan a été corrigé. L’application est testée de bout en bout sur les parcours critiques public / auth / client / artisan / admin / sécurité, avec régression rejouée après correctifs.
