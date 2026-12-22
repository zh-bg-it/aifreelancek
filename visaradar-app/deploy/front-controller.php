<?php

use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Subdirectory deployment: this file lives in <site-root>/visaradar/index.php
// while the Laravel application lives in <site-root>/visaradar-app/.
require __DIR__ . '/../visaradar-app/vendor/autoload.php';

$app = require_once __DIR__ . '/../visaradar-app/bootstrap/app.php';

$app->handleRequest(Request::capture());
