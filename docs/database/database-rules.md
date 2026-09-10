# ProcheArtisan — Règles d’intégrité et règles métier (base de données)

Ce document complète `database-schema.md` et `database-relations.md`.  
L’audit détaillé est dans `database-audit.md`.

Il distingue :

1. **Règles d’intégrité** — ce que MySQL doit garantir (PK, FK, UNIQUE, CHECK, ON DELETE).
2. **Règles métier** — ce que Laravel doit garantir (rôles, transitions, habilitations). MySQL ne peut pas tout exprimer.
3. **Décisions finales V1** — classification VALIDÉ / À MODIFIER / À DÉCIDER (fin de document).

Les transitions de statut des demandes sont **contrôlées côté Laravel**. Angular n’impose jamais un statut arbitraire.

---



## 1. Principes généraux


| Principe                       | Application V1                                                    |
| ------------------------------ | ----------------------------------------------------------------- |
| Un utilisateur = un seul rôle  | `users.role` ∈ {`client`, `artisan`, `admin`}                     |
| Pas de paiement client–artisan | Aucune table ni colonne de montant de prestation                  |
| Abonnement ≠ prestation        | `subscriptions` n’a aucune FK vers `service_requests`             |
| Historique conservé            | Pas de suppression physique des demandes, avis, événements        |
| Catalogue désactivable         | `categories.is_active` / `services.is_active` plutôt que DELETE   |
| Fichiers hors BDD              | Chemins Storage uniquement                                        |
| Notifications réelles          | Une notification = un événement système déjà survenu              |
| Admin = superviseur            | L’admin ne devient pas l’acteur qui accepte ou refuse une demande |


---



## 2. Intégrité référentielle et suppressions



### 2.1 Ce qui est interdit

- Supprimer un `users` encore référencé par des demandes, avis, abonnements ou événements (`ON DELETE RESTRICT`).
- Supprimer une `categories` ou un `services` encore référencé par des demandes (`RESTRICT`).
- Supprimer un `subscription_plans` encore référencé par des `subscriptions`.
- Effacer un avis en cascade depuis une demande (`reviews` en `RESTRICT`).



### 2.2 Soft delete

**Recommandé :** `deleted_at` sur `users` uniquement en V1.

- Les listes et l’auth ignorent les comptes soft-deleted.
- Les FK historiques restent valides (la ligne existe toujours).
- Les demandes / avis **ne sont pas** soft-deleted : leur cycle de vie est le `status` / la modération.

**Alternative :** soft delete aussi sur `service_requests` — utile seulement si l’UI doit « cacher » une demande sans la conserver dans l’historique métier. Le cahier des charges prévoit un historique : **ne pas** masquer silencieusement.

**Alternative RGPD :** anonymiser (`first_name`, `email`, `phone` → valeurs neutres) plutôt que DELETE, afin de conserver les FK. À valider juridiquement ; non implémenté tant que non demandé.

### 2.3 Composition (CASCADE)

CASCADE uniquement lorsque la cible **n’a pas de sens** sans le parent :

- zones, réalisations, `artisan_services` si le **profil** est physiquement détruit ;
- `request_events` si la demande est physiquement détruite (flux non prévu) ;
- `notifications` si le compte est physiquement détruit.

En production V1, ces CASCADE sont un **filet de sécurité**, pas un cas d’usage.

---



## 3. Utilisateurs et rôles



### 3.1 Un seul rôle


| Règle                                                  | Niveau                                           |
| ------------------------------------------------------ | ------------------------------------------------ |
| `role` obligatoire et parmi les 3 valeurs              | SQL CHECK + enum PHP                             |
| Un compte ne peut pas être à la fois client et artisan | Pas de table de rôles multiples                  |
| L’e-mail est unique tous rôles confondus               | UNIQUE `users.email`                             |
| Le rôle ne change pas en V1                            | Règle applicative (pas d’endpoint de conversion) |


Si un artisan veut aussi demander une prestation en tant que client, **ce n’est pas prévu**. Créer un second compte avec un autre e-mail serait un contournement, pas une fonctionnalité.

### 3.2 Compte vs validation artisan

Deux axes **indépendants** :


| Axe                        | Colonne                                | Valeurs                                        | Effet                                                     |
| -------------------------- | -------------------------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| Accès au compte            | `users.account_status`                 | `active`, `suspended`                          | Connexion autorisée ou non (tous rôles)                   |
| Validation professionnelle | `artisan_profiles.verification_status` | `pending`, `verified`, `rejected`, `suspended` | Visibilité publique / éligibilité à recevoir des demandes |


Un artisan `pending` **peut** se connecter pour compléter son profil, sauf si `account_status = suspended`.

Un artisan `rejected` ou `suspended` (profil) **ne doit pas** apparaître dans la recherche publique.

### 3.3 Règles par acteur

**Client**

- Pas de `artisan_profiles`.
- Peut créer des `service_requests` uniquement vers un artisan visible selon les règles de publication.
- Peut annuler une demande **uniquement** si le statut le permet (`pending` ou `accepted`).
- Peut créer un `reviews` uniquement pour **ses** demandes `completed` sans avis existant.
- Peut gérer son profil (`users`) et ses notifications.

**Artisan**

- Doit posséder **exactement un** `artisan_profiles` (UNIQUE `user_id`).
- Doit être rattaché à **une** catégorie.
- Doit pouvoir proposer **un ou plusieurs** services de **sa** catégorie (via `artisan_services`).
- Doit pouvoir définir **une zone principale** et des zones secondaires (`locations`).
- Seul l’artisan **destinataire** (`service_requests.artisan_id = auth.id`) peut `accepted` / `rejected` / `completed`.
- Gère son abonnement plateforme ; celui-ci n’accepte ni n’exécute une demande.

**Administrateur**

- Pas de profil artisan, pas d’abonnement, pas de demande en son nom.
- Valide / refuse / suspend des artisans (`verification_status`).
- Peut suspendre un compte (`account_status`).
- Supervise les demandes **sans** en changer le statut à la place des parties (V1).
- Peut masquer un avis (`moderation_status = hidden`) **sans** modifier `rating` ni `comment`.
- Gère catégories, services, plans d’abonnement.

---



## 4. Profil artisan et visibilité publique



### 4.1 Obligation de profil


| Règle                                   | Garantie                                        |
| --------------------------------------- | ----------------------------------------------- |
| Tout `users.role = artisan` a un profil | Transaction d’inscription + contrôle applicatif |
| Un non-artisan n’a pas de profil        | Contrôle à l’écriture de `artisan_profiles`     |
| Un seul profil par artisan              | UNIQUE `user_id`                                |




### 4.2 Validation avant visibilité

Cycle :

```text
Compte créé → Profil pending → Décision admin
                              ├─ verified
                              ├─ rejected
                              └─ (plus tard) suspended / réactivation vers verified
```

**Recommandé pour la recherche publique (AND logique) :**

1. `users.deleted_at IS NULL`
2. `users.account_status = 'active'`
3. `users.role = 'artisan'`
4. `artisan_profiles.verification_status = 'verified'`
5. *(si validé fonctionnellement)* un `subscriptions` `active` dont `starts_at <= now < ends_at`

Le point 5 **n’est pas tranché** par le cahier des charges (« peuvent conditionner la visibilité »). Voir questions.

### 4.3 Badge « vérifié »

Le badge public correspond à `verification_status = verified`.  
Il **ne** reflète **pas** l’abonnement.

### 4.4 Catégorie et services

- Une catégorie inactive : plus de **nouveaux** rattachements ; les profils existants restent.
- Un artisan ne propose que des services dont `services.category_id = artisan_profiles.category_id`.
- Un service inactif : plus proposé à la sélection, mais les demandes historiques gardent le `service_id`.
- Retrait d’offre artisan : `artisan_services.is_active = 0` plutôt que DELETE (lisibilité d’historique).



### 4.5 Zones

- Au moins une zone en fin d’inscription (cahier des charges, étape « Zone d’intervention »).
- Exactement une zone avec `is_primary = 1` (contrainte **applicative** : MySQL n’a pas d’index unique partiel).
- `radius_km` reste NULL tant que le rayon n’est pas une fonctionnalité réelle.
- Pas de GPS obligatoire.



### 4.6 Réalisations

- Image = fichier + `image_path`.
- Le public ne voit que `publication_status = published`.
- `service_id` / `category_id` optionnels ; s’ils sont remplis, cohérence métier (service ∈ catégorie) côté Laravel.



### 4.7 Notes agrégées

- `rating_average` et `reviews_count` ne comptent que les avis `moderation_status = published`.
- Recalcul dans la **même transaction** que l’écriture / masquage d’un avis.
- Un avis `hidden` est retiré du calcul (le UNIQUE sur la demande demeure : on ne recrée pas un avis).

---



## 5. Demandes de prestation



### 5.1 Structure


| Règle            | Détail                                                  |
| ---------------- | ------------------------------------------------------- |
| Un client        | `client_id` NOT NULL, rôle client                       |
| Un artisan       | `artisan_id` NOT NULL, rôle artisan, distinct du client |
| Un service       | `service_id` NOT NULL                                   |
| Pas de prix      | Aucune colonne montant                                  |
| Snapshot contact | `client_*_snapshot` figés à la création                 |
| Photos           | JSON de chemins, optionnel                              |


À la création, Laravel doit aussi vérifier :

- artisan publiquement éligible (règles §4.2) ;
- le service est actif **et** proposé (`artisan_services` actif) par cet artisan ;
- le client n’envoie pas une demande à lui-même (impossible tant que les rôles sont exclusifs).



### 5.2 Statuts V1 (source de vérité)

Colonne `service_requests.status` :

```text
pending | accepted | rejected | completed | cancelled
```

`request_events` est le **journal**, pas un second statut concurrent.  
En cas d’écart, on considère un **bug** : écriture toujours dans une transaction unique (update status + insert event + timestamps `*_at`).

### 5.3 Transitions autorisées

```text
                ┌──────────► rejected
                │
created ──► pending ──► accepted ──► completed ──► (avis possible)
                │            │
                └────────────┴──► cancelled
```


| Depuis       | Vers        | Acteur autorisé                   | Condition                                                 |
| ------------ | ----------- | --------------------------------- | --------------------------------------------------------- |
| *(création)* | `pending`   | Client                            | Artisan éligible, service offert                          |
| `pending`    | `accepted`  | Artisan destinataire uniquement   | —                                                         |
| `pending`    | `rejected`  | Artisan destinataire uniquement   | Motif optionnel / à valider                               |
| `pending`    | `cancelled` | Client auteur                     | —                                                         |
| `accepted`   | `completed` | Artisan destinataire uniquement   | Prestation réalisée (déclaration artisan)                 |
| `accepted`   | `cancelled` | Client auteur **et/ou** artisan ? | **À valider** (cahier : `pending / accepted → cancelled`) |
| `rejected`   | *aucun*     | —                                 | État terminal                                             |
| `completed`  | *aucun*     | —                                 | État terminal (l’avis n’est pas un statut de demande)     |
| `cancelled`  | *aucun*     | —                                 | État terminal                                             |


Interdit :

- le client accepte / refuse / termine ;
- l’artisan annule à la place du client **sauf** si la règle d’annulation artisan est validée ;
- l’admin écrit `accepted` / `rejected` / `completed` ;
- le frontend envoie un statut hors table ;
- sauter `accepted` pour aller à `completed` ;
- réouvrir une demande terminale.



### 5.4 Événements

Types V1 : `created`, `accepted`, `rejected`, `cancelled`, `completed`.


| Règle       | Détail                                                                                                                                                                                                                                                    |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Append-only | Pas d’UPDATE métier sur `request_events`                                                                                                                                                                                                                  |
| UI honnête  | N’afficher que des lignes existantes                                                                                                                                                                                                                      |
| Acteur      | `actor_user_id` = utilisateur réel ; admin hors accept/refus                                                                                                                                                                                              |
| `received`  | **Recommandé :** ne pas dupliquer `created` si aucun traitement asynchrone distinct. La notification « nouvelle demande » suffit. `received` reste dans le CHECK pour compatibilité cahier des charges si un worker d’accusé d’enregistrement est ajouté. |




### 5.5 Annulation

Autorisée au moins depuis `pending` (client).  
Depuis `accepted`, le cahier des charges l’autorise au niveau du graphe de statuts, **sans** préciser qui (client, artisan, les deux) ni le délai. Voir questions.

Après `cancelled` : pas d’avis.

---



## 6. Avis


| Règle                                         | Niveau                                                       |
| --------------------------------------------- | ------------------------------------------------------------ |
| Un avis ⇔ une demande                         | UNIQUE `service_request_id`                                  |
| Demande `completed`                           | Applicatif (+ trigger optionnel plus tard)                   |
| Auteur = client de la demande                 | `reviews.client_id = service_requests.client_id`             |
| Cible = artisan de la demande                 | `reviews.artisan_id = service_requests.artisan_id`           |
| Note 1–5                                      | CHECK SQL                                                    |
| Commentaire ≤ 500 caractères                  | `VARCHAR(500)` + validation Laravel                          |
| Un seul avis, pas d’édition client après coup | **Recommandé :** pas d’update du contenu par le client en V1 |
| Admin                                         | Change `moderation_status` seulement                         |


Pas d’avis sur `pending`, `accepted`, `rejected`, `cancelled`.

**Recommandé :** publication immédiate (`published`).  
**Alternative :** file `pending` de modération a priori — seulement si le produit l’exige.

Un avis masqué :

- reste unique pour la demande (le client **ne** peut **pas** en déposer un second) ;
- disparaît du profil public et du calcul de moyenne.

---



## 7. Abonnements plateforme


| Règle                            | Détail                                                                           |
| -------------------------------- | -------------------------------------------------------------------------------- |
| Réservés aux artisans            | `subscriptions.artisan_id` rôle artisan                                          |
| Indépendants des demandes        | Aucune FK croisée                                                                |
| Pas de commission sur prestation | —                                                                                |
| Pas de portefeuille              | —                                                                                |
| Plan désactivable                | `is_active = 0`, historique conservé                                             |
| Prix sur le **plan**             | `price_amount` + `currency` ; pas de copie obligatoire sur `subscriptions` en V1 |


**Historique vs snapshot du prix :**

- **Recommandé V1 :** le prix lu est celui du plan actuel pour l’affichage boutique ; pour une souscription déjà créée, on s’appuie sur `subscription_plan_id` + dates. Si les prix changent souvent, **alternative** : colonnes `price_amount_snapshot` / `currency_snapshot` sur `subscriptions`. À ajouter seulement si les plans seront retravaillés en cours de route.

**Un seul abonnement actif :**

- Contrôle Laravel à l’activation.
- Un job (plus tard) passe `active` → `expired` quand `ends_at <= now`.
- `pending` = en attente de confirmation (ex. validation admin du paiement hors passerelle).

L’abonnement **n’autorise pas** à accepter une demande à la place des règles de statut. Il peut seulement influer sur la **visibilité** ou des avantages (priorité d’affichage, etc.), selon décision produit.

---



## 8. Notifications


| Règle                            | Détail                                                             |
| -------------------------------- | ------------------------------------------------------------------ |
| Destinataire obligatoire         | `user_id` NOT NULL                                                 |
| Déclenchée par un vrai événement | Création après succès de la transaction métier                     |
| Pas de notification « démo »     | Interdit en UI et en seed de production                            |
| Lecture                          | `read_at` NULL / timestamp ; pas de suppression métier obligatoire |


Exemples de `type` stables (contrat applicatif, pas des tables) :


| Type                                                        | Destinataire                                         |
| ----------------------------------------------------------- | ---------------------------------------------------- |
| `request.created`                                           | Artisan                                              |
| `request.accepted` / `rejected` / `cancelled` / `completed` | Client (et artisan si annulation par l’autre partie) |
| `review.created`                                            | Artisan                                              |
| `review.invite`                                             | Client après `completed`                             |
| `profile.verified` / `rejected` / `suspended`               | Artisan                                              |
| `subscription.expiring` / `expired`                         | Artisan                                              |
| `artisan.pending`                                           | Admin                                                |


Les messages sont persistés (titre + corps) pour rester lisibles même si le template change plus tard.

---



## 9. Catalogue (catégories et services)


| Règle                    | Détail                                                     |
| ------------------------ | ---------------------------------------------------------- |
| 1 catégorie → N services | FK `services.category_id`                                  |
| Slug unique              | Catégorie : unique global ; service : unique par catégorie |
| Désactivation            | `is_active` ; pas de DELETE si historique                  |
| Admin seul               | Écriture catalogue                                         |


---



## 10. Statuts : récapitulatif et choix Laravel


| Entité         | Colonne                | Valeurs V1                                                              |
| -------------- | ---------------------- | ----------------------------------------------------------------------- |
| Compte         | `users.account_status` | `active`, `suspended`                                                   |
| Profil artisan | `verification_status`  | `pending`, `verified`, `rejected`, `suspended`                          |
| Demande        | `status`               | `pending`, `accepted`, `rejected`, `completed`, `cancelled`             |
| Événement      | `event_type`           | `created`, `received`, `accepted`, `rejected`, `cancelled`, `completed` |
| Réalisation    | `publication_status`   | `draft`, `published`                                                    |
| Avis           | `moderation_status`    | `published`, `hidden`                                                   |
| Abonnement     | `status`               | `pending`, `active`, `expired`, `cancelled`                             |
| Rôle           | `users.role`           | `client`, `artisan`, `admin`                                            |


**Stockage recommandé :** `VARCHAR` + `CHECK` MySQL + **PHP backed enum** + cast Eloquent.  
Les machines à états (transitions) vivent dans des services Laravel, pas dans des triggers complexes (triggers = option de durcissement ultérieure, plus difficiles à tester).

---



## 11. Données historiques vs données vivantes


| Vivant (peut changer)                        | Historique (figé)                                                         |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| `users.phone`, e-mail, nom                   | `service_requests.client_*_snapshot`                                      |
| `artisan_profiles.description`, photo, zones | Demande : service_id, titre, description, ville                           |
| `subscription_plans.price_amount`            | Période `starts_at` / `ends_at` déjà écoulée                              |
| `services.name`                              | La demande garde l’id ; un rename catalogue change l’affichage historique |


**Recommandé V1 :** snapshot **client** sur la demande (contact opérationnel). Pas de snapshot du libellé de service (le catalogue V1 sera peu volatile).  
**Alternative :** snapshot `service_name` sur la demande si le catalogue est souvent renommé.

`request_events` et `reviews.comment` / `rating` sont immuables après insertion (hors `moderation_status`).

---



## 12. Index et volumétrie (recherche)

La recherche artisans est **paginée serveur**. Index minimaux :

- `(verification_status, category_id, rating_average)` sur `artisan_profiles`
- `locations.city`
- `artisan_services (service_id, artisan_profile_id)` déjà couvert par UNIQUE inverse + index `service_id`
- demandes artisan : `(artisan_id, status, created_at)`
- notifications : `(user_id, read_at, created_at)`

Pas de FULLTEXT obligatoire en V1 (recherche métier = catégorie / service / ville / note / vérifié).

---



## 13. Sécurité liée aux données


| Règle                     | Détail                                                                      |
| ------------------------- | --------------------------------------------------------------------------- |
| Mot de passe              | Hash Laravel uniquement ; jamais sélectionné dans les ressources API        |
| Tokens Sanctum            | Table framework, pas le modèle métier                                       |
| Autorisation              | Chaque écriture vérifie rôle **et** possession (ex. `artisan_id = auth.id`) |
| Uploads                   | Extensions / poids / MIME côté Laravel ; chemins relatifs en BDD            |
| Pas de confiance frontend | `status`, `rating`, `role` recalculés / validés serveur                     |


---



## 14. Décisions techniques déjà tranchées (non arbitraires produit)

Ces choix sont **techniques**, alignés Laravel/MySQL, et n’attendent pas de validation fonctionnelle :

- PK `BIGINT UNSIGNED`, InnoDB, `utf8mb4`
- Statuts en `VARCHAR` + CHECK + enum PHP (pas ENUM MySQL)
- Acteurs des demandes = `users.id`
- Pivot N:N `artisan_services`
- UNIQUE avis / demande
- JSON pour photos de demande et spécialités
- Pas de tables paiement / chat / stats matérielles
- `ON DELETE` : RESTRICT sur l’historique, CASCADE sur la composition du profil

---



# Décisions finales V1

Source : audit `docs/database/database-audit.md`.  
**Appliqué** dans `database-schema.md` et `database-relations.md` : M1–M19 et défaut D1 (`category_id` NOT NULL, profil créé à l’étape Activité). Les items ci-dessous restent la trace de l’audit. Pas de migrations Laravel à ce stade.

---



## VALIDÉ

Ces points peuvent être considérés comme figés pour le V1. Ils n’attendent plus de débat produit.


| #   | Décision                                                                                                                                                                                                                                            |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| V1  | 13 tables métier cœur conservées : `users`, `artisan_profiles`, `categories`, `services`, `artisan_services`, `locations`, `achievements`, `service_requests`, `request_events`, `reviews`, `subscription_plans`, `subscriptions`, `notifications`. |
| V2  | Un utilisateur = un seul rôle (`client` | `artisan` | `admin`), immuable. Pas de table `roles` / Spatie.                                                                                                                                            |
| V3  | Client et admin : pas de table profil dédiée. Artisan : `artisan_profiles` 1:1 (`UNIQUE user_id`).                                                                                                                                                  |
| V4  | Pas de paiement client–artisan, pas de wallet, pas de commission, pas de chat, pas de GPS.                                                                                                                                                          |
| V5  | Abonnements indépendants des demandes (aucune FK croisée).                                                                                                                                                                                          |
| V6  | Statuts stockés en `VARCHAR` + `CHECK` MySQL + enum PHP Eloquent (pas d’`ENUM` MySQL).                                                                                                                                                              |
| V7  | Acteurs des demandes = `users.id` (`client_id`, `artisan_id`).                                                                                                                                                                                      |
| V8  | Un avis max par demande : `UNIQUE(reviews.service_request_id)` ; note 1–5 ; commentaire ≤ 500.                                                                                                                                                      |
| V9  | Admin : modère la **visibilité** d’un avis, ne réécrit ni note ni commentaire.                                                                                                                                                                      |
| V10 | `request_events` append-only ; l’UI n’affiche que des événements persistés.                                                                                                                                                                         |
| V11 | Catalogue : désactivation `is_active`, pas de DELETE si historique (`ON DELETE RESTRICT`).                                                                                                                                                          |
| V12 | Fichiers = chemins Laravel Storage, jamais de base64. Photos de demande = JSON `photo_paths`.                                                                                                                                                       |
| V13 | Notes dénormalisées `rating_average` / `reviews_count` : uniquement avis `published` ; recalcul SQL `COUNT`/`AVG` dans la **même transaction** que création ou modération d’avis.                                                                   |
| V14 | Une catégorie par artisan en V1.                                                                                                                                                                                                                    |
| V15 | Recherche artisans paginée serveur (catégorie, service, ville, note, vérifié).                                                                                                                                                                      |
| V16 | PK `BIGINT UNSIGNED`, InnoDB, `utf8mb4` / `utf8mb4_unicode_ci`.                                                                                                                                                                                     |
| V17 | Pas de table `statistics` : agrégats à la requête.                                                                                                                                                                                                  |
| V18 | Pas de SoftDeletes sur demandes, avis, événements, abonnements, catalogue, profils.                                                                                                                                                                 |
| V19 | Matrice demandes : `pending→accepted|rejected|cancelled` ; `accepted→completed` ; pas de `pending→completed` ; états `rejected`/`completed`/`cancelled` terminaux.                                                                                  |
| V20 | Matrice abonnements : renouvellement = **nouvelle ligne** ; `expired`/`cancelled` terminaux.                                                                                                                                                        |
| V21 | Notifications nominatives (`user_id`) déclenchées après succès de la transaction métier.                                                                                                                                                            |
| V22 | Sanctum / reset password = tables framework, hors document métier.                                                                                                                                                                                  |


---



## À MODIFIER

Écarts entre les documents actuels et le modèle **recommandé pour les migrations**. À répercuter dans `database-schema.md` (et relations / index) après validation de cette liste.


| #   | Élément actuel                                                 | Modification recommandée                                                                                                                                                                                                                                                                | Pourquoi                                                                                                |
| --- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| M1  | Pas de table `settings`                                        | **Ajouter** `settings` (`id`, `key` UNIQUE, `value`, `type`, `group`, `description`, `updated_by` FK `users` ON DELETE SET NULL, timestamps)                                                                                                                                            | L’écran `/admin/settings` du CDC ne peut pas s’appuyer sur `.env` en production.                        |
| M2  | `artisan_profiles.is_available`                                | **Supprimer** la colonne                                                                                                                                                                                                                                                                | Le CDC ne s’engage pas ; champ mort ou fausse fonctionnalité.                                           |
| M3  | `locations.radius_km`                                          | **Supprimer** la colonne                                                                                                                                                                                                                                                                | Pas de rayon / Maps en V1. Ville + quartier suffisent.                                                  |
| M4  | `users.deleted_at`                                             | **Supprimer** SoftDeletes users                                                                                                                                                                                                                                                         | Pas de flux « supprimer le compte » ; `account_status` suffit ; UNIQUE email + soft delete est piégeux. |
| M5  | Index `users_role`, `users_account_status`, `users_deleted_at` | **Remplacer** par `(role, account_status)`                                                                                                                                                                                                                                              | Moins d’index, même usage admin.                                                                        |
| M6  | Index redondants (voir audit §8)                               | **Supprimer** : `verification_status` seul, `services.category_id` seul, `services.is_active` seul, `locations.artisan_profile_id` seul, `achievements` profile seul, `service_requests.status` seul, `request_events.event_type`, `notifications.type`, `subscription_plans.is_active` | Préfixes déjà couverts ou tables trop petites.                                                          |
| M7  | Index recherche service                                        | **Ajouter** `artisan_services (service_id, is_active, artisan_profile_id)`                                                                                                                                                                                                              | La UNIQUE actuelle est dans l’autre sens (profil d’abord).                                              |
| M8  | Index admin / stats demandes                                   | **Remplacer** `status` par `(status, created_at)`                                                                                                                                                                                                                                       | File admin et courbes temporelles.                                                                      |
| M9  | Index avis                                                     | **Étendre** `(artisan_id, moderation_status, created_at)` ; **ajouter** `(client_id, created_at)`                                                                                                                                                                                       | Profil public, recalcul, espace client.                                                                 |
| M10 | `request_events.event_type` inclut `received`                  | **Retirer** `received` du CHECK V1                                                                                                                                                                                                                                                      | Doublon de `created` + notification.                                                                    |
| M11 | `request_events.metadata`                                      | **Supprimer** la colonne                                                                                                                                                                                                                                                                | YAGNI ; `comment` suffit.                                                                               |
| M12 | `request_events` ON DELETE CASCADE                             | **Passer en RESTRICT**                                                                                                                                                                                                                                                                  | Une demande ne doit jamais être effaçable, même en console.                                             |
| M13 | Pas de CHECK `client_id <> artisan_id`                         | **Ajouter** sur `service_requests` et `reviews`                                                                                                                                                                                                                                         | Filet SQL contre une demande/avis réflexifs.                                                            |
| M14 | Une zone principale = règle app seule                          | **Ajouter** colonne générée unique (NULL si non primaire) sur `locations`                                                                                                                                                                                                               | Intégrité MySQL sans trigger.                                                                           |
| M15 | Un abonnement `active` = règle app seule                       | **Ajouter** colonne générée unique (NULL si non `active`) sur `subscriptions`                                                                                                                                                                                                           | Courses concurrentes à l’activation.                                                                    |
| M16 | Phrase « settings = plus tard / config »                       | **Remplacer** par seed de clés : `platform.maintenance_mode`, `platform.contact_email`, `reviews.auto_publish`, `artisans.require_subscription_for_visibility`, `subscriptions.expiry_warning_days`                                                                                     | Liste courte, éditable par l’admin.                                                                     |


Modifications **optionnelles** (simplification, non bloquantes) :


| #   | Élément                             | Modification                                         | Pourquoi                          |
| --- | ----------------------------------- | ---------------------------------------------------- | --------------------------------- |
| M17 | `artisan_profiles.city`             | Supprimer et lire la ville de `locations.is_primary` | Évite deux vérités géographiques. |
| M18 | `artisan_profiles.profession_label` | Supprimer ; afficher `categories.name`               | Moins de dérive de libellés.      |
| M19 | `achievements.category_id`          | Supprimer ; garder `service_id` nullable             | La catégorie du profil suffit.    |


---



## À DÉCIDER

Sans ces réponses, on peut quand même migrer **si** on applique les défauts indiqués — mais un changement après coup touche policies, seeds, ou nullabilité de colonnes.

### D1 — `category_id` obligatoire dès la création du profil

**Enjeu :** l’inscription artisan a plusieurs étapes. Le schéma actuel impose `artisan_profiles.category_id NOT NULL`. Impossible de persister un profil à l’étape « Compte » sans métier.

- Soit le profil n’est créé qu’à l’étape « Activité » (transaction compte + profil + catégorie).
- Soit `category_id` devient **NULL** tant que l’étape n’est pas faite (`pending` incomplet).

**Pourquoi c’est important :** ça change la migration (`NULL` ou non) et le critère « dossier complet » pour l’admin.

**Défaut si on avance :** `category_id` NOT NULL ; le profil est créé à l’étape Activité, pas avant.

### D2 — Visibilité publique vs abonnement actif

**Enjeu :** un artisan `verified` sans `subscriptions.status = active` est-il listé ?

**Pourquoi c’est important :** modèle économique (payant dès le V1 ou plus tard). Le schéma ne change pas si on utilise le setting `artisans.require_subscription_for_visibility` (défaut `false`).

### D3 — Passage d’un abonnement à `active`

**Enjeu :** activation admin depuis `pending`, ou création directe `active` (plan gratuit / paiement hors plateforme).

**Pourquoi c’est important :** workflow `/admin/subscriptions` et présence du statut `pending` dans les seeds. La colonne `pending` reste dans le CHECK dans tous les cas.

**Défaut si on avance :** création `pending` → admin passe à `active` (pas de table `payments`).

### D4 — Devise des plans (`currency`)

**Enjeu :** code ISO unique V1 (`XOF`).

**Pourquoi c’est important :** seed des plans et affichage Angular. Structure `CHAR(3)` déjà correcte.

### D5 — Annulation d’une demande `accepted`

**Enjeu :** client seulement, artisan seulement, ou les deux ; avec ou sans délai.

**Pourquoi c’est important :** policies Laravel et notifications. **Aucune colonne nouvelle.**

**Défaut si on avance :** client **et** artisan destinataire, motif optionnel, pas de délai.

### D6 — Motifs refus / annulation obligatoires

**Enjeu :** `NULL` autorisé ou NOT NULL.

**Pourquoi c’est important :** nullabilité des colonnes en migration.

**Défaut si on avance :** NULL autorisé.

### D7 — Téléphone public « Contacter »

**Enjeu :** le bouton utilise `artisan_profiles.contact_phone` uniquement, ou retombe sur `users.phone`.

**Pourquoi c’est important :** pas le schéma, mais la règle d’affichage et le caractère obligatoire de `contact_phone`.

**Défaut si on avance :** bouton seulement si `contact_phone` est renseigné ; `users.phone` reste privé / compte.

### D8 — E-mail vérifié avant d’envoyer une demande

**Enjeu :** bloquer ou non si `email_verified_at IS NULL`.

**Pourquoi c’est important :** colonne déjà prévue (Laravel) ; politique d’API seulement.

**Défaut si on avance :** colonne présente, **pas** de blocage V1 (plus simple à livrer).

### D9 — Transitions admin `rejected` → `verified`

**Enjeu :** réactivation directe ou passage obligatoire par `pending`.

**Pourquoi c’est important :** machine à états artisan, pas le CHECK SQL (les 4 valeurs restent).

**Défaut si on avance :** `rejected → pending` seulement, puis nouvelle validation.

### D10 — Inscription artisan incomplète visible de l’admin

Déjà lié à D1 : l’admin voit-il des `pending` sans service / sans zone ?

**Défaut si on avance :** oui, liste `pending` ; bouton Valider **refusé** tant que : catégorie, ≥1 `artisan_services` actif, ≥1 location `is_primary`.

---

Les anciennes questions Q6, Q7, Q8, Q10, Q13, Q15, Q16 sont **closes** par VALIDÉ / À MODIFIER (disponibilité, rayon, multi-catégories, avis immuables, `received`, settings, rôle immuable).

**Schéma / relations :** M1–M19 et D1 (défaut) sont répercutés.  
**Reste ouvert :** D2–D10 (policies, seeds, pas de nouvelles tables). Devise des plans = D4.  
**Pas de migrations Laravel** tant que D2–D10 n’ont pas besoin d’être figés au-delà des défauts documentés.