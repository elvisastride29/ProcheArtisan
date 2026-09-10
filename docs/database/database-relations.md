# ProcheArtisan — Relations du modèle de données

Document de référence des cardinalités **V1 aligné sur l’audit**. Colonnes : `database-schema.md`.

Légende : **1:1** · **1:N** · **N:N** (table de liaison).  
FK = `BIGINT UNSIGNED` vers la PK cible, sauf mention contraire.

---

## Distinctions d’acteurs (`users`)

Tous les acteurs sont des lignes de `users`. Le rôle n’est pas une table.

| Rôle | `users.role` | Profil métier | Crée des demandes | Reçoit des demandes | Abonnement | Administration | Modifie `settings` |
|---|---|---|---|---|---|---|---|
| Client | `client` | Non | Oui | Non | Non | Non | Non |
| Artisan | `artisan` | 1:1 `artisan_profiles` | Non (V1) | Oui | Oui | Non | Non |
| Administrateur | `admin` | Non | Non | Non | Non | Oui | Oui |

Filtres de rôle sur les FK vers `users` : **Laravel** (MySQL n’exprime pas « FK vers users WHERE role = … »).

Filet SQL complémentaire : `CHECK (client_id <> artisan_id)` sur `service_requests` et `reviews`.

Inscription artisan (D1) :

1. Étape Compte → `users` (`role = artisan`)
2. Étape Activité → `artisan_profiles` (`category_id` NOT NULL), même transaction que les données d’activité

Un user artisan **sans** profil n’est possible que entre ces deux étapes ; hors recherche, non validable.

---

## 1. Relations 1:1

### 1.1 `users` ↔ `artisan_profiles`

| | |
|---|---|
| FK | `artisan_profiles.user_id` → `users.id` |
| Contrainte | `UNIQUE (user_id)` |
| Cardinalité | 1 artisan ↔ 1 profil ; client/admin ↔ 0 profil |
| ON DELETE | `RESTRICT` |
| Explication | Un seul profil professionnel par compte artisan. Le rôle artisan est contrôlé à l’écriture (Laravel). |

### 1.2 `service_requests` ↔ `reviews`

| | |
|---|---|
| FK | `reviews.service_request_id` → `service_requests.id` |
| Contrainte | `UNIQUE (service_request_id)` |
| Cardinalité | 1 demande ↔ 0 ou 1 avis |
| ON DELETE | `RESTRICT` |
| Explication | Jamais deux avis. Éligibilité `status = completed` : Laravel. |

---

## 2. Relations 1:N

### 2.1 `users` (client) → `service_requests`

| | |
|---|---|
| FK | `service_requests.client_id` → `users.id` |
| ON DELETE | `RESTRICT` |
| Explication | Une demande a un seul client. |

### 2.2 `users` (artisan) → `service_requests`

| | |
|---|---|
| FK | `service_requests.artisan_id` → `users.id` |
| ON DELETE | `RESTRICT` |
| Explication | Une demande a un seul artisan. Pas d’appel d’offres multi-artisans. |

### 2.3 `services` → `service_requests`

| | |
|---|---|
| FK | `service_requests.service_id` → `services.id` |
| ON DELETE | `RESTRICT` |
| Explication | L’historique conserve le `service_id` si le catalogue est ensuite désactivé. |

### 2.4 `service_requests` → `request_events`

| | |
|---|---|
| FK | `request_events.service_request_id` → `service_requests.id` |
| ON DELETE | **RESTRICT** |
| Explication | Journal dépendant de la demande. RESTRICT interdit d’effacer une demande encore historisée (flux V1 : on n’efface jamais la demande). |

### 2.5 `users` → `request_events` (acteur)

| | |
|---|---|
| FK | `request_events.actor_user_id` → `users.id` |
| ON DELETE | `RESTRICT` |
| Cardinalité | Optionnelle (`NULL` = système) |
| Explication | Client : `created`, `cancelled`. Artisan destinataire : `accepted`, `rejected`, `completed`. L’admin n’est pas acteur de ces types. |

### 2.6 `users` (client) → `reviews`

| | |
|---|---|
| FK | `reviews.client_id` → `users.id` |
| ON DELETE | `RESTRICT` |
| Explication | Doit égaler `service_requests.client_id` (Laravel). |

### 2.7 `users` (artisan) → `reviews`

| | |
|---|---|
| FK | `reviews.artisan_id` → `users.id` |
| ON DELETE | `RESTRICT` |
| Explication | Dénormalisé pour listes / agrégats. Doit égaler `service_requests.artisan_id`. |

### 2.8 `users` (admin) → `reviews` (modération)

| | |
|---|---|
| FK | `reviews.moderated_by` → `users.id` |
| ON DELETE | `SET NULL` |
| Explication | Traçabilité de `hidden` / republish. Pas d’édition de `rating` / `comment`. |

### 2.9 `categories` → `services`

| | |
|---|---|
| FK | `services.category_id` → `categories.id` |
| ON DELETE | `RESTRICT` |
| Explication | Un service a une seule catégorie. |

### 2.10 `categories` → `artisan_profiles`

| | |
|---|---|
| FK | `artisan_profiles.category_id` → `categories.id` |
| ON DELETE | `RESTRICT` |
| Explication | Un artisan, un métier V1. Catégorie inactive : plus de **nouveaux** profils (Laravel), profils existants conservés. |

### 2.11 `artisan_profiles` → `locations`

| | |
|---|---|
| FK | `locations.artisan_profile_id` → `artisan_profiles.id` |
| ON DELETE | `CASCADE` |
| Explication | Composition du profil. Ville publique = ligne `is_primary`. |
| Intégrité | UNIQUE généré `primary_profile_id` : au plus une zone principale. |

### 2.12 `artisan_profiles` → `achievements`

| | |
|---|---|
| FK | `achievements.artisan_profile_id` → `artisan_profiles.id` |
| ON DELETE | `CASCADE` |
| Explication | Portfolio. Pas de FK catégorie (catégorie = celle du profil). |

### 2.13 `services` → `achievements` (optionnel)

| | |
|---|---|
| FK | `achievements.service_id` → `services.id` |
| ON DELETE | `SET NULL` |
| Explication | Illustration d’un service ; le portfolio survit à une désactivation catalogue (on SET NULL seulement en cas de DELETE, interdit si référencé ailleurs ; ici SET NULL si le service était physiquement retiré — en V1 on désactive plutôt). |

### 2.14 `subscription_plans` → `subscriptions`

| | |
|---|---|
| FK | `subscriptions.subscription_plan_id` → `subscription_plans.id` |
| ON DELETE | `RESTRICT` |
| Explication | Plan désactivé (`is_active = 0`), jamais détruit s’il a un historique. |

### 2.15 `users` (artisan) → `subscriptions`

| | |
|---|---|
| FK | `subscriptions.artisan_id` → `users.id` |
| ON DELETE | `RESTRICT` |
| Explication | Plusieurs périodes dans le temps. **Aucune** FK vers `service_requests`. |
| Intégrité | UNIQUE généré `active_artisan_id` : au plus une ligne `active`. |

### 2.16 `users` → `notifications`

| | |
|---|---|
| FK | `notifications.user_id` → `users.id` |
| ON DELETE | `CASCADE` |
| Explication | Toujours nominative. Contexte métier dans JSON `data`, pas de morph. |

### 2.17 `users` (admin) → `settings`

| | |
|---|---|
| FK | `settings.updated_by` → `users.id` |
| ON DELETE | `SET NULL` |
| Cardinalité | 1:N optionnelle |
| Explication | Traçabilité des paramètres globaux. Les lignes `settings` ne « appartiennent » pas à un user. |

---

## 3. Relations N:N

### 3.1 `artisan_profiles` ↔ `services` via `artisan_services`

| | |
|---|---|
| FK | `artisan_profile_id` → `artisan_profiles.id` (**CASCADE**) ; `service_id` → `services.id` (**RESTRICT**) |
| UNIQUE | `(artisan_profile_id, service_id)` |
| Explication | Un artisan propose N services ; un service est offert par N artisans. `is_active` retire l’offre sans casser l’historique des demandes. |

Règle Laravel : `services.category_id = artisan_profiles.category_id` ; pour une **nouvelle** demande, offre **et** catalogue `is_active = 1`.

Pas d’autre N:N en V1.

---

## 4. Relations volontairement absentes

| Relation | Motif |
|---|---|
| `users` N:N `roles` | Un rôle scalaire |
| `service_requests` ↔ paiements | Hors périmètre |
| Chat client ↔ artisan | Hors V1 |
| `subscriptions` ↔ `service_requests` | Abonnement = plateforme |
| `achievements` ↔ `categories` | Retiré (M19) ; catégorie = profil |
| `artisan_profiles.city` autonome | Retiré (M17) ; ville = `locations` primaire |
| Admin acteur `accepted` / `rejected` | Supervision seulement |

---

## 5. Graphe des dépendances FK

```text
categories ──1:N──► services ──1:N──► artisan_services ◄── artisan_profiles
     │                  │                                      │
     │                  ├──────────► service_requests          ├── locations
     │                  └──────────► achievements (opt.)       ├── achievements
     └──1:N──► artisan_profiles                                └── (1:1) users

users ── client_id / artisan_id ──► service_requests ──► request_events
users ── client_id / artisan_id / moderated_by ──► reviews
users ── artisan_id ──► subscriptions ◄── subscription_plans
users ── user_id ──► notifications
users ── updated_by ──► settings
```

---

## 6. Diagramme ERD (Mermaid)

```mermaid
erDiagram
    users ||--o| artisan_profiles : "profil si artisan"
    users ||--o{ service_requests : "client_id"
    users ||--o{ service_requests : "artisan_id"
    users ||--o{ request_events : "actor_user_id"
    users ||--o{ reviews : "client_id"
    users ||--o{ reviews : "artisan_id"
    users ||--o{ reviews : "moderated_by"
    users ||--o{ subscriptions : "artisan_id"
    users ||--o{ notifications : "recoit"
    users ||--o{ settings : "updated_by"

    artisan_profiles }o--|| categories : "category_id"
    artisan_profiles ||--o{ artisan_services : "propose"
    artisan_profiles ||--o{ locations : "intervient"
    artisan_profiles ||--o{ achievements : "portfolio"

    categories ||--o{ services : "contient"

    services ||--o{ artisan_services : "est_propose"
    services ||--o{ service_requests : "concerne"
    services ||--o{ achievements : "illustre"

    service_requests ||--o{ request_events : "historique"
    service_requests ||--o| reviews : "avis unique"

    subscription_plans ||--o{ subscriptions : "souscrit"

    users {
        bigint id PK
        varchar role
        varchar email UK
        varchar account_status
    }

    artisan_profiles {
        bigint id PK
        bigint user_id FK_UK
        bigint category_id FK
        varchar verification_status
        decimal rating_average
        int reviews_count
    }

    categories {
        bigint id PK
        varchar slug UK
        boolean is_active
    }

    services {
        bigint id PK
        bigint category_id FK
        varchar slug
        boolean is_active
    }

    artisan_services {
        bigint id PK
        bigint artisan_profile_id FK
        bigint service_id FK
        boolean is_active
    }

    locations {
        bigint id PK
        bigint artisan_profile_id FK
        varchar city
        boolean is_primary
        bigint primary_profile_id UK
    }

    achievements {
        bigint id PK
        bigint artisan_profile_id FK
        bigint service_id FK
        varchar publication_status
        varchar image_path
    }

    service_requests {
        bigint id PK
        bigint client_id FK
        bigint artisan_id FK
        bigint service_id FK
        varchar status
    }

    request_events {
        bigint id PK
        bigint service_request_id FK
        bigint actor_user_id FK
        varchar event_type
    }

    reviews {
        bigint id PK
        bigint service_request_id FK_UK
        bigint client_id FK
        bigint artisan_id FK
        tinyint rating
        varchar moderation_status
    }

    subscription_plans {
        bigint id PK
        varchar slug UK
        decimal price_amount
        char currency
        int duration_days
    }

    subscriptions {
        bigint id PK
        bigint artisan_id FK
        bigint subscription_plan_id FK
        varchar status
        bigint active_artisan_id UK
        timestamp starts_at
        timestamp ends_at
    }

    notifications {
        bigint id PK
        bigint user_id FK
        varchar type
        timestamp read_at
    }

    settings {
        bigint id PK
        varchar key UK
        text value
        varchar type
        varchar group
        bigint updated_by FK
    }
```

---

## 7. Cardinalités et filets SQL

| Règle | Traduction |
|---|---|
| Un user = un rôle | `users.role` + CHECK |
| Un artisan = un profil | `UNIQUE(user_id)` ; création à l’étape Activité |
| Une demande = 1 client + 1 artisan + 1 service | Trois FK NOT NULL + `CHECK (client_id <> artisan_id)` |
| Une demande = 0..1 avis | `UNIQUE(service_request_id)` + même CHECK |
| N services / artisan | `artisan_services` |
| N zones / 1 principale | `locations` + UNIQUE `primary_profile_id` généré |
| N abonnements / 1 actif | `subscriptions` + UNIQUE `active_artisan_id` généré |
| Notifications nominatives | `notifications.user_id` NOT NULL |
| Paramètres globaux | `settings.key` UNIQUE, pas de FK métier obligatoire |

Les machines à états (demandes, abonnements, validation artisan) restent des **services Laravel**, en plus de ces contraintes.
