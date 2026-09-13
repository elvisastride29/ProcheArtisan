<?php

namespace App\Providers;

use App\Models\RequestMessage;
use App\Models\ServiceRequest;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Routing\UrlGenerator;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(UrlGenerator $url): void
    {
        JsonResource::withoutWrapping();

        Route::bind('requestMessage', function (string $value, \Illuminate\Routing\Route $route): RequestMessage {
            $serviceRequest = $route->parameter('serviceRequest');
            $requestId = $serviceRequest instanceof ServiceRequest
                ? $serviceRequest->id
                : $serviceRequest;

            abort_unless(filled($requestId), 404);

            return RequestMessage::query()
                ->where('service_request_id', $requestId)
                ->whereKey($value)
                ->firstOrFail();
        });

        if ($this->app->environment('production')) {
            $url->forceScheme('https');
        }
    }
}
