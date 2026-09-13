<?php

namespace Tests\Feature;

use App\Mail\ContactMessageReceivedMail;
use App\Models\ContactMessage;
use App\Models\Setting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class ContactMessageTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Ces scénarios nécessitent MySQL (contraintes natives du schéma).');
        }
    }

    public function test_contact_form_persists_the_message_and_notifies_the_platform(): void
    {
        Mail::fake();
        Setting::query()->create([
            'key' => 'platform.contact_email',
            'value' => 'contact@procheartisan.test',
            'type' => 'string',
            'group' => 'general',
        ]);

        $this->postJson('/api/contact', [
            'name' => 'Marc Houessou',
            'email' => 'marc@example.com',
            'subject' => 'assistance',
            'message' => 'Bonjour, je n’arrive pas à trouver un plombier à Cotonou.',
        ])
            ->assertCreated()
            ->assertJsonPath('message', 'Votre message a bien été envoyé. Nous vous répondrons sous 24 heures ouvrées.');

        $this->assertDatabaseHas('contact_messages', [
            'name' => 'Marc Houessou',
            'email' => 'marc@example.com',
            'subject' => 'assistance',
        ]);

        Mail::assertSent(ContactMessageReceivedMail::class, function (ContactMessageReceivedMail $mail): bool {
            return $mail->contactMessage->email === 'marc@example.com'
                && $mail->hasTo('contact@procheartisan.test');
        });
    }

    public function test_contact_form_validates_required_fields(): void
    {
        $this->postJson('/api/contact', [
            'name' => '',
            'email' => 'pas-un-email',
            'subject' => 'inconnu',
            'message' => 'trop court',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email', 'subject', 'message']);

        $this->assertSame(0, ContactMessage::query()->count());
    }
}
