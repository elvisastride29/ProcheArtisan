import { auth } from '../auth/auth.js';

/** Signal de présence artisan toutes les 60 s. Retourne la fonction d'arrêt. */
export function startPresence(interval = 60_000) {
  const beat = () => auth.heartbeat().catch(() => {});
  beat();
  const timer = setInterval(beat, interval);
  return () => clearInterval(timer);
}
