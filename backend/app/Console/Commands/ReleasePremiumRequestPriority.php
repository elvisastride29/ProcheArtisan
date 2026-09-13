<?php

namespace App\Console\Commands;

use App\Services\RequestDistributionService;
use Illuminate\Console\Command;

class ReleasePremiumRequestPriority extends Command
{
    protected $signature = 'requests:release-premium-priority';

    protected $description = 'Ouvre les demandes validées aux artisans non Premium après le délai d’exclusivité et les notifie.';

    public function handle(RequestDistributionService $distribution): int
    {
        $released = $distribution->releaseExpiredWindows();

        $this->info($released === 0
            ? 'Aucune demande à libérer.'
            : $released.' demande(s) ouverte(s) aux artisans non Premium.');

        return self::SUCCESS;
    }
}
