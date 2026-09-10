<?php

namespace App\Enums;

enum ReviewModerationStatus: string
{
    case Published = 'published';
    case Hidden = 'hidden';
}
