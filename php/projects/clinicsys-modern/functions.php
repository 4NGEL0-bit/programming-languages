<?php
// Common functions for the application

// Buffer output so redirect() still works after a page has printed its header.
if (ob_get_level() === 0) {
    ob_start();
}

if (session_status() == PHP_SESSION_NONE) {
    session_start(); // Ensure session is started for all files that include this
}

// Function to sanitize input data
function sanitize_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Function to redirect to a different page
function redirect($url) {
    while (ob_get_level() > 0) {
        ob_end_clean(); // drop any page output already buffered
    }
    header("Location: " . $url);
    exit();
}

// Function to check if user is logged in
function is_logged_in() {
    return isset($_SESSION["user_id"]);
}

// Function to check user role
function get_user_role() {
    return isset($_SESSION["user_role"]) ? $_SESSION["user_role"] : null;
}

// CSRF protection: every POST form carries a per-session token.
function csrf_token() {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function csrf_field() {
    return '<input type="hidden" name="csrf_token" value="' . htmlspecialchars(csrf_token(), ENT_QUOTES) . '">';
}

// Reject any POST request without a valid token, before the page handles it.
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $sent = $_POST['csrf_token'] ?? '';
    if (!is_string($sent) || !hash_equals(csrf_token(), $sent)) {
        http_response_code(400);
        exit('This form has expired. Go back, reload the page and try again.');
    }
}

// A one-button POST form that changes an appointment's status.
function status_button($appointment_id, $new_status, $label, $danger = false) {
    $style = $danger ? ' style="color: #dc3545;"' : '';
    $confirm = htmlspecialchars("Change this appointment to \"" . $new_status . "\"?", ENT_QUOTES);
    return '<form method="POST" action="update_appointment_status.php" class="inline-action" onsubmit="return confirm(\'' . $confirm . '\');">'
        . csrf_field()
        . '<input type="hidden" name="appointment_id" value="' . (int)$appointment_id . '">'
        . '<input type="hidden" name="status" value="' . htmlspecialchars($new_status, ENT_QUOTES) . '">'
        . '<button type="submit" class="link-button"' . $style . '>' . htmlspecialchars($label) . '</button>'
        . '</form>';
}

// Show and clear a one-time message stored in the session.
function flash_message() {
    if (empty($_SESSION['flash'])) {
        return '';
    }
    $msg = $_SESSION['flash'];
    unset($_SESSION['flash']);
    return '<p class="success-message-login">' . htmlspecialchars($msg) . '</p>';
}

?>
