import { errorMessage } from '../../api/errors.js';
import { publicApi } from '../../api/public.js';
import { session } from '../../auth/session.js';
import { on } from '../../utils/dom.js';
import { fill } from '../../utils/view.js';
import { publicView } from './view.js';

const PLACEHOLDER = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFm0qLRvTulKStMCUNWYixMix7YcWMMptZoQpP6JLvmlO3Iz92-rIf-QYT7tDXDAouBPaBUsrWDgE4Bywgugy3roqmo6oB02DWTcErMvw883b7UzHKoaP92HCCy5WMWasXqtI8ueOPKSn2DXc6WtkOwaylw0v3BxMGMnxfhhpRx_ROltG_r4gfhue0r06gIzgtvrZzLAwoF63lUGzGZqlebf4h-4vvNbeXRrML1to8mBnHnvywPGq_';

export default async function artisanPage(element, { signal, navigate, params }) {
  await publicView(element, 'artisan', signal);
  let artisan = null;
  fill(element, { artisan: false, error: '' });
  // Ni fiche ni erreur : état de chargement du gabarit.
  on(element, 'click', '[data-on-click="askService"]', () => {
    if (!artisan) return;
    const target = `/client/requests/new?artisan=${artisan.id}`;
    navigate(session.user()?.role === 'client' ? target : `/login?${new URLSearchParams({ tab: 'client', redirect: target })}`);
  });

  try {
    ({ artisan } = await publicApi.artisan(params.id, { signal }));
  } catch (error) {
    if (error.kind !== 'abort') fill(element, { artisan: false, error: errorMessage(error, 'Artisan introuvable.') });
    return;
  }
  const phone = artisan.contact_phone;
  fill(element, {
    artisan: true,
    error: '',
    'artisan.photo_url-or-placeholderPhoto': artisan.photo_url || PLACEHOLDER,
    'artisan.presence_label-or-Hors-ligne': artisan.presence_label || 'Hors ligne',
    'artisan.is_online': artisan.is_online,
    'not-artisan.is_online': !artisan.is_online,
    'artisan.is_premium': artisan.is_premium,
    'artisan.certified_reviews': artisan.certified_reviews,
    'artisan.display_name': artisan.display_name,
    'artisan.category.name': artisan.category?.name,
    'artisan.rating_average': artisan.rating_average,
    'artisan.reviews_count': artisan.reviews_count,
    'artisan.primary_location.city': artisan.primary_location?.city,
    'artisan.primary_location.district': artisan.primary_location?.district,
    'artisan.contact_phone': Boolean(phone),
    'tel-plus-artisan.contact_phone': phone ? `tel:${phone}` : null,
  });
}
