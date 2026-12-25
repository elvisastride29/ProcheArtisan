export class ApiError extends Error {
  /** kind : 'http' | 'network' | 'timeout' | 'abort' */
  constructor(message, { kind = 'http', status = 0, errors = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = status;
    this.errors = errors;
  }
}

// Même priorité que apiError() côté Angular : première erreur de validation, puis message.
export function errorMessage(error, fallback = 'Action impossible.') {
  const first = error?.errors ? Object.values(error.errors)[0]?.[0] : undefined;
  return first || error?.message || fallback;
}
