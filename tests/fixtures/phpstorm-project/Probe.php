<?php

declare(strict_types=1);

namespace PhpStormMcpFixture;

use DateTimeImmutable;
use RuntimeException;

final class Probe
{
    public static function marker(string $target): string
    {
        if ($target === '') {
            throw new RuntimeException('A fixture target is required');
        }

        return 'fixture-' . $target;
    }
}
