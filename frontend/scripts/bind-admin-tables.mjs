import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/app/features/admin/templates');

function replaceFirstTbody(html, inner) {
  const start = html.indexOf('<tbody');
  if (start === -1) throw new Error('no tbody');
  const openEnd = html.indexOf('>', start);
  const end = html.indexOf('</tbody>', openEnd);
  return html.slice(0, openEnd + 1) + '\n' + inner.trim() + '\n' + html.slice(end);
}

function stripPt16(html) {
  return html.replace(/pt-16 /g, '').replace(/ pt-16/g, '');
}

function write(file, html) {
  fs.writeFileSync(path.join(dir, file), stripPt16(html));
  console.log('wrote', file);
}

const artisansInner = `
@for (a of filtered(); track a.id) {
<tr class="hover:bg-slate-50/80 transition-colors" [class.bg-amber-50/10]="a.verification_status === 'pending'">
<td class="py-3 pl-4 pr-2">
<input class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-300" type="checkbox"/>
</td>
<td class="py-3 px-3">
<div class="flex items-center gap-3">
@if (a.photo_url) {
<img [alt]="a.display_name" class="w-9 h-9 rounded-full object-cover ring-1 ring-slate-200 shrink-0" [src]="a.photo_url"/>
} @else {
<div class="w-9 h-9 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center font-bold text-xs ring-1 ring-slate-200 shrink-0">{{ initialsOf(a) }}</div>
}
<div>
<div class="font-bold text-dark-900 flex items-center gap-1.5">
<a class="hover:text-brand-600 transition-colors" [routerLink]="['/admin/artisans', a.id]">{{ a.display_name }}</a>
<span class="text-[10px] font-mono text-slate-400">#ART-{{ a.id }}</span>
</div>
<div class="text-slate-500 text-[11px] font-normal">{{ a.user?.email }}</div>
<div class="text-slate-400 text-[10px] font-mono">{{ a.contact_phone || a.user?.phone || '—' }}</div>
</div>
</div>
</td>
<td class="py-3 px-3">
<div class="font-bold text-dark-900">{{ a.category?.name || '—' }}</div>
<div class="text-[11px] text-slate-500">{{ a.display_name }}</div>
</td>
<td class="py-3 px-3">
<div class="font-semibold text-dark-900">{{ city(a) }}</div>
</td>
<td class="py-3 px-3">
@if (a.reviews_count) {
<span class="text-amber-600 font-semibold">{{ a.rating_average }} · {{ a.reviews_count }} avis</span>
} @else {
<span class="text-slate-400 italic text-[11px]">Aucun avis</span>
}
</td>
<td class="py-3 px-3">
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border"
  [class.bg-amber-100]="a.verification_status === 'pending'"
  [class.text-amber-800]="a.verification_status === 'pending'"
  [class.border-amber-200]="a.verification_status === 'pending'"
  [class.bg-emerald-100]="a.verification_status === 'verified'"
  [class.text-emerald-800]="a.verification_status === 'verified'"
  [class.border-emerald-200]="a.verification_status === 'verified'"
  [class.bg-rose-50]="a.verification_status === 'suspended' || a.verification_status === 'rejected'"
  [class.text-rose-800]="a.verification_status === 'suspended' || a.verification_status === 'rejected'"
  [class.border-rose-200]="a.verification_status === 'suspended' || a.verification_status === 'rejected'">
<span class="w-1.5 h-1.5 rounded-full" [class.bg-amber-600]="a.verification_status === 'pending'" [class.bg-emerald-600]="a.verification_status === 'verified'" [class.bg-rose-600]="a.verification_status !== 'pending' && a.verification_status !== 'verified'"></span>
{{ label(a.verification_status) }}
</span>
</td>
<td class="py-3 px-3">
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-50 text-slate-700 border border-slate-200">
<i class="fa-solid fa-file-shield"></i>
{{ a.completeness.is_ready_for_validation ? 'Dossier complet' : 'Dossier incomplet' }}
</span>
</td>
<td class="py-3 px-3 text-slate-500">
<div>{{ a.created_at | date:'dd MMM yyyy' }}</div>
</td>
<td class="py-3 pr-4 pl-3 text-right">
<div class="inline-flex items-center gap-1">
<a class="p-1.5 text-slate-400 hover:text-dark-900 hover:bg-slate-100 rounded transition-colors" [routerLink]="['/admin/artisans', a.id]" title="Dossier complet">
<i class="fa-solid fa-eye"></i>
</a>
</div>
</td>
</tr>
} @empty {
<tr>
<td class="py-8 px-4 text-center text-slate-500" colspan="9">Aucun artisan.</td>
</tr>
}
`;

const pendingInner = `
@if (error) {
<tr><td class="py-md px-md text-error" colspan="7">{{ error }}</td></tr>
}
@for (a of filtered(); track a.id) {
<tr class="hover:bg-surface-container-low transition-colors bg-surface-container-lowest group">
<td class="py-md px-md">
<div class="flex items-center gap-sm">
<div class="w-11 h-11 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center font-title text-title font-bold shadow-sm">
{{ initialsOf(a) }}
</div>
<div class="flex flex-col min-w-0">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-semibold">{{ a.display_name }}</span>
<span class="px-xxs py-0 rounded bg-surface-container font-caption text-caption text-secondary">#ART-{{ a.id }}</span>
</div>
<span class="font-caption text-caption text-secondary truncate">{{ a.user?.email }}</span>
<span class="font-caption text-caption text-on-surface-variant font-mono">{{ a.contact_phone || a.user?.phone || '—' }}</span>
</div>
</div>
</td>
<td class="py-md px-md">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface">{{ a.category?.name || '—' }}</span>
</div>
</td>
<td class="py-md px-md">
<div class="flex items-center gap-xxs text-on-surface-variant">
<span class="material-symbols-outlined text-sm text-secondary">location_on</span>
<span>{{ city(a) }}</span>
</div>
</td>
<td class="py-md px-md">
<span class="inline-flex flex-row items-center gap-1.5 px-2.5 py-1 rounded-full font-caption text-caption font-semibold whitespace-nowrap shadow-sm"
  [class.bg-primary-container]="a.completeness.is_ready_for_validation"
  [class.text-on-primary-container]="a.completeness.is_ready_for_validation"
  [class.bg-amber-100]="!a.completeness.is_ready_for_validation"
  [class.text-amber-900]="!a.completeness.is_ready_for_validation">
<span class="material-symbols-outlined text-xs">{{ a.completeness.is_ready_for_validation ? 'check' : 'hourglass_top' }}</span>
<span>{{ a.completeness.is_ready_for_validation ? 'Profil complet' : 'Dossier incomplet' }}</span>
</span>
</td>
<td class="py-md px-md text-secondary font-caption text-caption">
{{ a.created_at | date:'dd MMM yyyy' }}
</td>
<td class="py-md px-md">
<span class="inline-flex flex-row items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-caption text-caption font-semibold whitespace-nowrap">
<span class="w-1.5 h-1.5 rounded-full bg-error flex-shrink-0"></span>
<span>{{ label(a.verification_status) }}</span>
</span>
</td>
<td class="py-md px-md text-right">
<div class="flex items-center justify-end gap-xs">
<a class="px-sm py-xs rounded-lg bg-surface-container-high text-on-surface font-label-sm text-label-sm hover:bg-surface-dim transition-colors inline-flex items-center gap-1 whitespace-nowrap flex-shrink-0" [routerLink]="['/admin/artisans', a.id]">
<span class="material-symbols-outlined text-sm">visibility</span>
<span>Examiner</span>
</a>
<button type="button" class="px-sm py-xs rounded-lg bg-primary text-on-primary font-label-sm text-label-sm hover:bg-primary-container transition-colors inline-flex items-center gap-1 whitespace-nowrap flex-shrink-0" (click)="verify(a)">
<span class="material-symbols-outlined text-sm">check_circle</span>
<span>Valider</span>
</button>
<button type="button" class="px-sm py-xs rounded-lg bg-error-container text-on-error-container font-label-sm text-label-sm hover:bg-error hover:text-on-error transition-colors inline-flex items-center gap-1 whitespace-nowrap flex-shrink-0" (click)="reject(a)">
<span class="material-symbols-outlined text-sm">cancel</span>
<span>Refuser</span>
</button>
</div>
</td>
</tr>
} @empty {
<tr><td class="py-lg px-md text-center text-secondary" colspan="7">Aucun artisan en attente.</td></tr>
}
`;

const suspendedInner = `
@if (error) {
<tr><td class="py-md px-md text-error" colspan="8">{{ error }}</td></tr>
}
@for (a of filtered(); track a.id) {
<tr class="hover:bg-surface-container-low/60 transition-colors group">
<td class="py-md px-md text-center">
<input class="row-checkbox w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer" type="checkbox"/>
</td>
<td class="py-md px-md">
<div class="flex items-center gap-sm">
<div class="relative shrink-0">
<div class="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold shadow-sm">{{ initialsOf(a) }}</div>
<span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-secondary flex items-center justify-center text-surface-container-lowest">
<span class="material-symbols-outlined text-[10px]">pause</span>
</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-xs">
<a class="font-title text-body-md font-semibold text-on-surface group-hover:text-primary transition-colors" [routerLink]="['/admin/artisans', a.id]">{{ a.display_name }}</a>
<span class="font-caption text-caption px-xs py-xxs rounded bg-surface-container text-secondary font-mono">#ART-{{ a.id }}</span>
</div>
<span class="text-secondary font-caption text-caption">{{ a.user?.email }}</span>
<span class="text-secondary font-caption text-caption">{{ a.contact_phone || a.user?.phone || '—' }}</span>
</div>
</div>
</td>
<td class="py-md px-md">
<div class="flex flex-col">
<span class="font-medium text-on-surface">{{ a.category?.name || '—' }}</span>
</div>
</td>
<td class="py-md px-md">
<div class="flex flex-col">
<span class="font-medium text-on-surface">{{ city(a) }}</span>
</div>
</td>
<td class="py-md px-md">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container text-on-surface-variant font-caption text-caption font-semibold">{{ label(a.verification_status) }}</span>
</td>
<td class="py-md px-md">
<div class="flex flex-col gap-xxs">
<span class="font-body-sm text-body-sm text-on-surface font-medium truncate max-w-xs">{{ a.rejection_reason || 'Compte suspendu' }}</span>
</div>
</td>
<td class="py-md px-md text-right">
<div class="flex items-center justify-end gap-xs">
<a class="px-sm py-xs rounded-lg bg-surface-container-high text-on-surface font-label-sm" [routerLink]="['/admin/artisans', a.id]">Voir</a>
<button type="button" class="px-sm py-xs rounded-lg bg-primary text-on-primary font-label-sm" (click)="restore(a)">Réactiver</button>
</div>
</td>
</tr>
} @empty {
<tr><td class="py-lg px-md text-center text-secondary" colspan="8">Aucun artisan suspendu.</td></tr>
}
`;

const clientsInner = `
@for (c of filtered(); track c.id) {
<tr class="hover:bg-surface-container-low/50 transition-colors" [class.bg-error-container/5]="c.account_status === 'suspended'">
<td class="py-md px-md">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm shrink-0">
{{ initialsOf(c) }}
</div>
<div class="min-w-0">
<div class="font-label-md text-label-md text-on-surface font-semibold truncate">{{ c.first_name }} {{ c.last_name }}</div>
<div class="font-mono text-caption text-secondary">#CLT-{{ c.id }}</div>
</div>
</div>
</td>
<td class="py-md px-md font-mono text-xs text-on-surface-variant">{{ c.phone || '—' }}</td>
<td class="py-md px-md text-on-surface-variant truncate max-w-[180px]">{{ c.email }}</td>
<td class="py-md px-md">
<span class="inline-flex items-center gap-xxs">
<span class="material-symbols-outlined text-sm text-secondary">location_on</span>
<span>—</span>
</span>
</td>
<td class="py-md px-md text-center">
<span class="inline-flex items-center justify-center px-xs py-xxs rounded-full bg-surface-container text-on-surface font-semibold text-xs whitespace-nowrap">
{{ c.requests_count || 0 }} demandes
</span>
</td>
<td class="py-md px-md text-center">
<span class="inline-flex items-center gap-xxs text-xs text-secondary">
<span class="material-symbols-outlined text-sm text-amber-500" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-medium text-on-surface">{{ c.reviews_count || 0 }} avis</span>
</span>
</td>
<td class="py-md px-md text-secondary text-xs">{{ c.created_at | date:'dd MMM yyyy' }}</td>
<td class="py-md px-md">
@if (c.account_status === 'active') {
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-label-sm text-xs font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
Actif
</span>
} @else {
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-error-container text-on-error-container font-label-sm text-xs font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-error"></span>
Suspendu
</span>
}
</td>
<td class="py-md px-md text-right">
<div class="inline-flex items-center gap-xs">
<a class="h-8 px-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-colors inline-flex items-center" [routerLink]="['/admin/clients', c.id]">Voir</a>
<a class="p-xxs rounded-lg text-secondary hover:bg-surface-container hover:text-primary transition-colors" [routerLink]="['/admin/clients', c.id, 'edit']" title="Modifier">
<span class="material-symbols-outlined text-lg">edit</span>
</a>
</div>
</td>
</tr>
} @empty {
<tr><td class="py-lg px-md text-center text-secondary" colspan="9">Aucun client.</td></tr>
}
`;

const categoriesInner = `
@if (error) {
<tr><td class="py-md px-lg text-error" colspan="7">{{ error }}</td></tr>
}
@for (c of items; track c.id) {
<tr class="hover:bg-surface-container-low/60 transition-colors group">
<td class="py-md px-lg">
<div class="flex items-center gap-sm">
<div class="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined text-xl">category</span>
</div>
<div>
<span class="font-title text-title text-on-surface group-hover:text-primary transition-colors block leading-tight">{{ c.name }}</span>
<span class="font-caption text-caption text-secondary">Slug: /{{ c.slug }}</span>
</div>
</div>
</td>
<td class="py-md px-md text-secondary">
<p class="line-clamp-2">{{ c.description || '—' }}</p>
</td>
<td class="py-md px-md text-center">
<span class="inline-flex items-center justify-center px-xs py-xxs rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">{{ c.sort_order }}</span>
</td>
<td class="py-md px-md text-center">
<span class="inline-flex items-center justify-center px-xs py-xxs rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold">#{{ c.id }}</span>
</td>
<td class="py-md px-md text-center">
@if (c.is_active !== false) {
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
Actif
</span>
} @else {
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container-high text-secondary font-caption text-caption font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
Inactif
</span>
}
</td>
<td class="py-md px-md text-secondary font-label-sm text-label-sm">—</td>
<td class="py-md px-lg text-right">
<div class="flex items-center justify-end gap-xs">
<button type="button" class="p-xs rounded-lg hover:bg-surface-container-high text-secondary hover:text-on-surface transition-colors" title="Activer / désactiver" (click)="toggle(c)">
<span class="material-symbols-outlined text-lg">{{ c.is_active !== false ? 'pause' : 'play_arrow' }}</span>
</button>
</div>
</td>
</tr>
} @empty {
<tr><td class="py-lg px-lg text-center text-secondary" colspan="7">Aucune catégorie.</td></tr>
}
`;

const servicesInner = `
@if (error) {
<tr><td class="py-sm px-md text-error" colspan="7">{{ error }}</td></tr>
}
@for (s of items; track s.id) {
<tr class="hover:bg-surface-container-low/50 transition-colors group">
<td class="py-sm px-md">
<div class="flex items-center gap-sm">
<div class="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-lg">handyman</span>
</div>
<div class="min-w-0">
<span class="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors block truncate">{{ s.name }}</span>
<span class="font-mono font-caption text-caption text-secondary">{{ s.slug }}</span>
</div>
</div>
</td>
<td class="py-sm px-md whitespace-nowrap">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-sm text-tertiary">category</span>
{{ categoryName(s.category_id) }}
</span>
</td>
<td class="py-sm px-md max-w-xs text-secondary truncate">{{ s.description || '—' }}</td>
<td class="py-sm px-md text-center whitespace-nowrap shrink-0">
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm font-semibold">#{{ s.id }}</span>
</td>
<td class="py-sm px-md text-center whitespace-nowrap">
@if (s.is_active) {
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
Actif
</span>
} @else {
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container-high text-secondary font-label-sm text-label-sm font-semibold">Inactif</span>
}
</td>
<td class="py-sm px-md whitespace-nowrap text-secondary">—</td>
<td class="py-sm px-md text-right whitespace-nowrap">
<div class="inline-flex items-center gap-xxs">
<button type="button" class="p-xs rounded-lg text-secondary hover:text-on-surface hover:bg-surface-container transition-colors" title="Activer / désactiver" (click)="toggle(s)">
<span class="material-symbols-outlined text-lg">{{ s.is_active ? 'toggle_on' : 'toggle_off' }}</span>
</button>
</div>
</td>
</tr>
} @empty {
<tr><td class="py-lg px-md text-center text-secondary" colspan="7">Aucun service.</td></tr>
}
`;

const requestsInner = `
@for (r of requests; track r.id) {
<tr class="hover:bg-surface-container-low/60 transition-colors group">
<td class="py-md px-md whitespace-nowrap">
<a class="font-mono font-bold text-primary hover:underline block leading-tight" [routerLink]="['/admin/requests', r.id]">#{{ r.id }}</a>
<span class="font-caption text-caption text-secondary">{{ r.created_at | date:'short' }}</span>
</td>
<td class="py-md px-md whitespace-nowrap">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xs shrink-0">
{{ (r.client_name_snapshot || 'C').charAt(0) }}
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-md text-label-md text-on-surface font-semibold truncate">{{ r.client_name_snapshot || 'Client' }}</span>
<span class="font-caption text-caption text-secondary font-mono">{{ r.client_phone_snapshot || '—' }}</span>
</div>
</div>
</td>
<td class="py-md px-md whitespace-nowrap">
<div class="flex flex-col min-w-0">
<span class="font-label-md text-label-md text-on-surface font-semibold truncate">{{ r.artisan_profile?.display_name || '—' }}</span>
</div>
</td>
<td class="py-md px-md">
<div class="flex flex-col gap-xxs">
<span class="font-label-md text-label-md text-on-surface font-medium leading-snug">{{ r.title }}</span>
<div>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded bg-surface-container text-on-surface font-caption text-caption font-semibold">{{ r.service?.name || '—' }}</span>
</div>
</div>
</td>
<td class="py-md px-md whitespace-nowrap">
<div class="flex flex-col">
<span class="font-medium">{{ r.preferred_date || '—' }}</span>
<span class="font-caption text-caption text-secondary">{{ r.preferred_time || '' }}</span>
</div>
</td>
<td class="py-md px-md whitespace-nowrap">—</td>
<td class="py-md px-md whitespace-nowrap">
<div class="flex items-center gap-xxs text-secondary">
<span class="material-symbols-outlined text-sm text-outline">place</span>
<span class="font-medium text-on-surface">{{ r.city }}</span>
@if (r.district) {
<span class="text-caption text-secondary">({{ r.district }})</span>
}
</div>
</td>
<td class="py-md px-md whitespace-nowrap text-center">
<span class="inline-flex items-center gap-xs px-sm py-xs rounded-full font-label-sm text-label-sm font-semibold" [class]="badgeClass(r.status)">
<span class="w-2 h-2 rounded-full bg-current shrink-0"></span>
<span>{{ label(r.status) }}</span>
</span>
</td>
<td class="py-md px-md whitespace-nowrap text-right">
<a class="px-sm py-xs rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold hover:bg-primary hover:text-on-primary transition-all" [routerLink]="['/admin/requests', r.id]">Voir</a>
</td>
</tr>
} @empty {
<tr><td class="py-lg px-md text-center text-secondary" colspan="9">Aucune demande.</td></tr>
}
`;

const reviewsInner = `
@if (error) {
<tr><td class="py-3.5 px-4 text-rose-700" colspan="8">{{ error }}</td></tr>
}
@for (r of visible; track r.id) {
<tr class="hover:bg-slate-50/70 transition-colors" [class.bg-rose-50/10]="r.moderation_status === 'hidden'">
<td class="py-3.5 px-4 font-mono text-[11px] font-semibold text-slate-500 text-center">#AV-{{ r.id }}</td>
<td class="py-3.5 px-4">
<div class="flex items-center gap-2.5">
<div class="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center shrink-0 text-xs ring-1 ring-slate-300">
{{ (r.author_name || 'C').charAt(0) }}
</div>
<div>
<span class="font-bold text-slate-900 block">{{ r.author_name || 'Client' }}</span>
</div>
</div>
</td>
<td class="py-3.5 px-4">
<div>
<span class="font-bold text-slate-900 block">{{ r.service_request?.artisan_profile?.display_name || 'Artisan' }}</span>
</div>
</td>
<td class="py-3.5 px-4">
<div>
<span class="font-medium text-slate-800 block">{{ r.service_request?.title || '—' }}</span>
@if (r.service_request?.id) {
<a class="text-[10px] font-mono text-primary-600 hover:underline" [routerLink]="['/admin/requests', r.service_request.id]">Demande #{{ r.service_request.id }}</a>
}
</div>
</td>
<td class="py-3.5 px-4">
<span class="font-extrabold text-slate-900">{{ r.rating }} / 5</span>
</td>
<td class="py-3.5 px-4 max-w-xs">
<p class="text-slate-700 truncate">{{ r.comment || '—' }}</p>
</td>
<td class="py-3.5 px-4">
<span class="text-xs font-semibold">{{ label(r.moderation_status) }}</span>
<div class="text-[10px] text-slate-400">{{ r.created_at | date:'dd MMM yyyy' }}</div>
</td>
<td class="py-3.5 px-4 text-right">
<div class="inline-flex gap-1">
@if (r.moderation_status !== 'hidden') {
<button type="button" class="px-2 py-1 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded" (click)="hide(r)">Masquer</button>
} @else {
<button type="button" class="px-2 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded" (click)="publish(r)">Publier</button>
}
</div>
</td>
</tr>
} @empty {
<tr><td class="py-8 px-4 text-center text-slate-500" colspan="8">Aucun avis.</td></tr>
}
`;

const subscriptionsInner = `
@if (error) {
<tr><td class="py-3.5 px-5 text-rose-700" colspan="7">{{ error }}</td></tr>
}
@for (s of visible; track s.id) {
<tr class="hover:bg-slate-50/80 transition-colors group">
<td class="py-3.5 px-5">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex-shrink-0 flex items-center justify-center font-bold text-slate-700 overflow-hidden shadow-xs">
<span class="text-xs">{{ initialsOf(s) }}</span>
</div>
<div>
<div class="flex items-center gap-2">
<span class="font-bold text-slate-900 text-sm">{{ artisanName(s) }}</span>
</div>
<div class="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
<span>{{ s.artisan?.email }}</span>
<span class="font-mono text-slate-400">SUB-{{ s.id }}</span>
</div>
</div>
</div>
</td>
<td class="py-3.5 px-4">
<div class="font-bold text-slate-800 flex items-center gap-1.5">
<span class="w-2 h-2 rounded-full bg-primary"></span>
<span>{{ s.plan?.name || '—' }}</span>
</div>
</td>
<td class="py-3.5 px-4">
<div class="text-slate-800 font-semibold">{{ s.starts_at | date:'dd MMM yyyy' }}</div>
<div class="text-[11px] text-slate-500 mt-0.5">Au {{ s.ends_at | date:'dd MMM yyyy' }}</div>
</td>
<td class="py-3.5 px-4">
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
  [class.bg-emerald-50]="s.status === 'active'"
  [class.text-emerald-800]="s.status === 'active'"
  [class.border]="true"
  [class.border-emerald-200]="s.status === 'active'"
  [class.bg-amber-50]="s.status === 'pending'"
  [class.text-amber-800]="s.status === 'pending'"
  [class.border-amber-200]="s.status === 'pending'">
<span class="w-1.5 h-1.5 rounded-full" [class.bg-emerald-500]="s.status === 'active'" [class.bg-amber-500]="s.status !== 'active'"></span>
{{ label(s.status) }}
</span>
</td>
<td class="py-3.5 px-4">{{ s.plan?.duration_days }} j</td>
<td class="py-3.5 px-4 text-right font-semibold">{{ s.plan?.price_amount }} {{ s.plan?.currency }}</td>
<td class="py-3.5 px-5 text-right">
@if (s.status === 'pending') {
<button type="button" class="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold" (click)="activate(s)">Activer</button>
}
</td>
</tr>
} @empty {
<tr><td class="py-8 px-5 text-center text-slate-500" colspan="7">Aucun abonnement.</td></tr>
}
`;

const map = {
  'artisans.html': artisansInner,
  'artisansPending.html': pendingInner,
  'artisansSuspended.html': suspendedInner,
  'clients.html': clientsInner,
  'categories.html': categoriesInner,
  'services.html': servicesInner,
  'requests.html': requestsInner,
  'reviews.html': reviewsInner,
  'subscriptions.html': subscriptionsInner,
};

for (const [file, inner] of Object.entries(map)) {
  const html = fs.readFileSync(path.join(dir, file), 'utf8');
  write(file, replaceFirstTbody(html, inner));
}

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.html'))) {
  const p = path.join(dir, file);
  const html = fs.readFileSync(p, 'utf8');
  const next = stripPt16(html);
  if (next !== html) {
    fs.writeFileSync(p, next);
    console.log('stripped pt-16', file);
  }
}
