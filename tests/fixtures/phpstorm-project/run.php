<?php

declare(strict_types=1);

require_once __DIR__ . '/Calls.php';

$mode = $argv[1] ?? 'pass';
if ($mode === 'delay') {
    usleep(1500000);
}

echo PhpStormMcpFixture\directMarker(), PHP_EOL;
echo PhpStormMcpFixture\stringMarker(), PHP_EOL;
exit($mode === 'fail' ? 7 : 0);
