<?php

namespace App\Enums;

enum RequestEventType: string
{
    case Created = 'created';
    case Accepted = 'accepted';
    case Rejected = 'rejected';
    case Cancelled = 'cancelled';
    case Completed = 'completed';
}
