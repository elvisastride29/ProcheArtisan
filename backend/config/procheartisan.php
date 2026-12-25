<?php

return [
    /* Premier compte administrateur, créé en production par ProductionSeeder. */
    'admin' => [
        'email' => env('ADMIN_EMAIL'),
        'password' => env('ADMIN_PASSWORD'),
    ],

    'requests' => [
        /*
         * Heures d’exclusivité accordées aux artisans Premium après validation
         * d’une demande ouverte. Surchageable par le paramètre
         * `requests.premium_priority_hours` (espace admin) et par
         * REQUESTS_PREMIUM_PRIORITY_HOURS.
         */
        'premium_priority_hours' => (int) env('REQUESTS_PREMIUM_PRIORITY_HOURS', 24),
    ],
];
