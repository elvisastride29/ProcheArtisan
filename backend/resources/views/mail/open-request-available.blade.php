@php
    $category = $request->service?->category?->name ?: $request->service?->name ?: 'un artisan';
    $url = rtrim((string) config('app.frontend_url'), '/').'/artisan/requests/'.$request->id;
@endphp

# Nouvelle demande disponible

Bonjour {{ $artisan->first_name ?: 'Artisan' }},

@if ($priority)
En tant qu’artisan **Premium**, vous êtes informé en priorité.
@endif

Un client recherche un **{{ $category }}** à **{{ $request->city }}{{ $request->district ? ' — '.$request->district : '' }}**.

**{{ $request->title }}**

{{ \Illuminate\Support\Str::limit((string) $request->description, 280) }}

<x-mail::button :url="$url">
Consulter la demande
</x-mail::button>

Merci de votre confiance,<br>
{{ config('app.name') }}
