<?php

namespace App\Enums;

enum UserRole: string
{
    case Client = 'client';
    case Artisan = 'artisan';
    case Admin = 'admin';
}
