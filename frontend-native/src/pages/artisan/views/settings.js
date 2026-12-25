// Balisage repris du gabarit Angular. « vm » : état et actions de la page.
import { html } from '../../../utils/html.js';

export default (vm) => html`<main class="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
<div class="max-w-5xl mx-auto space-y-8">

<div>
<nav class="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
<span class="hover:text-slate-700 cursor-pointer">Espace Artisan</span>
<svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<span class="text-slate-800 font-semibold">Paramètres</span>
</nav>
<h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Paramètres</h2>
<p class="text-sm sm:text-base text-slate-600 mt-1">Gérez vos préférences et personnalisez votre expérience sur ProcheArtisan.</p>
</div>

<div class="p-4 sm:p-5 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-start gap-3.5 text-blue-900">
<div class="p-2 rounded-xl bg-blue-100/70 text-blue-700 shrink-0 mt-0.5">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<circle cx="12" cy="12" r="10">
</circle>
<line x1="12" x2="12" y1="16" y2="12">
</line>
<line x1="12" x2="12.01" y1="8" y2="8">
</line>
</svg>
</div>
<div class="text-xs sm:text-sm text-blue-900/90 leading-relaxed">
<strong class="font-semibold text-blue-950">Préférences personnelles :</strong> Cette page est dédiée à la personnalisation de vos alertes, de l'affichage et de vos options de confort. Pour vos identifiants de sécurité, accédez à <a class="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800" href="/artisan/security">Sécurité</a>. Pour vos données d'identité, consultez <a class="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800" href="/artisan/account">Mon compte</a>. Pour votre visibilité client, rendez-vous sur <a class="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800" href="/artisan/profile">Mon profil professionnel</a>.
  </div>
</div>

<div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between${(!vm.saved) ? ' hidden' : ''}" id="successBanner">
<div class="flex items-center gap-3">
<div class="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
<path clip-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill-rule="evenodd">
</path>
</svg>
</div>
<p class="text-sm font-medium" id="successText">Vos préférences ont été enregistrées avec succès.</p>
</div>
<button class="text-emerald-700 hover:text-emerald-900 text-sm font-medium" type="button" data-click="${vm.act(($event) => { vm.saved = false; })}">
    Fermer
  </button>
</div>

<form class="space-y-8" id="settingsForm" data-submit="${vm.act(($event) => { vm.save(); })}">

<div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
<div class="p-6 sm:p-7 border-b border-slate-100 flex items-center gap-3">
<div class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9">
</path>
<path d="M13.73 21a2 2 0 0 1-3.46 0">
</path>
</svg>
</div>
<div>
<h3 class="text-lg font-bold text-slate-900">Notifications d'activité</h3>
<p class="text-xs sm:text-sm text-slate-500 mt-0.5">Choisissez les notifications que vous souhaitez recevoir sur votre espace et votre appareil.</p>
</div>
</div>
<div class="divide-y divide-slate-100">

<div class="p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
<div class="space-y-0.5 pr-4">
<h4 class="text-sm font-bold text-slate-900">Nouvelles demandes de prestation</h4>
<p class="text-xs sm:text-sm text-slate-500">Recevoir une notification lorsqu'un client vous envoie une nouvelle demande de dépannage ou devis.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer shrink-0">
<input class="sr-only peer" id="toggle_demandes" name="notify_demandes" type="checkbox" ${vm.prefs.notify_demandes ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.notify_demandes = $event.target.checked; })}"/>
<div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0d8a58]">
</div>
</label>
</div>

<div class="p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
<div class="space-y-0.5 pr-4">
<h4 class="text-sm font-bold text-slate-900">Demandes acceptées ou refusées</h4>
<p class="text-xs sm:text-sm text-slate-500">Être informé des changements de statut et confirmations concernant vos demandes en cours.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer shrink-0">
<input class="sr-only peer" id="toggle_statut" name="notify_status" type="checkbox" ${vm.prefs.notify_status ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.notify_status = $event.target.checked; })}"/>
<div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0d8a58]">
</div>
</label>
</div>

<div class="p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
<div class="space-y-0.5 pr-4">
<h4 class="text-sm font-bold text-slate-900">Nouveaux avis clients</h4>
<p class="text-xs sm:text-sm text-slate-500">Recevoir une alerte lorsqu'un client certifié dépose une évaluation sur votre profil.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer shrink-0">
<input class="sr-only peer" id="toggle_avis" name="notify_reviews" type="checkbox" ${vm.prefs.notify_reviews ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.notify_reviews = $event.target.checked; })}"/>
<div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0d8a58]">
</div>
</label>
</div>

<div class="p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
<div class="space-y-0.5 pr-4">
<h4 class="text-sm font-bold text-slate-900">Rappels d'abonnement</h4>
<p class="text-xs sm:text-sm text-slate-500">Recevoir des alertes de renouvellement et avis d'échéance de votre formule ProcheArtisan.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer shrink-0">
<input class="sr-only peer" id="toggle_abo" name="notify_subscription" type="checkbox" ${vm.prefs.notify_subscription ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.notify_subscription = $event.target.checked; })}"/>
<div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0d8a58]">
</div>
</label>
</div>

<div class="p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
<div class="space-y-0.5 pr-4">
<h4 class="text-sm font-bold text-slate-900">Informations importantes &amp; Sécurité</h4>
<p class="text-xs sm:text-sm text-slate-500">Mises à jour de la plateforme, conseils de visibilité et communications administratives.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer shrink-0">
<input class="sr-only peer" id="toggle_info" name="notify_security" type="checkbox" ${vm.prefs.notify_security ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.notify_security = $event.target.checked; })}"/>
<div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0d8a58]">
</div>
</label>
</div>
</div>
</div>

<div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
<div class="p-6 sm:p-7 border-b border-slate-100 flex items-center gap-3">
<div class="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z">
</path>
<polyline points="22,6 12,13 2,6">
</polyline>
</svg>
</div>
<div>
<h3 class="text-lg font-bold text-slate-900">Communications par e-mail</h3>
<p class="text-xs sm:text-sm text-slate-500 mt-0.5">Gérez les récapitulatifs et communications que vous souhaitez recevoir sur votre adresse e-mail.</p>
</div>
</div>
<div class="divide-y divide-slate-100">

<div class="p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
<div class="space-y-0.5 pr-4">
<h4 class="text-sm font-bold text-slate-900">Résumé hebdomadaire d'activité</h4>
<p class="text-xs sm:text-sm text-slate-500">Recevoir chaque lundi par e-mail la synthèse de vos demandes et avis reçus.</p>
</div>
<label class="relative inline-flex items-center cursor-pointer shrink-0">
<input class="sr-only peer" id="toggle_weekly" name="email_weekly_summary" type="checkbox" ${vm.prefs.email_weekly_summary ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.email_weekly_summary = $event.target.checked; })}"/>
<div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0d8a58]">
</div>
</label>
</div>

<div class="p-5 sm:p-6 flex items-center justify-between gap-4 bg-slate-50/40">
<div class="space-y-0.5 pr-4">
<div class="flex items-center gap-2">
<h4 class="text-sm font-bold text-slate-900">E-mails essentiels du service</h4>
<span class="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-slate-200 text-slate-700">Obligatoire</span>
</div>
<p class="text-xs sm:text-sm text-slate-500">Communications contractuelles, factures d'abonnement et alertes d'accès obligatoires pour le bon fonctionnement du service.</p>
</div>
<label class="relative inline-flex items-center cursor-not-allowed shrink-0 opacity-70" title="Ce paramètre est obligatoire pour le fonctionnement de votre compte ProcheArtisan">
<input class="sr-only peer" disabled="" type="checkbox"/>
<div class="w-11 h-6 bg-[#0d8a58] rounded-full peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5">
</div>
</label>
</div>
</div>
</div>

<div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
<div class="p-6 sm:p-7 border-b border-slate-100 flex items-center gap-3">
<div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<circle cx="12" cy="12" r="5">
</circle>
<line x1="12" x2="12" y1="1" y2="3">
</line>
<line x1="12" x2="12" y1="21" y2="23">
</line>
<line x1="4.22" x2="5.64" y1="4.22" y2="5.64">
</line>
<line x1="18.36" x2="19.78" y1="18.36" y2="19.78">
</line>
<line x1="1" x2="3" y1="12" y2="12">
</line>
<line x1="21" x2="23" y1="12" y2="12">
</line>
<line x1="4.22" x2="5.64" y1="19.78" y2="18.36">
</line>
<line x1="18.36" x2="19.78" y1="5.64" y2="4.22">
</line>
</svg>
</div>
<div>
<h3 class="text-lg font-bold text-slate-900">Apparence</h3>
<p class="text-xs sm:text-sm text-slate-500 mt-0.5">Choisissez l'ambiance visuelle de votre espace artisan.</p>
</div>
</div>
<div class="p-6 sm:p-7">
<div class="grid grid-cols-1 sm:grid-cols-3 gap-4" id="appearanceOptions">

<label class="cursor-pointer relative flex flex-col p-4 rounded-xl border-2 border-[#0d8a58] bg-emerald-50/20 transition-all text-left">
<input class="sr-only" name="theme" type="radio" value="system" ${vm.prefs.theme === 'system' ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.theme = 'system'; })}"/>
<div class="flex items-center justify-between mb-3">
<div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<rect height="14" rx="2" ry="2" width="20" x="2" y="3">
</rect>
<line x1="8" x2="16" y1="21" y2="21">
</line>
<line x1="12" x2="12" y1="17" y2="21">
</line>
</svg>
</div>
<span class="theme-indicator w-4 h-4 rounded-full border-2 border-[#0d8a58] flex items-center justify-center">
<span class="w-2 h-2 rounded-full bg-[#0d8a58]">
</span>
</span>
</div>
<span class="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            Système
            <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800">Auto</span>
</span>
<span class="text-xs text-slate-500 mt-1 leading-relaxed">S'adapte automatiquement aux réglages de votre appareil.</span>
</label>

<label class="cursor-pointer relative flex flex-col p-4 rounded-xl border-2 border-slate-200 hover:border-slate-300 bg-white transition-all text-left">
<input class="sr-only" name="theme" type="radio" value="light" ${vm.prefs.theme === 'light' ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.theme = 'light'; })}"/>
<div class="flex items-center justify-between mb-3">
<div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<circle cx="12" cy="12" r="5">
</circle>
<line x1="12" x2="12" y1="1" y2="3">
</line>
<line x1="12" x2="12" y1="21" y2="23">
</line>
</svg>
</div>
<span class="theme-indicator w-4 h-4 rounded-full border-2 border-slate-300 flex items-center justify-center">
<span class="w-2 h-2 rounded-full bg-transparent">
</span>
</span>
</div>
<span class="text-sm font-bold text-slate-900">Mode Clair</span>
<span class="text-xs text-slate-500 mt-1 leading-relaxed">Thème lumineux optimisé pour la journée et la lecture en extérieur.</span>
</label>

<label class="cursor-pointer relative flex flex-col p-4 rounded-xl border-2 border-slate-200 hover:border-slate-300 bg-white transition-all text-left">
<input class="sr-only" name="theme" type="radio" value="dark" ${vm.prefs.theme === 'dark' ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.theme = 'dark'; })}"/>
<div class="flex items-center justify-between mb-3">
<div class="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z">
</path>
</svg>
</div>
<span class="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-slate-100 text-slate-600 border border-slate-200">Bientôt</span>
</div>
<span class="text-sm font-bold text-slate-900">Mode Sombre</span>
<span class="text-xs text-slate-500 mt-1 leading-relaxed">Thème sombre réduisant la fatigue oculaire en soirée (en cours de déploiement).</span>
</label>
</div>
</div>
</div>

<div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
<div class="p-6 sm:p-7 border-b border-slate-100 flex items-center gap-3">
<div class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<circle cx="12" cy="12" r="10">
</circle>
<line x1="2" x2="22" y1="12" y2="12">
</line>
<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z">
</path>
</svg>
</div>
<div>
<h3 class="text-lg font-bold text-slate-900">Langue</h3>
<p class="text-xs sm:text-sm text-slate-500 mt-0.5">Définissez la langue principale utilisée pour les textes, e-mails et menus de votre espace.</p>
</div>
</div>
<div class="p-6 sm:p-7 max-w-xl space-y-3">
<label class="block text-xs sm:text-sm font-semibold text-slate-700" for="app_language">Langue d'affichage</label>
<div class="relative">
<select class="w-full appearance-none px-4 py-2.5 pr-10 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-[#0d8a58] transition-all text-slate-900 font-sans cursor-pointer" id="app_language" name="language" data-value="${vm.prefs.language ?? ''}" data-change="${vm.act(($event) => { vm.prefs.language = vm.typed(vm.prefs.language, $event.target.value); })}">
<option selected="" value="fr_BJ">Français (Bénin) — Actuel</option>
<option disabled="" value="en">English (Bientôt disponible)</option>
<option disabled="" value="fon">Fon (En cours d'adaptation vocale)</option>
<option disabled="" value="yoruba">Yorùbá (En cours d'adaptation vocale)</option>
</select>
<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
</div>
</div>
<p class="text-xs text-slate-500 leading-relaxed">
        Le français est la langue officielle de ProcheArtisan. D'autres langues régionales et locales seront progressivement proposées.
      </p>
</div>
</div>

<div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
<div class="p-6 sm:p-7 border-b border-slate-100 flex items-center gap-3">
<div class="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z">
</path>
<circle cx="12" cy="10" r="3">
</circle>
</svg>
</div>
<div>
<h3 class="text-lg font-bold text-slate-900">Préférences de localisation</h3>
<p class="text-xs sm:text-sm text-slate-500 mt-0.5">Gérez la manière dont ProcheArtisan utilise votre zone géographique d'intervention pour vous proposer des demandes adaptées.</p>
</div>
</div>
<div class="p-5 sm:p-6 flex items-start sm:items-center justify-between gap-4">
<div class="space-y-1 pr-4">
<div class="flex items-center gap-2">
<h4 class="text-sm font-bold text-slate-900">Prioriser ma zone principale pour les recommandations directes</h4>
<span class="px-2 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-800 rounded-full border border-emerald-200">Zone principale</span>
</div>
<p class="text-xs sm:text-sm text-slate-500 leading-relaxed">
          Les demandes issues de votre zone principale s'afficheront en tête de votre tableau de bord sans altérer vos autres zones configurées.
        </p>
</div>
<label class="relative inline-flex items-center cursor-pointer shrink-0 mt-1 sm:mt-0">
<input class="sr-only peer" id="toggle_prioritize_main_zone" name="prioritize_main_zone" type="checkbox" ${vm.prefs.prioritize_main_zone ? html`checked` : ''} data-change="${vm.act(($event) => { vm.prefs.prioritize_main_zone = $event.target.checked; })}"/>
<div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0d8a58]">
</div>
</label>
</div>
</div>

<div class="pt-2 flex flex-wrap items-center gap-3">
<button class="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl bg-[#0d8a58] hover:bg-[#0a7047] text-white shadow-sm shadow-emerald-700/25 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-600" id="saveBtn" type="submit">
<span>Enregistrer les préférences</span>
</button>
<button class="px-4 py-2.5 text-sm font-medium rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors" type="button" data-click="${vm.act(($event) => { vm.reset(); })}">
      Annuler les modifications
    </button>
</div>
</form>

<div class="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div class="space-y-1">
<h4 class="text-sm font-bold text-slate-900">Réinitialiser les préférences</h4>
<p class="text-xs sm:text-sm text-slate-500">
      Restaurer les valeurs par défaut de ProcheArtisan sans modifier votre compte ni vos demandes historiques.
    </p>
</div>
<button class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-rose-200 transition-colors shrink-0" type="button" data-click="${vm.act(($event) => { vm.resetDefaults(); })}">
<svg class="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8">
</path>
<path d="M21 3v5h-5">
</path>
<path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16">
</path>
<path d="M8 16H3v5">
</path>
</svg>
<span>Réinitialiser par défaut</span>
</button>
</div>

<div class="hidden rounded-2xl border border-slate-200 bg-white p-5">
<details class="group">
<summary class="flex items-center justify-between cursor-pointer font-semibold text-xs sm:text-sm text-slate-700 select-none">
<span class="flex items-center gap-2">
<svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
<path d="M16.5 9.4 7.55 4.24a1.78 1.78 0 0 0-2.5 1.55v12.42a1.78 1.78 0 0 0 2.5 1.55L16.5 14.6a1.78 1.78 0 0 0 0-3.2z">
</path>
</svg>
        Spécifications d'intégration API REST &amp; Laravel Sanctum (/artisan/settings)
      </span>
<span class="text-xs text-slate-400 group-open:rotate-180 transition-transform">▼</span>
</summary>
<div class="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-2 leading-relaxed">
<p>
<strong>Architecture Backend :</strong> Route protégée par <code class="bg-slate-100 px-1 py-0.5 rounded text-emerald-800">auth:sanctum</code> &amp; composant Angular <code class="text-slate-700 font-mono">ArtisanSettingsComponent</code> avec <code class="text-slate-700 font-mono">SettingsService</code> :</p>
<ul class="list-disc pl-5 space-y-1 text-slate-500">
<li>
<code class="text-slate-700 font-mono">GET /api/artisan/settings</code> : retourne l'objet de préférences artisan (notifications, email, appearance, language, location).</li>
<li>
<code class="text-slate-700 font-mono">PUT /api/artisan/settings</code> : met à jour atomiquement les clés de préférences en base de données PostgreSQL/MySQL.</li>
<li>Payload JSON : <code class="text-slate-700 font-mono">préférences artisan (notifications, email, apparence, langue, localisation)</code>.</li>
<li>Validation Laravel avec FormRequest dédiée <code class="text-slate-700 font-mono">UpdateArtisanSettingsRequest</code>.</li>
</ul>
</div>
</details>
</div>
</div>
</main>`;
