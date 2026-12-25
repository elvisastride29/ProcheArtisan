import { escapeHtml } from './html.js';

export function initialsPhoto(name) {
  const initials = String(name || 'Proche Artisan').split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join('') || 'PA';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160"><rect width="160" height="160" fill="#006a42"/><text x="80" y="94" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="52" font-weight="700">${escapeHtml(initials)}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Remplace une photo absente, cassée ou minuscule par les initiales.
export function photoFallback(image, name) {
  const replace = () => {
    if (image.dataset.fallback) return;
    image.dataset.fallback = '1';
    image.src = initialsPhoto(name);
  };
  image.addEventListener('error', replace);
  image.addEventListener('load', () => {
    if (image.naturalWidth < 8 || image.naturalHeight < 8) replace();
  });
}
