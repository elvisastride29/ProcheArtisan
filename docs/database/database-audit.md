# ProcheArtisan — Audit du modèle de données MySQL V1

Audit technique et fonctionnel du schéma documenté dans :

- `database-schema.md`
- `database-relations.md`
- `database-rules.md`

**Périmètre :** conception uniquement. Aucune migration, aucun modèle Eloquent, aucun code applicatif.

**Verdict global :** les 13 tables couvrent le cœur métier du cahier des charges. Le modèle est **exploitable** pour Laravel, mais il n’est pas encore « prêt migrations » : quelques colonnes sont trop anticipatrices, `settings` est un trou fonctionnel par rapport à `/admin/settings`, plusieurs règles ne peuvent vivre qu’en Laravel, et trop de questions produit restent ouvertes.

Les conclusions opérationnelles sont reprises dans `database-rules.md` § **Décisions finales V1**.

---

## 1. Cohérence avec les fonctionnalités

| Fonctionnalité CDC | Couverture schéma | Commentaire |
|---|---|---|
| Authentification (Sanctum) | **Oui** (domaine) | `users` (email, password hash, role, `email_verified_at`). Les tables Sanctum / reset password sont **framework**, hors modèle métier — correct. |
| Clients | **Oui** | `users.role = client` ; pas de table profil dédiée — adapté au V1. |
| Artisans | **Oui** | `users` + `artisan_profiles` 1:1. |
| Administrateurs | **Oui** | `users.role = admin`. Pas de table `admins` — correct. |
| Validation des artisans | **Oui** | `verification_status` + `rejection_reason` + `verified_at`. Distinct de l’abonnement — conforme CDC §11. |
| Catégories | **Oui** | `categories` + `is_active`. |
| Services catalogue | **Oui** | `services` + `category_id` + `is_active`. |
| Services proposés | **Oui** | `artisan_services` N:N. |
| Zones d’intervention | **Oui** | `locations` (ville, quartier, `is_primary`). |
| Réalisations | **Oui** | `achievements` + `image_path` Storage. |
| Demandes | **Oui** | `service_requests` sans paiement. |
| Historique des demandes | **Oui** | `request_events` append-only. |
| Avis | **Oui** | `reviews` UNIQUE par demande. |
| Abonnements artisans | **Oui** | `subscription_plans` + `subscriptions`. |
| Notifications | **Oui** | `notifications` nominatives. |
| Administration | **Partielle** | Artisans, clients, catalogue, demandes, avis, plans, abonnements : OK. **`/admin/settings` n’a pas de persistance.** |
| Statistiques | **Oui, sans table** | Agrégats SQL sur les tables existantes. Une table `statistics` serait du cache, pas du métier V1. |

### Écarts CDC ↔ schéma (pas bloquants partout)

| Écart | Gravité | Analyse |
|---|---|---|
| Page `/admin/settings` sans table `settings` | **Haute** pour le CDC | « Gérer les paramètres globaux » ne peut pas reposer sur `.env` si l’admin doit modifier des valeurs en production sans redéploiement. Voir §4. |
| Filtre recherche « disponibilité » | Basse | Le CDC le conditionne (« si réellement disponible »). `is_available` est une fonctionnalité fantôme. Voir §5. |
| Signalement d’avis (« avis signalé » dans les notifs admin) | Basse | Pas de table `review_reports`. En V1 l’admin modère via `/admin/reviews` sans workflow de signalement utilisateur. Acceptable si on ne livre pas le signalement. |
| Formulaire public Contact | Hors modèle | Peut rester un envoi d’e-mail. Pas de table `contact_messages` nécessaire. |
| « Contacter l’artisan » | OK si téléphone | Pas de chat (hors V1). Dépend de `contact_phone`. |
| Géolocalisation / Maps | OK | Absente volontairement. |
| Paiement prestation | OK | Absente volontairement. |
| Libellé de service figé sur une ancienne demande | Faible | Si l’admin **renomme** un service, l’historique affiche le nouveau nom. Pas de snapshot `service_name`. Acceptable V1. |
| Conversion client → artisan | OK | Non modélisée ; un rôle unique. |

**Aucune fonctionnalité cœur (demande, avis, validation, catalogue, abonnement, notif) n’est impossible** avec les 13 tables. Le seul trou **d’écran prévu au CDC** sans support de données est `/admin/settings`.

---

## 2. Cohérence des relations et `ON DELETE`

| Relation | Cardinalité | FK | ON DELETE actuel | Verdict |
|---|---|---|---|---|
| `users` → `artisan_profiles` | 1:1 (si artisan) | `user_id` UNIQUE | RESTRICT | **Correct.** Empêche d’effacer un user encore profilé. |
| `categories` → `services` | 1:N | `category_id` | RESTRICT | **Correct.** Désactiver, ne pas supprimer. |
| `artisan_profiles` → `artisan_services` → `services` | N:N | deux FK | CASCADE profil / RESTRICT service | **Correct.** |
| `artisan_profiles` → `locations` | 1:N | `artisan_profile_id` | CASCADE | **Correct** (composition). |
| `artisan_profiles` → `achievements` | 1:N | `artisan_profile_id` | CASCADE | **Correct.** |
| `users` → `service_requests` (client) | 1:N | `client_id` | RESTRICT | **Correct.** |
| `users` → `service_requests` (artisan) | 1:N | `artisan_id` | RESTRICT | **Correct.** |
| `service_requests` → `request_events` | 1:N | `service_request_id` | CASCADE | **Cohérent** si on ne détruit jamais une demande en V1. Filet de sécurité uniquement. **Recommandé de passer en RESTRICT** pour interdire toute suppression de demande même « accidentelle » en console. |
| `service_requests` → `reviews` | 1:0..1 | `service_request_id` UNIQUE | RESTRICT | **Correct.** |
| `users` → `subscriptions` | 1:N | `artisan_id` | RESTRICT | **Correct.** |
| `subscription_plans` → `subscriptions` | 1:N | `subscription_plan_id` | RESTRICT | **Correct.** |
| `users` → `notifications` | 1:N | `user_id` | CASCADE | **Acceptable** (données éphémères). En V1 on ne delete pas les users : le CASCADE ne partira pas. |

### Points d’attention relationnels

1. **Rôles sur FK vers `users`** — MySQL accepte qu’un `client_id` pointe vers un admin. Inévitable sans tables séparées. Compensation : validation + service métier Laravel.
2. **`CHECK (client_id <> artisan_id)`** — manquant, pourtant exprimable en SQL. À ajouter sur `service_requests` et `reviews`.
3. **Soft delete vs ON DELETE** — `deleted_at` **ne déclenche pas** `ON DELETE`. Les FK restent valides. C’est voulu, mais alors `deleted_at` + `account_status` se recouvrent (voir §7).
4. **E-mail UNIQUE + soft delete** — un compte « supprimé » bloque à vie la réinscription sur le même e-mail. À connaître si on garde SoftDeletes.
5. **Une zone principale / un abonnement actif** — non garantis en SQL aujourd’hui. MySQL 8 permet un **index unique fonctionnel** (voir §3 et Décisions finales).

---

## 3. Intégrité métier — niveau de garantie

Légende : **SQL** = contrainte MySQL ; **Val** = Form Request / validator ; **Svc** = service métier (machine à états, politiques) ; **Tx** = `DB::transaction` (+ éventuellement `lockForUpdate`).

| Règle | SQL | Val | Svc | Tx | Commentaire |
|---|---|---|---|---|---|
| Seul un `artisan` a un `artisan_profile` | Non (pas de FK conditionnelle) | Oui | Oui (inscription) | Oui (user+profil) | UNIQUE `user_id` empêche 2 profils, **pas** un profil sur un client. |
| Seul un client crée une demande | Non | Oui (`role`) | Oui (policy) | — | Ajouter `CHECK (client_id <> artisan_id)`. |
| Seul un artisan est destinataire | Non | Oui | Oui | — | Idem. |
| L’artisan propose réellement le service | Non | Oui | Oui (requête `artisan_services`) | — | Joindre `is_active = 1` côté offre **et** catalogue. |
| Artisan validé avant visibilité publique | Non (pas une colonne « visible ») | — | **Oui** (critère de recherche / show public) | — | Filtre lecture, pas contrainte d’écriture du profil. |
| Demande `pending` avant accept/refus | CHECK valeurs seulement | Oui | **Oui** (matrice) | Oui (status + event) | CHECK n’interdit pas `pending → completed`. |
| Seul l’artisan concerné accepte/refuse | Non | — | **Oui** (policy `artisan_id === auth.id`) | Oui | |
| `accepted` avant `completed` | Non | Oui | **Oui** | Oui | |
| `completed` avant avis | Non | Oui | **Oui** | Oui (avis + recalc notes) | Trigger possible plus tard ; pas en V1 (testabilité). |
| Un seul avis par demande | **UNIQUE** | Oui (422) | — | Oui | SQL = filet anti-course. |
| Avis d’un autre client | Non | Oui | **Oui** (`client_id` demande = auth) | — | Copier `client_id` depuis la demande, ne pas le faire confiance au body. |
| Artisan n’évalue pas sa prestation | Indirect (rôles exclusifs) | Oui | Oui | — | `CHECK (client_id <> artisan_id)` + rôles. Un artisan n’est pas client en V1. |
| Un seul abonnement `active` | Non aujourd’hui | Oui | **Oui** | **Oui** + lock | **À renforcer** par colonne générée unique (voir ci-dessous). |
| Une seule zone principale | Non aujourd’hui | Oui | Oui | **Oui** | **À renforcer** par colonne générée unique. |
| Service proposé actif | Non | Oui | Oui | — | `artisan_services.is_active` + `services.is_active`. |
| Catégorie désactivée : pas de nouvelles associations | Non | Oui | **Oui** | — | Les FK restent ; `is_active` n’est pas vu par InnoDB. |

### Renforts SQL recommandés (sans trigger)

MySQL autorise plusieurs `NULL` dans un UNIQUE. Astuce :

```sql
-- Une seule zone principale par profil
UNIQUE ( (IF(is_primary = 1, artisan_profile_id, NULL)) )

-- Un seul abonnement active par artisan
UNIQUE ( (IF(status = 'active', artisan_id, NULL)) )
```

(syntaxe exacte : colonne `GENERATED … STORED` + UNIQUE, plus portable dans les migrations Laravel.)

Cela reste **complémentaire** au service Laravel (messages d’erreur métier, transactions).

---

## 4. Admin Settings

Le CDC prévoit `/admin/settings` et l’action « gérer les paramètres globaux ».

### Sans table `settings`

| Approche | Pourquoi ce n’est pas suffisant pour cet écran |
|---|---|
| `.env` + `config/` | L’admin UI ne doit pas écrire le filesystem ni exiger un redéploiement. |
| Page en lecture seule | Ce n’est plus « gérer », c’est « afficher la config serveur ». |
| Tout coder en dur | Impossible de changer un flag (modération, visibilité liée à l’abonnement) sans release. |

Les autres tables (plans, catégories) gèrent **leur** admin, pas les flags transverses.

### Décision d’audit : **ajouter `settings` en V1**

Table **14**, minimale, key-value, pas un EAV générique pour tout le métier.

| Colonne | Type | NULL | Contraintes | Rôle |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | NOT NULL | PK | |
| `key` | `VARCHAR(100)` | NOT NULL | UNIQUE | Identifiant stable (`reviews.auto_publish`) |
| `value` | `TEXT` | NOT NULL | | Valeur sérialisée selon `type` |
| `type` | `VARCHAR(20)` | NOT NULL | CHECK `string\|boolean\|integer\|json` | Cast Laravel |
| `group` | `VARCHAR(50)` | NOT NULL | | Onglets UI (`general`, `reviews`, `subscriptions`) |
| `description` | `VARCHAR(255)` | NULL | | Aide admin |
| `updated_by` | `BIGINT UNSIGNED` | NULL | FK `users.id` ON DELETE SET NULL | Traçabilité |
| `created_at` / `updated_at` | `TIMESTAMP` | NOT NULL | | |

**Pourquoi maintenant :** l’écran existe au CDC ; plusieurs questions produit (visibilité ↔ abonnement, auto-publication des avis, délai d’alerte d’expiration) deviennent des **valeurs éditables** au lieu de re-migrer.

**Clés seed V1 proposées (liste courte, pas un CMS) :**

| key | type | défaut recommandé |
|---|---|---|
| `platform.maintenance_mode` | boolean | `false` |
| `platform.contact_email` | string | e-mail projet |
| `reviews.auto_publish` | boolean | `true` |
| `artisans.require_subscription_for_visibility` | boolean | `false` (tant que Q1 n’est pas tranchée métier « payant ») |
| `subscriptions.expiry_warning_days` | integer | `7` |

Pas de table `statistics`. Pas de settings pour les textes légaux longs (fichiers / pages CMS hors V1).

---

## 5. Disponibilité artisan (`is_available`)

Le CDC : *« disponibilité si cette donnée est réellement disponible »*.

| Si on garde | Coût |
|---|---|
| Colonne + UI artisan + filtre recherche + définition (« aujourd’hui » vs « cette semaine ») | Fonctionnalité complète à concevoir, tester, maintenir |
| Colonne sans filtre | Champ mort, faux signal produit |

**Décision d’audit : supprimer `is_available` du V1.**

La visibilité se joue déjà sur `verification_status`, `account_status`, et éventuellement l’abonnement. Un artisan « occupé » refuse simplement les demandes.

Réintroduction possible plus tard **sans casser** les 13 tables cœur.

---

## 6. Rating (`rating_average`, `reviews_count`)

**Conserver** la dénormalisation : la recherche est paginée et filtrable par note.

### Formule

Uniquement avis avec `moderation_status = 'published'` et `artisan_id` = artisan concerné.

```text
reviews_count   = COUNT(*)
rating_average  = ROUND(AVG(rating), 2)   -- 0.00 si count = 0
```

Ne jamais moyenner les avis `hidden`. Ne jamais utiliser le body Angular.

### Quand recalculer (même transaction que l’écriture)

| Événement | Action |
|---|---|
| INSERT avis `published` | Recalcul |
| INSERT avis non publié | N/A en V1 (défaut `published`) |
| `published` → `hidden` | Recalcul (la moyenne **baisse** ou se vide) |
| `hidden` → `published` | Recalcul |
| UPDATE `rating` / `comment` | **Interdit** au client et à l’admin ; donc pas de cas V1 |

### Comment (Laravel)

1. `lockForUpdate()` sur `artisan_profiles`.
2. Agrégat SQL sur `reviews`.
3. Update des deux colonnes.
4. Commit avec l’avis / la modération.

**Interdit :** incrémenter `reviews_count` à la main sans recomptage (risque de dérive si une transaction échoue à moitié). Le `COUNT`/`AVG` ciblé par `artisan_id` reste cheap au volume V1.

**Job de réconciliation** (optionnel, pas au MVP) : commande artisan `reviews:recompute-aggregates` pour soigner une dérive.

---

## 7. Soft delete

`deleted_at` **uniquement sur `users`** est déjà trop pour le V1 : le CDC n’a pas de flux « supprimer mon compte », et `account_status = suspended` couvre la sanction admin.

| Table | SoftDeletes | Delete physique V1 | Mécanisme de « retrait » |
|---|---|---|---|
| `users` | **Non (retirer `deleted_at`)** | Interdit (`RESTRICT` enfants) | `account_status` |
| `artisan_profiles` | Non | Interdit | `verification_status` |
| `categories` / `services` / `subscription_plans` | Non | Interdit si référencé | `is_active` |
| `artisan_services` | Non | Éviter | `is_active` |
| `locations` | Non | Oui (l’artisan retire une zone) | DELETE métier OK |
| `achievements` | Non | Oui (l’artisan retire une réalisation) **ou** `draft` | Préférer unpublish ; DELETE OK si pas d’historique tiers |
| `service_requests` | Non | **Jamais** | `status` |
| `request_events` | Non | **Jamais** | append-only |
| `reviews` | Non | **Jamais** | `moderation_status` |
| `subscriptions` | Non | **Jamais** | `status` |
| `notifications` | Non | Optionnel (purge vieilles lues) | `read_at` ; pas de SoftDeletes |
| `settings` | Non | Non (désactiver une clé = la laisser) | update `value` |

RGPD / droit à l’oubli : **anonymisation** des champs `users` plus tard, pas un SoftDelete cosmétique.

---

## 8. Index — audit (cible migrations)

Principe : tout UNIQUE / FK Laravel crée déjà un index. Ne pas dupliquer le préfixe gauche d’un composite.

### À garder / à créer

| Table | Index | Usage |
|---|---|---|
| `users` | UNIQUE `email` | Login |
| `users` | `(role, account_status)` | Admin clients / artisans / suspension |
| `artisan_profiles` | UNIQUE `user_id` | 1:1 |
| `artisan_profiles` | `(verification_status, category_id, rating_average)` | Recherche publique paginée + file `pending` (préfixe `verification_status`) |
| `artisan_profiles` | `category_id` | Admin par métier **sans** filtre de statut — **redondant** avec le composite si on accepte un filtre status en premier. **Garder `category_id` seul** seulement pour stats « tous statuts ». Verdict : **garder** (stats + admin). |
| `categories` | UNIQUE `slug` | |
| `categories` | `(is_active, sort_order)` | Listes publiques / admin |
| `services` | UNIQUE `(category_id, slug)` | Couvre aussi `category_id` |
| `services` | `(category_id, is_active, sort_order)` | Recherche / inscription artisan (services actifs d’une catégorie) |
| `artisan_services` | UNIQUE `(artisan_profile_id, service_id)` | Offre d’un artisan |
| `artisan_services` | `(service_id, is_active, artisan_profile_id)` | **Recherche par service** |
| `locations` | `(artisan_profile_id, is_primary)` | Zone principale ; couvre le FK |
| `locations` | `city` | Recherche par ville / zone |
| `achievements` | `(artisan_profile_id, publication_status)` | Profil public |
| `service_requests` | `(client_id, created_at)` | Espace client |
| `service_requests` | `(artisan_id, status, created_at)` | Espace artisan |
| `service_requests` | `(status, created_at)` | Admin + stats par statut |
| `service_requests` | `service_id` | Stats par service |
| `request_events` | `(service_request_id, created_at)` | Timeline |
| `reviews` | UNIQUE `service_request_id` | |
| `reviews` | `(artisan_id, moderation_status, created_at)` | Profil public + recalcul |
| `reviews` | `(client_id, created_at)` | Espace client `/client/reviews` |
| `subscription_plans` | UNIQUE `slug` | Petite table : **pas** d’index `is_active` dédié |
| `subscriptions` | `(artisan_id, status)` | Espace artisan + « un actif » |
| `subscriptions` | `(status, ends_at)` | Job expiration + notif `expiring` |
| `notifications` | `(user_id, read_at, created_at)` | Cloche utilisateur |
| `settings` | UNIQUE `key` | |

### À supprimer (redondants ou inutiles)

| Index actuel | Motif |
|---|---|
| `users.account_status` seul | Absorbé par `(role, account_status)` |
| `users.role` seul | Idem |
| `users.deleted_at` | Colonne à retirer |
| `artisan_profiles.verification_status` seul | Préfixe du composite search |
| `artisan_profiles.city` | Colonne faible / doublon de `locations` ; si on garde `city` profil, l’index `locations.city` suffit à la recherche CDC |
| `services.category_id` seul | Préfixe du UNIQUE `(category_id, slug)` |
| `services.is_active` seul | Remplacé par `(category_id, is_active, sort_order)` |
| `locations.artisan_profile_id` seul | Préfixe de `(artisan_profile_id, is_primary)` |
| `achievements.artisan_profile_id` seul | Préfixe du composite publication |
| `service_requests.status` seul | Remplacé par `(status, created_at)` |
| `request_events.event_type` | Pas de recherche globale V1 |
| `notifications.type` | Filtre admin non prioritaire ; `id` / date suffisent |
| `subscription_plans.is_active` | Table de quelques lignes |

---

## 9. Statuts

Stockage V1 **validé** : `VARCHAR` + `CHECK` + enum PHP. Pas d’`ENUM` MySQL.

### 9.1 `users.role` — pas un workflow

`client` | `artisan` | `admin` — **immuable** en V1. Aucune transition.

### 9.2 `users.account_status`

| Valeur | Signification |
|---|---|
| `active` | Connexion autorisée |
| `suspended` | Connexion refusée (tous rôles) |

Transitions : `active ↔ suspended` (admin). Pas d’état `deleted`.

### 9.3 `artisan_profiles.verification_status`

| Valeur | Signification |
|---|---|
| `pending` | Inscrit, en attente de revue admin |
| `verified` | Visible selon règles publiques |
| `rejected` | Refusé (motif) ; hors recherche |
| `suspended` | Était validé (ou non), retiré du public |

Transitions admin recommandées :

```text
pending  → verified | rejected
rejected → pending | verified     (réexamen)
verified → suspended
suspended → verified
```

Interdit : `rejected → suspended` sans intérêt ; l’artisan non validé n’a pas besoin d’un second axe « suspendu profil » — on peut **interdire** `pending/rejected → suspended` et réserver `suspended` aux profils déjà `verified`.

**Recommandé (simplifier) :**

```text
pending → verified | rejected
rejected → pending          (nouveau dossier)
verified → suspended
suspended → verified
```

Pas `rejected → verified` direct (force un passage par relecture `pending`) — **à décider** (Q restante) ; impact UI admin seulement, pas le CHECK SQL.

### 9.4 Matrice `service_requests.status`

| Valeur | Signification |
|---|---|
| `pending` | Créée, en attente artisan |
| `accepted` | Artisan a accepté |
| `rejected` | Artisan a refusé (terminal) |
| `completed` | Artisan a déclaré la prestation faite (terminal) ; avis possible |
| `cancelled` | Annulée (terminal) ; pas d’avis |

**Matrice (origine \ destination) :** `OK` = autorisé ; `—` = interdit.

| De \ Vers | pending | accepted | rejected | completed | cancelled |
|---|---|---|---|---|---|
| *(création)* | OK | — | — | — | — |
| pending | — | OK artisan destinataire | OK artisan destinataire | — | OK client |
| accepted | — | — | — | OK artisan destinataire | OK **à décider** (client et/ou artisan) |
| rejected | — | — | — | — | — |
| completed | — | — | — | — | — |
| cancelled | — | — | — | — | — |

Interdit partout : client `accepted`/`rejected`/`completed` ; admin comme acteur de ces transitions ; `pending → completed`.

### 9.5 `request_events.event_type`

Aligné sur les transitions réellement **écrites**.  
**Recommandé V1 :** `created`, `accepted`, `rejected`, `cancelled`, `completed`.  
Retirer `received` du CHECK (redondant avec `created` + notification).

### 9.6 `achievements.publication_status`

`draft ↔ published` (artisan). Pas d’autre état.

### 9.7 `reviews.moderation_status`

`published ↔ hidden` (admin). Création en `published` si `reviews.auto_publish` (setting) est vrai.

### 9.8 Matrice `subscriptions.status`

| Valeur | Signification |
|---|---|
| `pending` | Souscrit, pas encore en vigueur (ex. attente confirmation admin) |
| `active` | Période courante (`starts_at` ≤ now < `ends_at`) |
| `expired` | Fin de période (job ou contrôle à l’accès) |
| `cancelled` | Résilié avant terme |

| De \ Vers | pending | active | expired | cancelled |
|---|---|---|---|---|
| *(création)* | OK | OK si activation immédiate | — | — |
| pending | — | OK (admin / règle produit) | — | OK (abandon) |
| active | — | — | OK (job `ends_at`) | OK (résiliation) |
| expired | — | — | — | — |
| cancelled | — | — | — | — |

`expired → active` = **renouvellement = nouvelle ligne**, pas une réouverture. Garantit l’historique.

Contrainte associée : au plus une ligne `active` par artisan (SQL généré + Tx).

---

## 10. Historique — non-régression des données

| Changement vivant | Impact historique | OK ? |
|---|---|---|
| Artisan désactive un service (`artisan_services.is_active = 0`) | Les `service_requests` gardent `service_id` ; nouvelles demandes bloquées | Oui |
| Service catalogue `is_active = 0` | Idem ; FK RESTRICT empêche DELETE | Oui |
| Catégorie désactivée | Profils/services existants restent ; nouvelles associations Laravel refusées | Oui si le **service métier** est écrit. SQL seul : **non**. |
| Artisan `verification_status = suspended` | Demandes, avis, événements inchangés ; hors recherche | Oui |
| Compte `suspended` | Idem + plus de login | Oui |
| Abonnement `expired` | Ligne conservée ; demandes indépendantes | Oui |
| Avis `hidden` | Ligne conservée ; UNIQUE tient ; moyenne recalculée | Oui |
| Rename `services.name` | Historique UI suit le nouveau libellé | **Faible trou** ; snapshot optionnel plus tard |
| User « supprimé » | Si SoftDelete : OK FK ; si DELETE physique : **RESTRICT** bloque | Oui si on **interdit** le delete physique |

Les colonnes snapshot client sur la demande protègent le contact opérationnel. C’est le bon niveau V1.

---

## 11. Simplification MVP

À **retirer** du V1 (robustesse conservée) :

| Élément | Motif |
|---|---|
| `artisan_profiles.is_available` | Fonctionnalité non tenue |
| `locations.radius_km` | Non utilisé, pas de Maps |
| `users.deleted_at` | Doublon de `account_status` ; pas de flux CDC |
| `request_events` valeur `received` | Doublon de `created` |
| `request_events.metadata` | YAGNI ; `comment` suffit |
| Index listés §8 « à supprimer » | Redondance |

À **alléger** (optionnel mais recommandé) :

| Élément | Motif |
|---|---|
| `artisan_profiles.city` | Doublon de la zone principale `locations` |
| `artisan_profiles.profession_label` | Le nom de `categories` suffit à l’affichage V1 |
| `achievements.category_id` | Toujours aligné sur le profil ; `service_id` optionnel suffit |
| `service_requests` timestamps `accepted_at`… | Dérivables de `request_events` ; **les garder** toutefois pour stats/admin sans jointure — coût faible, utilité réelle. **Conserver.** |

À **ajouter** (juste nécessaire) :

| Élément | Motif |
|---|---|
| Table `settings` | `/admin/settings` |
| `CHECK (client_id <> artisan_id)` | Filet SQL |
| UNIQUE fonctionnel zone principale | Intégrité |
| UNIQUE fonctionnel abonnement `active` | Intégrité |

**Ne pas ajouter :** `payments`, `roles` Spatie, `client_profiles`, `statistics`, `service_request_photos`, GPS, chat, `review_reports`.

---

## 12. Risques résiduels avant migrations

1. **Q1 visibilité / abonnement** — change le `WHERE` de recherche, pas le schéma (surtout si c’est un setting).
2. **Devise** — change le seed, pas la structure (`CHAR(3)`).
3. **Annulation `accepted`** — change policies Laravel, pas les colonnes.
4. **`category_id` NOT NULL** dès l’étape 1 d’inscription : l’étape « Compte » ne peut pas créer le profil sans métier, **ou** il faut rendre `category_id` nullable jusqu’à l’étape Activité.

Point 4 est un **vrai sujet migrations** : voir À DÉCIDER.

---

*Fin de l’audit. Décisions consolidées : `database-rules.md` → Décisions finales V1.*
