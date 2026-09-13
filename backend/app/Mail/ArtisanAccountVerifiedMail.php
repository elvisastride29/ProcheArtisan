<?php

namespace App\Mail;

use App\Models\ArtisanProfile;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ArtisanAccountVerifiedMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public ArtisanProfile $profile) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Votre compte artisan a été validé — ProcheArtisan',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.artisan-verified',
        );
    }
}
