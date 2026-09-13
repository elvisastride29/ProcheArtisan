<?php

namespace App\Services;

use App\Mail\ContactMessageReceivedMail;
use App\Models\ContactMessage;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactMessageService
{
    public function __construct(private readonly SettingsService $settings) {}

    /**
     * @param  array{name: string, email: string, subject: string, message: string}  $data
     */
    public function submit(array $data, ?string $ip = null): ContactMessage
    {
        $message = ContactMessage::query()->create([
            'name' => $data['name'],
            'email' => $data['email'],
            'subject' => $data['subject'],
            'message' => $data['message'],
            'ip_address' => $ip,
        ]);

        $to = $this->settings->string('platform.contact_email');
        if (filter_var($to, FILTER_VALIDATE_EMAIL)) {
            dispatch(function () use ($message, $to): void {
                try {
                    Mail::to($to)->send(new ContactMessageReceivedMail($message));
                } catch (Throwable $exception) {
                    report($exception);
                }
            })->afterResponse();
        }

        return $message;
    }
}
