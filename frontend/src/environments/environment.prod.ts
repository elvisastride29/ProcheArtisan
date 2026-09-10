declare global {
  interface Window {
    __PA_API_URL__?: string;
  }
}

export const environment = {
  production: true,
  apiUrl: globalThis.window?.__PA_API_URL__ || '/api',
};
