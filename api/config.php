<?php
/**
 * GET IMPECCABLE — API CONFIG
 * Update these values to match your local XAMPP / MySQL setup.
 */

define('DB_HOST', 'localhost');
define('DB_NAME', 'get_impeccable');
define('DB_USER', 'root');          // default XAMPP user
define('DB_PASS', '');              // default XAMPP has empty password

/* Allow requests from your frontend (Vite dev server + any production origin). */
$allowed_origins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost',
    'http://localhost:3000',
];

$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
if (in_array($origin, $allowed_origins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
