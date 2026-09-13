import fs from 'node:fs';
const p = 'src/app/features/admin/templates/clientDetail.html';
let h = fs.readFileSync(p, 'utf8');
const start = h.indexOf('<div class="grid grid-cols-1 md:grid-cols-2 gap-md">\n<!-- Review 1 -->');
const end = h.indexOf('<!-- TAB 4:');
if (start < 0 || end < 0) throw new Error('markers '+start+' '+end);
h = h.slice(0, start) + `<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
@for (r of reviews; track r.id) {
<div class="p-md rounded-xl bg-surface-container-low flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-xs">
<div>
<h3 class="font-label-md text-label-md font-bold text-on-surface">{{ r.service_request?.artisan_profile?.display_name || 'Artisan' }}</h3>
<span class="font-caption text-caption text-secondary">{{ r.service_request?.title }}</span>
</div>
<div class="flex items-center gap-xxs text-amber-500">
<span class="material-symbols-outlined text-sm">star</span>
<span class="font-bold text-caption text-on-surface">{{ r.rating }}</span>
</div>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant italic">« {{ r.comment || 'Sans commentaire' }} »</p>
</div>
<div class="flex items-center justify-between pt-xs mt-sm text-caption text-secondary">
<span>Publié le {{ r.created_at | date:'d MMMM y' }}</span>
<span class="text-primary font-semibold">{{ r.moderation_status }}</span>
</div>
</div>
} @empty {
<p class="font-body-sm text-secondary">Aucun avis pour ce client.</p>
}
</div>
</div>
</div>
` + h.slice(end);
fs.writeFileSync(p, h);
console.log('client reviews bound');
