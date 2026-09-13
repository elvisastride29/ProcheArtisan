<?php

namespace App\Enums;

enum RequestEventType: string
{
    case Created = 'created';
    case Accepted = 'accepted';
    case Rejected = 'rejected';
    case Cancelled = 'cancelled';
    case Completed = 'completed';
    case Interested = 'interested';
    case ModerationApproved = 'moderation_approved';
    case ModerationRejected = 'moderation_rejected';
}
