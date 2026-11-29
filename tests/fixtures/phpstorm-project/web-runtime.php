<?php

declare(strict_types=1);

header('Content-Type: application/json');
echo json_encode([
    'fixture' => 'phpstorm-mcp-php-runtime',
    'version' => PHP_VERSION,
    'sapi' => PHP_SAPI,
], JSON_THROW_ON_ERROR);
