# ProcheArtisan — Schéma de données MySQL

Document de référence pour le modèle métier **V1 aligné sur l’audit**.  
Ce document **ne constitue pas** des migrations Laravel.

**Hors périmètre :** paiement client–artisan, portefeuilles, commissions, chat, géolocalisation / Maps.

Aligné sur `database-audit.md` : M1–M16 (obligatoires) et M17–M19 (simplifications). Défaut D1 : `category_id` NOT NULL ; le profil artisan est créé à l’étape **Activité**.

---

## Conventions techniques


| Convention        | Choix V1                                               | Justification                                   |
| ----------------- | ------------------------------------------------------ | ----------------------------------------------- |
| Moteur            | InnoDB                                                 | Intégrité référentielle, transactions           |
| Jeu de caractères | `utf8mb4`                                              | Accents, apostrophes                            |
| Collation         | `utf8mb4_unicode_ci`                                   | Comparaisons Unicode prévisibles                |
| Clés primaires    | `BIGINT UNSIGNED AUTO_INCREMENT`                       | Standard Laravel                                |
| Noms              | `snake_case` pluriel (tables), `snake_case` (colonnes) | Eloquent                                        |
| Horodatage        | `created_at`, `updated_at` en `TIMESTAMP`              | Eloquent                                        |
| Fichiers          | Chemin Storage (`VARCHAR`)                             | Jamais de base64                                |
| Statuts           | `VARCHAR` + `CHECK` + enum PHP                         | Évolutivité vs `ENUM` MySQL                     |
| Booléens          | `TINYINT(1)`                                           | Eloquent                                        |
| SoftDeletes       | **Aucune** table métier                                | `account_status` / `is_active` / statuts métier |


Tables framework (`password_reset_tokens`, `personal_access_tokens`, `jobs`, `cache`, etc.) : hors modèle métier.

---



## Statuts : conception

Colonnes `VARCHAR(20)` ou `VARCHAR(40)` + `CHECK` MySQL 8.0.16+ + **PHP Enum** (cast Eloquent).

Les **transitions** sont du ressort de Laravel, pas du `CHECK` (qui ne fait que borner les valeurs).

---



## Vue d’ensemble


| #   | Table                | Rôle                                    |
| --- | -------------------- | --------------------------------------- |
| 1   | `users`              | Comptes client, artisan, administrateur |
| 2   | `artisan_profiles`   | Profil professionnel (1:1 artisan)      |
| 3   | `categories`         | Domaines d’activité                     |
| 4   | `services`           | Prestations d’une catégorie             |
| 5   | `artisan_services`   | Offre N:N artisan ↔ service             |
| 6   | `locations`          | Zones d’intervention                    |
| 7   | `achievements`       | Réalisations (portfolio)                |
| 8   | `service_requests`   | Demandes client → artisan               |
| 9   | `request_events`     | Journal d’une demande                   |
| 10  | `reviews`            | Avis post-`completed`                   |
| 11  | `subscription_plans` | Offres d’abonnement plateforme          |
| 12  | `subscriptions`      | Souscriptions artisans                  |
| 13  | `notifications`      | Notifications nominatives               |
| 14  | `settings`           | Paramètres globaux (`/admin/settings`)  |


Pas de tables `payments`, `statistics`, `client_profiles`, `roles`.

---



## 1. `users`

**Rôle :** identité et authentification de **tous** les acteurs. Un seul rôle, immuable en V1.


| Colonne             | Type MySQL        | NULL     | Défaut                                        | Contraintes                                        | Commentaire                                                               |
| ------------------- | ----------------- | -------- | --------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------- |
| `id`                | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT                                | PK                                                 |                                                                           |
| `role`              | `VARCHAR(20)`     | NOT NULL | —                                             | `CHECK (role IN ('client','artisan','admin'))`     | Rôle unique, immuable                                                     |
| `first_name`        | `VARCHAR(100)`    | NOT NULL | —                                             |                                                    |                                                                           |
| `last_name`         | `VARCHAR(100)`    | NOT NULL | —                                             |                                                    |                                                                           |
| `email`             | `VARCHAR(255)`    | NOT NULL | —                                             | UNIQUE                                             | Login ; unique tous rôles                                                 |
| `email_verified_at` | `TIMESTAMP`       | NULL     | `NULL`                                        |                                                    | Présent (Laravel). **Pas** de blocage V1 des demandes si NULL (D8 défaut) |
| `password`          | `VARCHAR(255)`    | NOT NULL | —                                             |                                                    | Hash Laravel. Jamais exposé en API                                        |
| `phone`             | `VARCHAR(30)`     | NULL     | `NULL`                                        |                                                    | Téléphone **compte**, non unique. Pas le téléphone public artisan         |
| `account_status`    | `VARCHAR(20)`     | NOT NULL | `'active'`                                    | `CHECK (account_status IN ('active','suspended'))` | Accès login. Distinct de `verification_status`                            |
| `remember_token`    | `VARCHAR(100)`    | NULL     | `NULL`                                        |                                                    | Laravel                                                                   |
| `created_at`        | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP                             |                                                    |                                                                           |
| `updated_at`        | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP |                                                    |                                                                           |


**Pas de** `deleted_at`**.** Sanction / retrait d’accès : `account_status = suspended`.

**Clés :** PK `id` ; UNIQUE `email` ; pas de FK.

**Index :**


| Index                             | Colonnes                 | Usage                      |
| --------------------------------- | ------------------------ | -------------------------- |
| `PRIMARY`                         | `id`                     |                            |
| `users_email_unique`              | `email`                  | Connexion                  |
| `users_role_account_status_index` | `(role, account_status)` | Administration des comptes |


---



## 2. `artisan_profiles`

**Rôle :** identité professionnelle. 1:1 avec `users` si `role = artisan`.

Création : à l’étape **Activité** (D1), `category_id` obligatoire. Étape Compte = ligne `users` seulement.

Pas de `is_available`, pas de `city` (ville = zone principale), pas de `profession_label` (afficher `categories.name`).


| Colonne               | Type MySQL         | NULL     | Défaut                                        | Contraintes                                                                    | Commentaire                                                                         |
| --------------------- | ------------------ | -------- | --------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| `id`                  | `BIGINT UNSIGNED`  | NOT NULL | AUTO_INCREMENT                                | PK                                                                             |                                                                                     |
| `user_id`             | `BIGINT UNSIGNED`  | NOT NULL | —                                             | UNIQUE, FK → `users.id`                                                        | Propriétaire ; rôle artisan (Laravel)                                               |
| `category_id`         | `BIGINT UNSIGNED`  | NOT NULL | —                                             | FK → `categories.id`                                                           | Métier unique V1                                                                    |
| `display_name`        | `VARCHAR(150)`     | NOT NULL | —                                             |                                                                                | Nom public                                                                          |
| `photo_path`          | `VARCHAR(255)`     | NULL     | `NULL`                                        |                                                                                | Chemin Storage                                                                      |
| `description`         | `TEXT`             | NULL     | `NULL`                                        |                                                                                |                                                                                     |
| `years_of_experience` | `TINYINT UNSIGNED` | NULL     | `NULL`                                        |                                                                                |                                                                                     |
| `specialties`         | `JSON`             | NULL     | `NULL`                                        |                                                                                | Tableau JSON de chaînes                                                             |
| `contact_phone`       | `VARCHAR(30)`      | NULL     | `NULL`                                        |                                                                                | Téléphone **public**. Bouton « Contacter » seulement s’il est renseigné (D7 défaut) |
| `verification_status` | `VARCHAR(20)`      | NOT NULL | `'pending'`                                   | `CHECK (verification_status IN ('pending','verified','rejected','suspended'))` | Distinct de l’abonnement                                                            |
| `rejection_reason`    | `VARCHAR(500)`     | NULL     | `NULL`                                        |                                                                                | Si `rejected`                                                                       |
| `verified_at`         | `TIMESTAMP`        | NULL     | `NULL`                                        |                                                                                |                                                                                     |
| `rating_average`      | `DECIMAL(3,2)`     | NOT NULL | `0.00`                                        | `CHECK (rating_average BETWEEN 0 AND 5)`                                       | Avis `published` uniquement                                                         |
| `reviews_count`       | `INT UNSIGNED`     | NOT NULL | `0`                                           |                                                                                | Idem                                                                                |
| `created_at`          | `TIMESTAMP`        | NOT NULL | CURRENT_TIMESTAMP                             |                                                                                |                                                                                     |
| `updated_at`          | `TIMESTAMP`        | NOT NULL | CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP |                                                                                |                                                                                     |


**FK :**

- `user_id` → `users.id` **ON DELETE RESTRICT ON UPDATE CASCADE**
- `category_id` → `categories.id` **ON DELETE RESTRICT ON UPDATE CASCADE**

**Index :**


| Index                                | Colonnes                                             | Usage                               |
| ------------------------------------ | ---------------------------------------------------- | ----------------------------------- |
| `artisan_profiles_user_id_unique`    | `user_id`                                            | 1:1                                 |
| `artisan_profiles_category_id_index` | `category_id`                                        | Admin / stats tous statuts          |
| `artisan_profiles_search_index`      | `(verification_status, category_id, rating_average)` | Recherche publique + file `pending` |


**Visibilité publique (lecture Laravel, pas une colonne) :**

1. `users.account_status = 'active'`
2. `users.role = 'artisan'`
3. `verification_status = 'verified'`
4. Si setting `artisans.require_subscription_for_visibility` = true : abonnement `active` en cours

Recalcul notes : `COUNT` / `AVG` des `reviews` `published` du même `artisan_id`, **dans la transaction** de création ou de modération d’avis.

---



## 3. `categories`


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes | Commentaire                                        |
| --------------------------- | ----------------- | -------- | ----------------- | ----------- | -------------------------------------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK          |                                                    |
| `name`                      | `VARCHAR(120)`    | NOT NULL | —                 |             | Libellé métier (affiché sur le profil)             |
| `slug`                      | `VARCHAR(140)`    | NOT NULL | —                 | UNIQUE      |                                                    |
| `description`               | `TEXT`            | NULL     | `NULL`            |             |                                                    |
| `is_active`                 | `TINYINT(1)`      | NOT NULL | `1`               |             | `0` = plus de **nouvelles** associations (Laravel) |
| `sort_order`                | `INT UNSIGNED`    | NOT NULL | `0`               |             |                                                    |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |             |                                                    |


**Index :** UNIQUE `slug` ; `(is_active, sort_order)`.

---



## 4. `services`


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes                  | Commentaire               |
| --------------------------- | ----------------- | -------- | ----------------- | ---------------------------- | ------------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK                           |                           |
| `category_id`               | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `categories.id`         |                           |
| `name`                      | `VARCHAR(160)`    | NOT NULL | —                 |                              |                           |
| `slug`                      | `VARCHAR(180)`    | NOT NULL | —                 | UNIQUE `(category_id, slug)` | Unique dans la catégorie  |
| `description`               | `TEXT`            | NULL     | `NULL`            |                              |                           |
| `is_active`                 | `TINYINT(1)`      | NOT NULL | `1`               |                              | Désactivation sans DELETE |
| `sort_order`                | `INT UNSIGNED`    | NOT NULL | `0`               |                              |                           |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                              |                           |


**FK :** `category_id` → `categories.id` **ON DELETE RESTRICT ON UPDATE CASCADE**.

**Index :** UNIQUE `(category_id, slug)` (couvre aussi `category_id`) ; `(category_id, is_active, sort_order)`.

Pas de prix de prestation.

---



## 5. `artisan_services`

Liaison N:N. Les services doivent appartenir à la catégorie du profil (Laravel).


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes                | Commentaire                 |
| --------------------------- | ----------------- | -------- | ----------------- | -------------------------- | --------------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK                         |                             |
| `artisan_profile_id`        | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `artisan_profiles.id` |                             |
| `service_id`                | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `services.id`         |                             |
| `is_active`                 | `TINYINT(1)`      | NOT NULL | `1`               |                            | Retrait d’offre sans DELETE |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                            |                             |


**UNIQUE :** `(artisan_profile_id, service_id)`

**FK :**

- `artisan_profile_id` → `artisan_profiles.id` **ON DELETE CASCADE ON UPDATE CASCADE**
- `service_id` → `services.id` **ON DELETE RESTRICT ON UPDATE CASCADE**

**Index :** UNIQUE `(artisan_profile_id, service_id)` ; `(service_id, is_active, artisan_profile_id)` — **recherche par service**.

---



## 6. `locations`

Ville + quartier. Pas de `radius_km`, pas de GPS.


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes                | Commentaire                  |
| --------------------------- | ----------------- | -------- | ----------------- | -------------------------- | ---------------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK                         |                              |
| `artisan_profile_id`        | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `artisan_profiles.id` |                              |
| `city`                      | `VARCHAR(120)`    | NOT NULL | —                 |                            | Ville (critère de recherche) |
| `district`                  | `VARCHAR(120)`    | NULL     | `NULL`            |                            | Quartier / zone              |
| `is_primary`                | `TINYINT(1)`      | NOT NULL | `0`               |                            | Zone principale              |
| `primary_profile_id`        | `BIGINT UNSIGNED` | NULL     | généré            | GENERATED STORED, UNIQUE   | Voir ci-dessous              |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                            |                              |


**Colonne générée (une seule zone principale) :**

```sql
primary_profile_id BIGINT UNSIGNED
  GENERATED ALWAYS AS (IF(is_primary = 1, artisan_profile_id, NULL)) STORED
```

`UNIQUE (primary_profile_id)` : MySQL autorise plusieurs `NULL` (zones secondaires) et **un seul** `artisan_profile_id` pour la zone primaire.

**FK :** `artisan_profile_id` → `artisan_profiles.id` **ON DELETE CASCADE ON UPDATE CASCADE**.

**Index :** `(artisan_profile_id, is_primary)` ; `city` ; UNIQUE `primary_profile_id`.

Complément Laravel : transaction à la bascule de zone principale.

---



## 7. `achievements`

Pas de `category_id` (catégorie = celle du profil). `service_id` optionnel.


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes                                           | Commentaire                 |
| --------------------------- | ----------------- | -------- | ----------------- | ----------------------------------------------------- | --------------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK                                                    |                             |
| `artisan_profile_id`        | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `artisan_profiles.id`                            |                             |
| `service_id`                | `BIGINT UNSIGNED` | NULL     | `NULL`            | FK → `services.id`                                    | Service illustré, optionnel |
| `title`                     | `VARCHAR(180)`    | NOT NULL | —                 |                                                       |                             |
| `description`               | `TEXT`            | NULL     | `NULL`            |                                                       |                             |
| `image_path`                | `VARCHAR(255)`    | NOT NULL | —                 |                                                       | Storage                     |
| `completed_on`              | `DATE`            | NULL     | `NULL`            |                                                       |                             |
| `publication_status`        | `VARCHAR(20)`     | NOT NULL | `'draft'`         | `CHECK (publication_status IN ('draft','published'))` | Public = `published`        |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                                                       |                             |


**FK :**

- `artisan_profile_id` → `artisan_profiles.id` **ON DELETE CASCADE ON UPDATE CASCADE**
- `service_id` → `services.id` **ON DELETE SET NULL ON UPDATE CASCADE**

**Index :** `(artisan_profile_id, publication_status)`.

Si `service_id` est renseigné : le service doit appartenir à la catégorie du profil (Laravel).

---



## 8. `service_requests`

Aucun montant. Acteurs = `users.id`. Snapshots client figés à la création.


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes                                                                   | Commentaire                                   |
| --------------------------- | ----------------- | -------- | ----------------- | ----------------------------------------------------------------------------- | --------------------------------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK                                                                            |                                               |
| `client_id`                 | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `users.id`                                                               | Rôle client (Laravel)                         |
| `artisan_id`                | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `users.id`                                                               | Rôle artisan (Laravel)                        |
| `service_id`                | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `services.id`                                                            |                                               |
| `title`                     | `VARCHAR(180)`    | NOT NULL | —                 |                                                                               |                                               |
| `description`               | `TEXT`            | NOT NULL | —                 |                                                                               |                                               |
| `city`                      | `VARCHAR(120)`    | NOT NULL | —                 |                                                                               | Lieu d’intervention                           |
| `district`                  | `VARCHAR(120)`    | NULL     | `NULL`            |                                                                               |                                               |
| `preferred_date`            | `DATE`            | NULL     | `NULL`            |                                                                               |                                               |
| `preferred_time`            | `TIME`            | NULL     | `NULL`            |                                                                               |                                               |
| `photo_paths`               | `JSON`            | NULL     | `NULL`            |                                                                               | Tableau de chemins Storage                    |
| `client_name_snapshot`      | `VARCHAR(200)`    | NOT NULL | —                 |                                                                               |                                               |
| `client_phone_snapshot`     | `VARCHAR(30)`     | NULL     | `NULL`            |                                                                               |                                               |
| `client_email_snapshot`     | `VARCHAR(255)`    | NOT NULL | —                 |                                                                               |                                               |
| `status`                    | `VARCHAR(20)`     | NOT NULL | `'pending'`       | `CHECK (status IN ('pending','accepted','rejected','completed','cancelled'))` | Source de vérité ; journal = `request_events` |
| `cancellation_reason`       | `VARCHAR(500)`    | NULL     | `NULL`            |                                                                               | Optionnel (D6)                                |
| `rejection_reason`          | `VARCHAR(500)`    | NULL     | `NULL`            |                                                                               | Optionnel (D6)                                |
| `accepted_at`               | `TIMESTAMP`       | NULL     | `NULL`            |                                                                               | Facilité de requête ; cohérent avec events    |
| `rejected_at`               | `TIMESTAMP`       | NULL     | `NULL`            |                                                                               |                                               |
| `completed_at`              | `TIMESTAMP`       | NULL     | `NULL`            |                                                                               |                                               |
| `cancelled_at`              | `TIMESTAMP`       | NULL     | `NULL`            |                                                                               |                                               |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                                                                               |                                               |


**CHECK additionnel :** `client_id <> artisan_id`

**FK :** les trois vers `users` / `services` en **ON DELETE RESTRICT ON UPDATE CASCADE**.

**Index :**


| Index                                           | Colonnes                           | Usage                |
| ----------------------------------------------- | ---------------------------------- | -------------------- |
| `service_requests_client_created_index`         | `(client_id, created_at)`          | Espace client        |
| `service_requests_artisan_status_created_index` | `(artisan_id, status, created_at)` | Espace artisan       |
| `service_requests_status_created_index`         | `(status, created_at)`             | Admin + statistiques |
| `service_requests_service_id_index`             | `service_id`                       | Statistiques         |


À la création (Laravel) : artisan visible publiquement ; `artisan_services` **et** `services` actifs ; service dans la catégorie du profil.

---



## 9. `request_events`

Journal **append-only**. Pas d’`updated_at`, pas de `metadata`, pas d’événement `received`.


| Colonne              | Type MySQL        | NULL     | Défaut            | Contraintes                                                                       | Commentaire      |
| -------------------- | ----------------- | -------- | ----------------- | --------------------------------------------------------------------------------- | ---------------- |
| `id`                 | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK                                                                                |                  |
| `service_request_id` | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `service_requests.id`                                                        |                  |
| `actor_user_id`      | `BIGINT UNSIGNED` | NULL     | `NULL`            | FK → `users.id`                                                                   | `NULL` = système |
| `event_type`         | `VARCHAR(40)`     | NOT NULL | —                 | `CHECK (event_type IN ('created','accepted','rejected','cancelled','completed'))` |                  |
| `comment`            | `VARCHAR(500)`    | NULL     | `NULL`            |                                                                                   | Motif éventuel   |
| `created_at`         | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                                                                                   |                  |


**FK :**

- `service_request_id` → `service_requests.id` **ON DELETE RESTRICT ON UPDATE CASCADE**
- `actor_user_id` → `users.id` **ON DELETE RESTRICT ON UPDATE CASCADE**

**Index :** `(service_request_id, created_at)`.

Écriture dans la **même transaction** que le changement de `status`. L’admin n’écrit pas `accepted` / `rejected` / `completed`.

---



## 10. `reviews`


| Colonne                     | Type MySQL         | NULL     | Défaut            | Contraintes                                           | Commentaire                                     |
| --------------------------- | ------------------ | -------- | ----------------- | ----------------------------------------------------- | ----------------------------------------------- |
| `id`                        | `BIGINT UNSIGNED`  | NOT NULL | AUTO_INCREMENT    | PK                                                    |                                                 |
| `service_request_id`        | `BIGINT UNSIGNED`  | NOT NULL | —                 | UNIQUE, FK                                            | Un avis max                                     |
| `client_id`                 | `BIGINT UNSIGNED`  | NOT NULL | —                 | FK → `users.id`                                       | Copié depuis la demande, pas depuis le body API |
| `artisan_id`                | `BIGINT UNSIGNED`  | NOT NULL | —                 | FK → `users.id`                                       | Idem                                            |
| `rating`                    | `TINYINT UNSIGNED` | NOT NULL | —                 | `CHECK (rating BETWEEN 1 AND 5)`                      |                                                 |
| `comment`                   | `VARCHAR(500)`     | NULL     | `NULL`            |                                                       |                                                 |
| `moderation_status`         | `VARCHAR(20)`      | NOT NULL | `'published'`     | `CHECK (moderation_status IN ('published','hidden'))` | Défaut selon setting `reviews.auto_publish`     |
| `moderated_at`              | `TIMESTAMP`        | NULL     | `NULL`            |                                                       |                                                 |
| `moderated_by`              | `BIGINT UNSIGNED`  | NULL     | `NULL`            | FK → `users.id`                                       | Admin, visibilité seulement                     |
| `created_at` / `updated_at` | `TIMESTAMP`        | NOT NULL | CURRENT_TIMESTAMP |                                                       |                                                 |


**CHECK :** `client_id <> artisan_id`

**FK :**

- `service_request_id` → `service_requests.id` **ON DELETE RESTRICT**
- `client_id` / `artisan_id` → `users.id` **ON DELETE RESTRICT**
- `moderated_by` → `users.id` **ON DELETE SET NULL**

**Index :** UNIQUE `service_request_id` ; `(artisan_id, moderation_status, created_at)` ; `(client_id, created_at)`.

Demande `completed` + auteur = client de la demande : **Laravel**. Masquage : recalcul des agrégats profil.

---



## 11. `subscription_plans`


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes                 | Commentaire                      |
| --------------------------- | ----------------- | -------- | ----------------- | --------------------------- | -------------------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK                          |                                  |
| `name`                      | `VARCHAR(120)`    | NOT NULL | —                 |                             |                                  |
| `slug`                      | `VARCHAR(140)`    | NOT NULL | —                 | UNIQUE                      |                                  |
| `description`               | `TEXT`            | NULL     | `NULL`            |                             |                                  |
| `price_amount`              | `DECIMAL(10,2)`   | NOT NULL | —                 | `CHECK (price_amount >= 0)` | `0.00` = gratuit possible        |
| `currency`                  | `CHAR(3)`         | NOT NULL | —                 |                             | ISO 4217 ; valeur seed V1 = XOF  |
| `duration_days`             | `INT UNSIGNED`    | NOT NULL | —                 | `CHECK (duration_days > 0)` |                                  |
| `features`                  | `JSON`            | NULL     | `NULL`            |                             | Ex. `{"priority_listing": true}` |
| `is_active`                 | `TINYINT(1)`      | NOT NULL | `1`               |                             | Retrait à la vente               |
| `sort_order`                | `INT UNSIGNED`    | NOT NULL | `0`               |                             |                                  |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                             |                                  |


**Index :** UNIQUE `slug` uniquement (table de quelques lignes).

Pas de table `payments`.

---



## 12. `subscriptions`

Indépendant des `service_requests`. Historique = plusieurs lignes ; **au plus une** `active`.


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes                                                    | Commentaire                       |
| --------------------------- | ----------------- | -------- | ----------------- | -------------------------------------------------------------- | --------------------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK                                                             |                                   |
| `artisan_id`                | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `users.id`                                                | Rôle artisan (Laravel)            |
| `subscription_plan_id`      | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `subscription_plans.id`                                   | Plan au moment de la souscription |
| `status`                    | `VARCHAR(20)`     | NOT NULL | `'pending'`       | `CHECK (status IN ('pending','active','expired','cancelled'))` | Défaut D3 : création `pending`    |
| `starts_at`                 | `TIMESTAMP`       | NULL     | `NULL`            |                                                                | NULL tant que `pending`           |
| `ends_at`                   | `TIMESTAMP`       | NULL     | `NULL`            |                                                                |                                   |
| `cancelled_at`              | `TIMESTAMP`       | NULL     | `NULL`            |                                                                |                                   |
| `active_artisan_id`         | `BIGINT UNSIGNED` | NULL     | généré            | GENERATED STORED, UNIQUE                                       | Voir ci-dessous                   |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                                                                |                                   |


**Colonne générée (un seul abonnement actif) :**

```sql
active_artisan_id BIGINT UNSIGNED
  GENERATED ALWAYS AS (IF(status = 'active', artisan_id, NULL)) STORED
```

`UNIQUE (active_artisan_id)`.

**FK :** `artisan_id` et `subscription_plan_id` **ON DELETE RESTRICT ON UPDATE CASCADE**.

**Index :** `(artisan_id, status)` ; `(status, ends_at)` — job d’expiration et notifs ; UNIQUE `active_artisan_id`.

Renouvellement = **nouvelle ligne**, pas `expired → active`.

Activation : même transaction + `lockForUpdate` (complément du UNIQUE généré).

---



## 13. `notifications`


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes     | Commentaire            |
| --------------------------- | ----------------- | -------- | ----------------- | --------------- | ---------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK              |                        |
| `user_id`                   | `BIGINT UNSIGNED` | NOT NULL | —                 | FK → `users.id` | Destinataire           |
| `type`                      | `VARCHAR(80)`     | NOT NULL | —                 |                 | Ex. `request.accepted` |
| `title`                     | `VARCHAR(180)`    | NOT NULL | —                 |                 |                        |
| `body`                      | `VARCHAR(500)`    | NOT NULL | —                 |                 |                        |
| `data`                      | `JSON`            | NULL     | `NULL`            |                 | Contexte de navigation |
| `read_at`                   | `TIMESTAMP`       | NULL     | `NULL`            |                 | `NULL` = non lue       |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                 |                        |


**FK :** `user_id` → `users.id` **ON DELETE CASCADE ON UPDATE CASCADE**.

**Index :** `(user_id, read_at, created_at)`.

Création **après** succès de la transaction métier. Pas de table morph Laravel en parallèle.

---



## 14. `settings`

Paramètres globaux éditables via `/admin/settings`. Pas un EAV pour le métier entier.


| Colonne                     | Type MySQL        | NULL     | Défaut            | Contraintes                                             | Commentaire                                       |
| --------------------------- | ----------------- | -------- | ----------------- | ------------------------------------------------------- | ------------------------------------------------- |
| `id`                        | `BIGINT UNSIGNED` | NOT NULL | AUTO_INCREMENT    | PK                                                      |                                                   |
| `key`                       | `VARCHAR(100)`    | NOT NULL | —                 | UNIQUE                                                  | Identifiant stable                                |
| `value`                     | `TEXT`            | NOT NULL | —                 |                                                         | Interprété selon `type`                           |
| `type`                      | `VARCHAR(20)`     | NOT NULL | —                 | `CHECK (type IN ('string','boolean','integer','json'))` | Cast Laravel                                      |
| `group`                     | `VARCHAR(50)`     | NOT NULL | —                 |                                                         | Onglet UI (`general`, `reviews`, `subscriptions`) |
| `description`               | `VARCHAR(255)`    | NULL     | `NULL`            |                                                         | Aide admin                                        |
| `updated_by`                | `BIGINT UNSIGNED` | NULL     | `NULL`            | FK → `users.id`                                         | Dernier admin                                     |
| `created_at` / `updated_at` | `TIMESTAMP`       | NOT NULL | CURRENT_TIMESTAMP |                                                         |                                                   |


**FK :** `updated_by` → `users.id` **ON DELETE SET NULL ON UPDATE CASCADE**.

**Index :** UNIQUE `key`.

### Clés seed V1


| `key`                                          | `type`  | `group`         | Défaut           | Rôle                                  |
| ---------------------------------------------- | ------- | --------------- | ---------------- | ------------------------------------- |
| `platform.maintenance_mode`                    | boolean | `general`       | `false`          | Maintenance                           |
| `platform.contact_email`                       | string  | `general`       | *(à renseigner)* | Contact plateforme                    |
| `reviews.auto_publish`                         | boolean | `reviews`       | `true`           | Avis visibles dès création            |
| `artisans.require_subscription_for_visibility` | boolean | `subscriptions` | `false`          | D2 : `verified` suffit tant que false |
| `subscriptions.expiry_warning_days`            | integer | `subscriptions` | `7`              | Notif avant `ends_at`                 |


Ne pas stocker ici les textes légaux longs ni les plans tarifaires (déjà `subscription_plans`).

---



## Synthèse `ON DELETE`


| FK                                                                       | ON DELETE    |
| ------------------------------------------------------------------------ | ------------ |
| Profil, demandes, avis, abonnements, événements → `users`                | **RESTRICT** |
| Catalogue référencé (`category_id`, `service_id` sur demandes / profils) | **RESTRICT** |
| `locations`, `achievements`, `artisan_services` → profil                 | **CASCADE**  |
| `request_events` → demande                                               | **RESTRICT** |
| `notifications` → user                                                   | **CASCADE**  |
| `reviews.service_request_id`                                             | **RESTRICT** |
| `achievements.service_id`                                                | **SET NULL** |
| `reviews.moderated_by`, `settings.updated_by`                            | **SET NULL** |


Aucune suppression physique d’utilisateur, demande, avis ou événement en flux V1.

---



## Recalcul `rating_average` / `reviews_count`

Pour l’artisan cible (`reviews.artisan_id`) :

```text
reviews_count  = COUNT(*) WHERE artisan_id = ? AND moderation_status = 'published'
rating_average = 0.00 si count = 0
               sinon ROUND(AVG(rating), 2)
```

Déclencheurs applicatifs (même transaction, `lockForUpdate` sur le profil) :

- INSERT d’un avis `published`
- `published` ↔ `hidden`

Pas d’incrément manuel. Pas de prise en compte des avis `hidden`.

---



## Tables volontairement absentes


| Table                                | Motif                           |
| ------------------------------------ | ------------------------------- |
| `client_profiles`, `admins`, `roles` | Couverts par `users.role`       |
| `payments`, `wallets`                | Hors périmètre                  |
| `messages`                           | Pas de chat V1                  |
| `service_request_photos`             | JSON `photo_paths`              |
| `statistics`                         | Agrégats SQL                    |
| `review_reports`                     | Modération via `/admin/reviews` |


---



## Éléments retirés par l’audit (ne pas réintroduire en V1)

- `users.deleted_at`
- `artisan_profiles.is_available`, `city`, `profession_label`
- `locations.radius_km`
- `achievements.category_id`
- `request_events.metadata` et `event_type = received`

---



## Décisions produit hors schéma (défauts)

Voir `database-rules.md` § À DÉCIDER (D2–D10).  
Le schéma ci-dessus est migrable avec ces défauts ; D4 (`currency` seed) et D2 (setting déjà prévu) ne changent pas les colonnes.  
D4 est fixé à `XOF` pour le V1.