<?php

namespace App\Mail;

use App\Models\ServiceRequest;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class OpenRequestAvailableMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public ServiceRequest $request,
        public User $artisan,
        public bool $priority = false,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->priority
                ? 'Priorité Premium : une nouvelle demande vous correspond — ProcheArtisan'
                : 'Nouvelle demande disponible — ProcheArtisan',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.open-request-available',
        );
    }
}
