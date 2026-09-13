<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ArtisanProfile;
use App\Support\ArtisanIdentityMedia;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ArtisanCipController extends Controller
{
    public function show(ArtisanProfile $artisanProfile): StreamedResponse
    {
        return ArtisanIdentityMedia::stream($artisanProfile->cip_photo_path);
    }
}
