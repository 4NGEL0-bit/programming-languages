<?php
// Database configuration (env-aware: Docker injects DB_*; falls back to local defaults)
define("DB_HOST", getenv('DB_HOST') ?: "localhost");
define("DB_USER", getenv('DB_USER') ?: "root");
define("DB_PASS", getenv('DB_PASS') ?: "");
define("DB_NAME", getenv('DB_NAME') ?: "clinic_db");

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) {
    error_log('Database connection failed: ' . $conn->connect_error);
    http_response_code(503);
    die('The service is temporarily unavailable. Try again later.');
}
$conn->set_charset("utf8mb4");
function close_connection($connection) { $connection->close(); }
