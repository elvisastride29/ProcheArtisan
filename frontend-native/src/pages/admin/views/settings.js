// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="min-h-screen bg-surface p-xl">
<div class="flex flex-col w-full space-y-lg">

<div class="bg-surface-container-low rounded-xl p-md flex flex-col md:flex-row md:items-center justify-between gap-sm shadow-sm">
<div class="flex items-start md:items-center gap-sm">
<div class="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center shrink-0 shadow-sm text-primary">
<span class="material-symbols-outlined text-[22px]">tune</span>
</div>
<div>
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-bold">Paramètres globaux de la plateforme</span>
<span class="px-xs py-xxs rounded bg-primary/10 text-primary font-caption text-caption font-bold tracking-wide uppercase">Production Bénin</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">
          Ce module gère les règles métiers globales, seuils opérationnels et canaux de l'écosystème ProcheArtisan. Il n'affecte pas vos identifiants personnels.
        </p>
</div>
</div>
<div class="flex items-center gap-xs shrink-0 pl-md md:pl-0">
<a class="inline-flex items-center gap-xxs px-sm py-xs rounded-lg bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm hover:bg-surface-container hover:text-primary transition-all" href="/admin/profile">
<span class="material-symbols-outlined text-[16px]">account_circle</span>
        Mon profil
      </a>
<a class="inline-flex items-center gap-xxs px-sm py-xs rounded-lg bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm hover:bg-surface-container hover:text-primary transition-all" href="/admin/security">
<span class="material-symbols-outlined text-[16px]">shield</span>
        Sécurité du compte
      </a>
</div>
</div>

<div class="flex flex-col xl:flex-row xl:items-center justify-between gap-md">
<div>
<div class="flex items-center gap-sm">
<h1 class="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Paramètres</h1>
<span class="inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-surface-container-lowest animate-ping">
</span>
          Configuration globale v2.4
        </span>
</div>
<p class="font-body-md text-body-md text-secondary mt-xxs">
        Configurez les règles métiers, les seuils opérationnels et les informations publiques de la plateforme ProcheArtisan.
      </p>
</div>

<div class="flex items-center gap-sm shrink-0">
<button class="inline-flex items-center gap-xs px-md py-xs rounded-lg bg-surface-container-lowest text-secondary font-label-md text-label-md shadow-sm hover:bg-surface-container hover:text-on-surface transition-colors" id="btn-reset" type="button" data-click="${vm.act(($event) => { vm.reset(); })}">
<span class="material-symbols-outlined text-[18px]">history</span>
        Réinitialiser par défaut
      </button>
<button class="inline-flex items-center gap-xs px-lg py-xs rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold shadow-md hover:bg-primary-container active:scale-[0.99] transition-all" id="btn-save-all" type="button" data-click="${vm.act(($event) => { vm.save(); })}">
<span class="material-symbols-outlined text-[18px]">save</span>
        Enregistrer les modifications
      </button>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-md flex items-center justify-between gap-md shadow-sm">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-primary text-[22px]">verified_user</span>
<span class="font-body-sm text-body-sm text-on-surface">
        Vous configurez l'espace <strong class="font-semibold text-primary">ProcheArtisan Bénin</strong>. Toutes les modifications sont consignées dans le journal d'audit avec le nom de l'opérateur.
      </span>
</div>
<div class="hidden sm:inline-flex items-center gap-xxs px-xs py-xxs rounded-full bg-surface-container text-secondary font-caption text-caption font-semibold" id="save-status-pill">
<span class="w-1.5 h-1.5 rounded-full bg-primary">
</span>
      ${vm.saved || vm.error || 'Paramètres à jour'}
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">

<div class="lg:col-span-3 sticky top-20 z-10">
<div class="bg-surface-container-lowest rounded-xl p-xs shadow-sm flex lg:flex-col gap-xxs overflow-x-auto lg:overflow-visible">
<button class="settings-nav-item w-full flex items-center justify-between px-sm py-xs rounded-lg font-label-md text-label-md transition-all text-left ${vm.navClass('general')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'general'; })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-[20px]">info</span>
<span>Général</span>
</div>
<span class="material-symbols-outlined text-[16px] hidden lg:block opacity-80">chevron_right</span>
</button>
<button class="settings-nav-item w-full flex items-center justify-between px-sm py-xs rounded-lg font-label-md text-label-md transition-all text-left ${vm.navClass('platform')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'platform'; })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-[20px]">hub</span>
<span>Plateforme &amp; Accès</span>
</div>
<span class="material-symbols-outlined text-[16px] hidden lg:block opacity-80">chevron_right</span>
</button>
<button class="settings-nav-item w-full flex items-center justify-between px-sm py-xs rounded-lg font-label-md text-label-md transition-all text-left ${vm.navClass('artisans')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'artisans'; })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-[20px]">engineering</span>
<span>Artisans</span>
</div>
<span class="material-symbols-outlined text-[16px] hidden lg:block opacity-80">chevron_right</span>
</button>
<button class="settings-nav-item w-full flex items-center justify-between px-sm py-xs rounded-lg font-label-md text-label-md transition-all text-left ${vm.navClass('demandes')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'demandes'; })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-[20px]">assignment</span>
<span>Demandes</span>
</div>
<span class="material-symbols-outlined text-[16px] hidden lg:block opacity-80">chevron_right</span>
</button>
<button class="settings-nav-item w-full flex items-center justify-between px-sm py-xs rounded-lg font-label-md text-label-md transition-all text-left ${vm.navClass('avis')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'avis'; })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-[20px]">reviews</span>
<span>Avis &amp; Modération</span>
</div>
<span class="material-symbols-outlined text-[16px] hidden lg:block opacity-80">chevron_right</span>
</button>
<button class="settings-nav-item w-full flex items-center justify-between px-sm py-xs rounded-lg font-label-md text-label-md transition-all text-left ${vm.navClass('notifications')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'notifications'; })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-[20px]">notifications_active</span>
<span>Notifications</span>
</div>
<span class="material-symbols-outlined text-[16px] hidden lg:block opacity-80">chevron_right</span>
</button>
<button class="settings-nav-item w-full flex items-center justify-between px-sm py-xs rounded-lg font-label-md text-label-md transition-all text-left ${vm.navClass('system')}" type="button" data-click="${vm.act(($event) => { vm.tab = 'system'; })}">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-[20px]">memory</span>
<span>Système &amp; Audit</span>
</div>
<span class="material-symbols-outlined text-[16px] hidden lg:block opacity-80">chevron_right</span>
</button>
</div>
</div>

<div class="lg:col-span-9 space-y-lg">

<div class="settings-tab-panel space-y-lg${(vm.tab !== 'general') ? ' hidden' : ''}" id="tab-general">

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm space-y-md">
<div class="flex items-center justify-between">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Identité &amp; Coordonnées officielles</h2>
<p class="font-body-sm text-body-sm text-secondary">Informations légales et de contact affichées aux clients et artisans au Bénin.</p>
</div>
<span class="material-symbols-outlined text-secondary text-[24px]">corporate_fare</span>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
<div>
<label class="block font-label-sm text-label-sm font-semibold text-on-surface mb-xxs">Nom de la plateforme</label>
<input class="w-full h-11 px-sm bg-surface-container-lowest rounded-lg text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest shadow-sm outline-none transition-all focus:ring-2 focus:ring-primary/20" type="text" value="ProcheArtisan"/>
</div>
<div>
<label class="block font-label-sm text-label-sm font-semibold text-on-surface mb-xxs">Site web officiel (URL)</label>
<input class="w-full h-11 px-sm bg-surface-container-lowest rounded-lg text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest shadow-sm outline-none transition-all focus:ring-2 focus:ring-primary/20" type="url" value="https://procheartisan.bj"/>
</div>
<div class="md:col-span-2">
<label class="block font-label-sm text-label-sm font-semibold text-on-surface mb-xxs">Slogan &amp; Description publique</label>
<input class="w-full h-11 px-sm bg-surface-container-lowest rounded-lg text-on-surface font-body-md text-body-md shadow-sm outline-none transition-all focus:ring-2 focus:ring-primary/20" type="text" value="Trouvez facilement un artisan professionnel qualifié et certifié près de chez vous au Bénin."/>
</div>
<div>
<label class="block font-label-sm text-label-sm font-semibold text-on-surface mb-xxs">Email officiel de contact</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-3 text-secondary text-[18px]">mail</span>
<input class="w-full h-11 pl-10 pr-sm bg-surface-container-lowest rounded-lg text-on-surface font-body-md text-body-md shadow-sm outline-none transition-all focus:ring-2 focus:ring-primary/20" type="email" data-value="${vm.str('platform.contact_email') ?? ''}" data-input="${vm.act(($event) => { vm.drafts['platform.contact_email'] = $event.target.value; })}"/>
</div>
</div>
<div>
<label class="block font-label-sm text-label-sm font-semibold text-on-surface mb-xxs">Téléphone support / standard</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-3 text-secondary text-[18px]">call</span>
<input class="w-full h-11 pl-10 pr-sm bg-surface-container-lowest rounded-lg text-on-surface font-body-md text-body-md shadow-sm outline-none transition-all focus:ring-2 focus:ring-primary/20" type="tel" value="+229 21 30 45 67"/>
</div>
</div>
<div class="md:col-span-2">
<label class="block font-label-sm text-label-sm font-semibold text-on-surface mb-xxs">Adresse du siège opérationnel</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-3 text-secondary text-[18px]">location_on</span>
<input class="w-full h-11 pl-10 pr-sm bg-surface-container-lowest rounded-lg text-on-surface font-body-md text-body-md shadow-sm outline-none transition-all focus:ring-2 focus:ring-primary/20" type="text" value="Boulevard de la Marina, Immeuble Horizon, Cotonou, Bénin"/>
</div>
</div>
<div>
<label class="block font-label-sm text-label-sm font-semibold text-on-surface mb-xxs">Fuseau horaire par défaut</label>
<select class="w-full h-11 px-sm bg-surface-container-lowest rounded-lg text-on-surface font-body-md text-body-md shadow-sm outline-none transition-all focus:ring-2 focus:ring-primary/20">
<option selected="">West Africa Time (WAT) — GMT+1 (Cotonou)</option>
<option>Greenwich Mean Time (GMT) — GMT+0</option>
<option>Central Africa Time (CAT) — GMT+2</option>
</select>
</div>
<div>
<label class="block font-label-sm text-label-sm font-semibold text-on-surface mb-xxs">Devise officielle de règlement</label>
<div class="relative">
<input class="w-full h-11 px-sm bg-surface-container-low rounded-lg text-secondary font-body-md text-body-md shadow-sm cursor-not-allowed outline-none" readonly="" type="text" value="Franc CFA (XOF / FCFA) — Monnaie fixe"/>
<span class="material-symbols-outlined absolute right-3 top-3 text-secondary text-[18px]">lock</span>
</div>
</div>
<div class="md:col-span-2">
<label class="block font-label-sm text-label-sm font-semibold text-on-surface mb-xxs">Langue par défaut de l'interface</label>
<select class="w-full h-11 px-sm bg-surface-container-lowest rounded-lg text-on-surface font-body-md text-body-md shadow-sm outline-none transition-all focus:ring-2 focus:ring-primary/20">
<option selected="">Français (Bénin)</option>
<option>English (West Africa)</option>
</select>
</div>
</div>
</div>

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm space-y-md">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Identité visuelle &amp; Marque</h2>
<p class="font-body-sm text-body-sm text-secondary">Gestion du logotype et des ressources graphiques diffusées dans les e-mails et entêtes.</p>
</div>
<div class="flex flex-col sm:flex-row items-start sm:items-center gap-md bg-surface-container-low p-md rounded-xl">
<div class="w-24 h-24 rounded-lg bg-surface-container-lowest flex items-center justify-center p-xs shadow-sm shrink-0">
<img class="max-h-12 w-auto object-contain" alt="Logo ProcheArtisan" src="https://lh3.googleusercontent.com/aida/AEtjO1X4F4A4Pch6ZtOdB0G6-jymf8nh1BSldFvtTk4zG9f6C5XIbvzMbNh5QP3OidaWkNk9LESRCZo5dp144gHlRwersqSwmmteyEbzlZHyqMPE3WoZaoAIqs3HBO6ziwTybzQo_RGl2r8ytXeEJ8m9cm2JF9830Cit0HKVPajQ7pLzQZDnodYyvnLDQPBaWcsvzywx-BMuqcJbyN-Cj91o2LnPD5XGkVXu7pCHqm67eYhErkJydjQTfQ3q-8g"/>
</div>
<div class="space-y-xxs flex-1">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-bold">Logotype principal vectoriel</span>
<span class="px-xs py-xxs rounded-full bg-primary/10 text-primary font-caption text-caption font-bold">Actif (SVG)</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">
                Recommandé : SVG ou PNG transparent 512x512px. Poids maximum autorisé : 2 Mo. Compatible affichage haute densité Retina.
              </p>
<div class="flex items-center gap-xs pt-xxs">
<button class="inline-flex items-center gap-xxs px-sm py-xs rounded-lg bg-surface-container-lowest text-primary font-label-sm text-label-sm font-bold shadow-sm hover:bg-surface-container transition-colors" type="button">
<span class="material-symbols-outlined text-[18px]">upload</span>
                  Remplacer le logo
                </button>
<button class="px-sm py-xs rounded-lg text-secondary hover:text-error font-label-sm text-label-sm transition-colors" type="button">
                  Supprimer
                </button>
</div>
</div>
</div>
</div>
</div>

<div class="settings-tab-panel space-y-lg${(vm.tab !== 'platform') ? ' hidden' : ''}" id="tab-platform">
<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm space-y-md">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Disponibilité &amp; Accès aux services</h2>
<p class="font-body-sm text-body-sm text-secondary">Contrôle direct de l'accès public, des inscriptions et de l'état opérationnel du serveur.</p>
</div>
<div class="space-y-sm">

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-bold">Inscriptions des clients</span>
<span class="px-xs py-xxs rounded bg-primary-fixed text-on-primary-fixed-variant font-caption text-caption font-semibold">Ouvert</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Autorise les nouveaux particuliers et gestionnaires immobiliers à créer un compte client sur la plateforme.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-bold">Inscriptions des artisans</span>
<span class="px-xs py-xxs rounded bg-primary-fixed text-on-primary-fixed-variant font-caption text-caption font-semibold">Actif</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Permet aux professionnels des métiers manuels et du bâtiment de soumettre leur dossier de candidature.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-bold">Module d'annuaire et de recherche publique</span>
<span class="px-xs py-xxs rounded bg-primary-fixed text-on-primary-fixed-variant font-caption text-caption font-semibold">En ligne</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Les artisans validés apparaissent publiquement dans l'annuaire de recherche géographique par ville et arrondissement.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" type="checkbox" ${vm.bool('artisans.require_subscription_for_visibility') ? html`checked` : ''} data-change="${vm.act(($event) => { vm.setBool('artisans.require_subscription_for_visibility', $event.target.checked); })}"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-bold">Mode maintenance globale programmée</span>
<span class="px-xs py-xxs rounded bg-surface-container text-secondary font-caption text-caption font-semibold">Désactivé</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Affiche un écran de courtoisie aux utilisateurs. Seuls les comptes Super-Administrateurs conservent l'accès aux interfaces.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" id="switch-maintenance" type="checkbox" ${vm.bool('platform.maintenance_mode') ? html`checked` : ''} data-change="${vm.act(($event) => { vm.setBool('platform.maintenance_mode', $event.target.checked); })}"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-error">
</div>
</label>
</div>
</div>
</div>
</div>

<div class="settings-tab-panel space-y-lg${(vm.tab !== 'artisans') ? ' hidden' : ''}" id="tab-artisans">
<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm space-y-md">
<div class="flex items-center justify-between">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Règles de qualification &amp; Conformité Artisans</h2>
<p class="font-body-sm text-body-sm text-secondary">Conditions de validation documentaire (IFU, CIP, diplômes) et quotas géographiques.</p>
</div>
<span class="material-symbols-outlined text-primary text-[28px]">verified</span>
</div>
<div class="space-y-sm">

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-bold">Validation manuelle obligatoire par un administrateur</span>
<span class="px-xs py-xxs rounded bg-primary/10 text-primary font-caption text-caption font-bold">Sécurité renforcée</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Tout artisan inscrit doit impérativement avoir ses pièces justificatives (CIP, IFU, attestations de qualification) examinées avant mise en service.</p>
</div>
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-secondary text-[18px]">lock</span>
<input class="w-5 h-5 accent-primary cursor-not-allowed" checked="" disabled="" type="checkbox"/>
</div>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-bold">Visibilité des profils en cours d'instruction</span>
<span class="px-xs py-xxs rounded bg-surface-container text-secondary font-caption text-caption font-semibold">Strictement masqué</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Interdit formellement aux profils non audités d'apparaître dans les résultats de recherche ou d'être contactés par les usagers.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex flex-col md:flex-row md:items-center justify-between gap-md">
<div class="space-y-xxs max-w-lg">
<span class="font-label-md text-label-md text-on-surface font-bold">Nombre maximal de zones couvertes par défaut</span>
<p class="font-body-sm text-body-sm text-secondary">Limite de communes ou arrondissements qu'un artisan peut sélectionner sans forfait supérieur.</p>
</div>
<div class="flex items-center gap-xs">
<input class="w-20 h-10 px-sm bg-surface-container-lowest rounded-lg text-center font-title text-title text-on-surface font-bold shadow-sm outline-none focus:ring-2 focus:ring-primary/20" max="20" min="1" type="number" value="5"/>
<span class="font-body-sm text-body-sm text-secondary">zones (villes/arrond.)</span>
</div>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<span class="font-label-md text-label-md text-on-surface font-bold">Auto-gestion du catalogue de prestations individuelles</span>
<p class="font-body-sm text-body-sm text-secondary">Permet à l'artisan d'ajouter ses tarifs indicatifs et spécialités à partir de la nomenclature nationale approuvée.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>
</div>
</div>
</div>

<div class="settings-tab-panel space-y-lg${(vm.tab !== 'demandes') ? ' hidden' : ''}" id="tab-demandes">
<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm space-y-md">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Cycle de vie des demandes &amp; Interventions</h2>
<p class="font-body-sm text-body-sm text-secondary">Temporisations système, délais de réponse artisan et conditions de clôture automatique.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-md">

<div class="bg-surface-container-low p-md rounded-xl space-y-sm">
<div class="flex items-center gap-xs text-primary">
<span class="material-symbols-outlined text-[20px]">hourglass_top</span>
<span class="font-label-md text-label-md font-bold text-on-surface">Délai avant expiration de demande</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">
                Temps accordé à l'artisan pour accepter ou refuser un devis avant relance ou réattribution automatique.
              </p>
<select class="w-full h-11 px-sm bg-surface-container-lowest rounded-lg text-on-surface font-label-md text-label-md shadow-sm outline-none focus:ring-2 focus:ring-primary/20">
<option>24 heures (Express)</option>
<option selected="">48 heures (Standard Bénin)</option>
<option>72 heures (Tolérance week-end)</option>
</select>
<div class="flex items-center gap-xxs text-primary font-caption text-caption">
<span class="material-symbols-outlined text-[15px]">sms</span>
                Rappel SMS automatisé déclenché à H+24
              </div>
</div>

<div class="bg-surface-container-low p-md rounded-xl space-y-sm">
<div class="flex items-center gap-xs text-primary">
<span class="material-symbols-outlined text-[20px]">task_alt</span>
<span class="font-label-md text-label-md font-bold text-on-surface">Clôture automatique sans contestation</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">
                Délai après lequel une intervention réalisée passe définitivement à l'état "Terminée" sans réclamation client.
              </p>
<div class="flex items-center gap-xs">
<input class="w-24 h-11 px-sm bg-surface-container-lowest rounded-lg text-center font-title text-title text-on-surface font-bold shadow-sm outline-none focus:ring-2 focus:ring-primary/20" max="30" min="2" type="number" value="7"/>
<span class="font-body-md text-body-md text-secondary">jours post-intervention</span>
</div>
<div class="font-caption text-caption text-secondary">
                Déclenche la libération des fonds et l'invitation à noter l'artisan.
              </div>
</div>
</div>
<div class="space-y-sm pt-xs">

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<span class="font-label-md text-label-md text-on-surface font-bold">Droit d'annulation sans pénalité par le client</span>
<p class="font-body-sm text-body-sm text-secondary">Uniquement autorisé tant que la demande est en statut "En attente" ou au minimum 4h avant le créneau retenu.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<span class="font-label-md text-label-md text-on-surface font-bold">Motif formel obligatoire lors d'un refus de l'artisan</span>
<p class="font-body-sm text-body-sm text-secondary">Exige de l'artisan qu'il justifie son indisponibilité (surcharge, zone hors rayon, motif technique) pour alimenter les statistiques de réactivité.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>
</div>
</div>
</div>

<div class="settings-tab-panel space-y-lg${(vm.tab !== 'avis') ? ' hidden' : ''}" id="tab-avis">
<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm space-y-md">
<div class="flex items-center justify-between">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Avis, Évaluations &amp; Intégrité</h2>
<p class="font-body-sm text-body-sm text-secondary">Protocoles de dépôt des commentaires pour garantir l'absence de faux témoignages.</p>
</div>
<span class="material-symbols-outlined text-secondary text-[24px]">verified</span>
</div>
<div class="space-y-sm">

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="font-label-md text-label-md text-on-surface font-bold">Règle stricte de preuve de service (Anti-triche)</span>
<span class="px-xs py-xxs rounded bg-primary/10 text-primary font-caption text-caption font-bold">Vérification liée</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Seul un usager ayant formellement validé une demande clôturée et payée peut publier une note (1 à 5 étoiles) et un commentaire.</p>
</div>
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-secondary text-[18px]">lock</span>
<input class="w-5 h-5 accent-primary cursor-not-allowed" checked="" disabled="" type="checkbox"/>
</div>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<span class="font-label-md text-label-md text-on-surface font-bold">Procédure de quarantaine sur contestation artisan</span>
<p class="font-body-sm text-body-sm text-secondary">Dès qu'un artisan signale un avis jugé diffamatoire ou inexact, l'avis est masqué provisoirement et redirigé vers la file d'attente de modération admin.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<span class="font-label-md text-label-md text-on-surface font-bold">Publication instantanée des avis vérifiés non signalés</span>
<p class="font-body-sm text-body-sm text-secondary">Les retours d'expérience vérifiés apparaissent directement sur la fiche publique de l'artisan sans attente manuelle.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" type="checkbox" ${vm.bool('reviews.auto_publish') ? html`checked` : ''} data-change="${vm.act(($event) => { vm.setBool('reviews.auto_publish', $event.target.checked); })}"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>
</div>
</div>
</div>

<div class="settings-tab-panel space-y-lg${(vm.tab !== 'notifications') ? ' hidden' : ''}" id="tab-notifications">
<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm space-y-md">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Alertes &amp; Notifications administratives</h2>
<p class="font-body-sm text-body-sm text-secondary">Configuration des déclencheurs d'alerte envoyés par email et dans la cloche système aux administrateurs.</p>
</div>
<div class="space-y-sm">

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-primary text-[18px]">badge</span>
<span class="font-label-md text-label-md text-on-surface font-bold">Nouveau dossier artisan soumis pour validation</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Alerte immédiate avec lien direct vers la fiche de contrôle des documents officiels.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-primary text-[18px]">flag</span>
<span class="font-label-md text-label-md text-on-surface font-bold">Avis client signalé ou contestation de prestation</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Transmission prioritaire pour arbitrage sous 24h ouvrées.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-primary text-[18px]">calendar_month</span>
<span class="font-label-md text-label-md text-on-surface font-bold">Alerte d'échéance des forfaits artisans à J-15</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Envoi automatique du récapitulatif mensuel de renouvellement de licence et relance SMS.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="w-20 h-10 px-sm bg-surface-container-lowest rounded-lg text-center font-title text-title text-on-surface font-bold shadow-sm outline-none focus:ring-2 focus:ring-primary/20" max="365" min="1" type="number" data-value="${vm.num('subscriptions.expiry_warning_days') ?? ''}" data-input="${vm.act(($event) => { vm.setNum('subscriptions.expiry_warning_days', $event.target.value); })}"/>
</label>
</div>

<div class="p-md rounded-xl bg-surface-container-low flex items-center justify-between gap-md">
<div class="space-y-xxs max-w-xl">
<div class="flex items-center gap-xs">
<span class="material-symbols-outlined text-error text-[18px]">security</span>
<span class="font-label-md text-label-md text-on-surface font-bold">Signalement d'anomalies de sécurité ou erreurs API 5xx</span>
</div>
<p class="font-body-sm text-body-sm text-secondary">Notification critique en temps réel en cas de dépassement de seuil d'échecs d'authentification.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" checked="" type="checkbox"/>
<div class="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary">
</div>
</label>
</div>
</div>
</div>
</div>

<div class="settings-tab-panel space-y-lg${(vm.tab !== 'system') ? ' hidden' : ''}" id="tab-system">

<div class="bg-surface-container-lowest rounded-xl p-lg shadow-sm space-y-md">
<div class="flex items-center justify-between">
<div>
<h2 class="font-title text-title text-on-surface font-bold">Journal d'audit des modifications de paramètres</h2>
<p class="font-body-sm text-body-sm text-secondary">Historique des changements opérationnels récents, pour une traçabilité complète.</p>
</div>
<span class="material-symbols-outlined text-secondary text-[22px]">history_edu</span>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead>
<tr class="bg-surface-container-low font-label-sm text-label-sm text-secondary">
<th class="py-xs px-sm rounded-l-lg">Date &amp; Heure</th>
<th class="py-xs px-sm">Opérateur</th>
<th class="py-xs px-sm">Paramètre concerné</th>
<th class="py-xs px-sm">Ancienne valeur</th>
<th class="py-xs px-sm">Nouvelle valeur</th>
<th class="py-xs px-sm rounded-r-lg text-right">Statut</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container-low font-body-sm text-body-sm">
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="py-sm px-sm text-on-surface whitespace-nowrap font-medium">Aujourd'hui, 10:42</td>
<td class="py-sm px-sm text-on-surface">
<div class="flex items-center gap-xs">
<div class="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px]">MH</div>
<span>Marc Houessou</span>
</div>
</td>
<td class="py-sm px-sm font-semibold text-on-surface">Délai réponse artisan</td>
<td class="py-sm px-sm text-secondary line-through">72 heures</td>
<td class="py-sm px-sm text-primary font-bold">48 heures</td>
<td class="py-sm px-sm text-right">
<span class="inline-flex items-center px-xs py-xxs rounded bg-primary/10 text-primary font-caption text-caption font-bold">Appliqué</span>
</td>
</tr>
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="py-sm px-sm text-on-surface whitespace-nowrap font-medium">Hier, 16:15</td>
<td class="py-sm px-sm text-on-surface">
<div class="flex items-center gap-xs">
<div class="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px]">MH</div>
<span>Marc Houessou</span>
</div>
</td>
<td class="py-sm px-sm font-semibold text-on-surface">Zones couvertes max.</td>
<td class="py-sm px-sm text-secondary line-through">3 zones</td>
<td class="py-sm px-sm text-primary font-bold">5 zones</td>
<td class="py-sm px-sm text-right">
<span class="inline-flex items-center px-xs py-xxs rounded bg-primary/10 text-primary font-caption text-caption font-bold">Appliqué</span>
</td>
</tr>
<tr class="hover:bg-surface-container-low/50 transition-colors">
<td class="py-sm px-sm text-on-surface whitespace-nowrap font-medium">18 Mars 2025, 09:20</td>
<td class="py-sm px-sm text-on-surface">
<div class="flex items-center gap-xs">
<div class="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-[10px]">AD</div>
<span>Auditeur DSI</span>
</div>
</td>
<td class="py-sm px-sm font-semibold text-on-surface">Cache applicatif</td>
<td class="py-sm px-sm text-secondary">—</td>
<td class="py-sm px-sm text-on-surface font-semibold">Flush général</td>
<td class="py-sm px-sm text-right">
<span class="inline-flex items-center px-xs py-xxs rounded bg-surface-container text-secondary font-caption text-caption font-bold">Exécuté</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</div>
</div>

<div class="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm hidden items-center justify-center p-md" id="modal-confirm-reset">
<div class="bg-surface-container-lowest rounded-xl max-w-md w-full p-lg shadow-xl space-y-md animate-fade-in">
<div class="w-12 h-12 rounded-full bg-error-container text-error flex items-center justify-center">
<span class="material-symbols-outlined text-[28px]">warning</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">Réinitialiser les paramètres ?</h3>
<p class="font-body-md text-body-md text-secondary mt-xxs">
          Cette action restaurera toutes les valeurs par défaut d'origine pour l'ensemble des modules (délais, quotas, conditions de validation). Toute personnalisation non enregistrée sera perdue.
        </p>
</div>
<div class="flex items-center justify-end gap-sm pt-xs">
<button class="px-md py-xs rounded-lg text-secondary font-label-md text-label-md hover:bg-surface-container transition-colors" id="btn-cancel-modal" type="button">
          Annuler
        </button>
<button class="px-md py-xs rounded-lg bg-error text-on-error font-label-md text-label-md font-semibold shadow-sm hover:bg-error/90 transition-colors" id="btn-confirm-action" type="button">
          Confirmer la réinitialisation
        </button>
</div>
</div>
</div>

<div class="fixed bottom-6 right-6 z-50 transform translate-y-20 opacity-0 pointer-events-none transition-all duration-300 flex items-center gap-sm bg-inverse-surface text-inverse-on-surface px-md py-sm rounded-xl shadow-xl" id="toast-save">
<span class="material-symbols-outlined text-primary-fixed text-[24px]">check_circle</span>
<div>
<div class="font-label-md text-label-md font-bold">Modifications enregistrées</div>
<div class="font-caption text-caption text-inverse-on-surface/80">Base de données synchronisée et cache rafraîchi avec succès.</div>
</div>
</div>
</div>

</main>`;
