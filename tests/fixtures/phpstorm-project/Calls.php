<?php

declare(strict_types=1);

namespace PhpStormMcpFixture;

require_once __DIR__ . '/Probe.php';

function directMarker(): string
{
    return Probe::marker('direct');
}

function stringMarker(): string
{
    $method = 'marker';

    return Probe::$method('string');
}
