<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactMessage extends Model
{
    public const SUBJECTS = [
        'assistance' => 'Assistance particulier',
        'artisan' => 'Question abonnement artisan',
        'signalement' => 'Signaler un profil',
        'partenariat' => 'Partenariat',
        'autre' => 'Autre',
    ];

    protected $fillable = [
        'name',
        'email',
        'subject',
        'message',
        'ip_address',
    ];

    public function subjectLabel(): string
    {
        return self::SUBJECTS[$this->subject] ?? $this->subject;
    }
}
