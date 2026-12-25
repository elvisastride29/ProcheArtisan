# Playwright E2E — ProcheArtisan

## Prérequis

1. MySQL démarré (WAMP `wampmysqld64`)
2. Backend: `php artisan serve --host=127.0.0.1 --port=8000` (dans `backend/`)
3. Frontend: `npm start` (dans `frontend/`, port 4200)
4. Données de démo seedées (`password` pour tous les comptes `*@procheartisan.test`)

## Lancer les tests

```bash
cd frontend
npx playwright test
npx playwright test --headed
npx playwright test --ui
npx playwright test e2e/public.spec.ts
npx playwright show-report
```

Base URL: `http://localhost:4200` (IPv6 `::1` — préférer `localhost` à `127.0.0.1`).
