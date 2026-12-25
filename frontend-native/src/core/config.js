export const config = Object.freeze({
  apiUrl: globalThis.window?.__PA_API_URL__ || '/api',
  timeout: 30_000,
  uploadTimeout: 120_000,
});
