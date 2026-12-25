import { config } from '../core/config.js';
import { ApiError } from './errors.js';

// L'API Laravel s'authentifie par jeton Bearer (Sanctum) : ni cookie de session, ni CSRF.
const hooks = { getToken: () => null, onUnauthorized: () => {}, onMaintenance: () => {} };

export function configureClient(next) {
  Object.assign(hooks, next);
}

const PUBLIC_AUTH = /\/auth\/(login|logout|register|forgot-password|reset-password)/;

export function buildUrl(path, params) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined && value !== null && value !== '') query.set(key, String(value));
  }
  const suffix = query.toString();
  return `${config.apiUrl}${path}${suffix ? `?${suffix}` : ''}`;
}

async function request(method, path, { params, body, signal, timeout, responseType = 'json' } = {}) {
  const headers = { Accept: 'application/json' };
  const token = hooks.getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const isForm = body instanceof FormData;
  if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json';

  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeout ?? (isForm ? config.uploadTimeout : config.timeout));
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  signal?.addEventListener('abort', abort, { once: true });

  let response;
  let payload = null;
  try {
    response = await fetch(buildUrl(path, params), {
      method,
      headers,
      body: body === undefined || isForm ? body : JSON.stringify(body),
      signal: controller.signal,
    });
    if (response.ok && responseType === 'blob') {
      payload = await response.blob();
    } else if (response.status !== 204) {
      const text = await response.text();
      try {
        payload = text ? JSON.parse(text) : null;
      } catch {
        if (response.ok) throw new ApiError('Réponse du serveur illisible.', { status: response.status });
      }
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (timedOut) throw new ApiError('Le serveur met trop de temps à répondre.', { kind: 'timeout' });
    if (signal?.aborted) throw new ApiError('Requête annulée.', { kind: 'abort' });
    throw new ApiError('Connexion au serveur impossible.', { kind: 'network' });
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }

  if (response.ok) return payload;

  // Un 401 tardif lié à un ancien jeton ne doit pas déconnecter la session en cours.
  if (response.status === 401 && !PUBLIC_AUTH.test(path) && token === hooks.getToken()) {
    hooks.onUnauthorized();
  }
  if (response.status === 503) hooks.onMaintenance();

  const fallback = response.status === 413 ? 'Le fichier est trop volumineux.' : `Erreur ${response.status}.`;
  throw new ApiError(payload?.message || fallback, { status: response.status, errors: payload?.errors ?? null });
}

export const http = {
  get: (path, options) => request('GET', path, options),
  post: (path, body, options) => request('POST', path, { ...options, body }),
  put: (path, body, options) => request('PUT', path, { ...options, body }),
  patch: (path, body, options) => request('PATCH', path, { ...options, body }),
  delete: (path, options) => request('DELETE', path, options),
};
