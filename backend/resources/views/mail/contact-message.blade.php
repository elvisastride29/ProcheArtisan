# Nouveau message de contact

**Nom :** {{ $contactMessage->name }}  
**E-mail :** {{ $contactMessage->email }}  
**Sujet :** {{ $contactMessage->subjectLabel() }}

{{ $contactMessage->message }}
