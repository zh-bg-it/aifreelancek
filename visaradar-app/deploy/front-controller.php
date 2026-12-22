<?php

use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// The host's nginx does not pass PATH_INFO, so article links use
// index.php?path=opportunities/{slug}. Translate that back to a normal
// Laravel request URI before handling.
if (isset($_GET['path']) && is_string($_GET['path'])) {
    $visaPath = ltrim($_GET['path'], '/');
    $_SERVER['REQUEST_URI'] = '/visaradar/index.php/' . $visaPath;
    $_SERVER['PATH_INFO'] = '/' . $visaPath;
    unset($_GET['path']);
}

// Subdirectory deployment: this file lives in <site-root>/visaradar/index.php
// while the Laravel application lives in <site-root>/visaradar-app/.
require __DIR__ . '/../visaradar-app/vendor/autoload.php';

$app = require_once __DIR__ . '/../visaradar-app/bootstrap/app.php';

$app->handleRequest(Request::capture());
