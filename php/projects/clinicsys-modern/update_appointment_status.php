<?php
// Changes an appointment's status. POST only; the CSRF token is checked in functions.php.
require_once 'db.php';
require_once 'functions.php';

if (!is_logged_in()) {
    redirect('index.php');
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect('appointments.php');
}

$role = get_user_role();
$user_id = (int)$_SESSION['user_id'];
$appointment_id = (int)($_POST['appointment_id'] ?? 0);
$new_status = (string)($_POST['status'] ?? '');

// Which status each role may set, and from which current statuses.
$allowed = [
    'nurse'   => ['checked-in' => ['scheduled'], 'ready_for_doctor' => ['checked-in']],
    'doctor'  => ['completed'  => ['scheduled', 'checked-in', 'ready_for_doctor']],
    'patient' => ['cancelled'  => ['scheduled']],
    'admin'   => ['cancelled'  => ['scheduled', 'checked-in', 'ready_for_doctor']],
];

if ($appointment_id <= 0 || !isset($allowed[$role][$new_status])) {
    $_SESSION['flash'] = 'That change is not allowed.';
    redirect('appointments.php');
}

$from = $allowed[$role][$new_status];
$placeholders = implode(',', array_fill(0, count($from), '?'));
$sql = "UPDATE appointments SET status = ? WHERE id = ? AND status IN ($placeholders)";
$types = 'si' . str_repeat('s', count($from));
$params = array_merge([$new_status, $appointment_id], $from);

// Doctors and patients may only change their own appointments.
if ($role === 'doctor') {
    $sql .= ' AND doctor_id = ?';
    $types .= 'i';
    $params[] = $user_id;
} elseif ($role === 'patient') {
    $sql .= ' AND patient_id = ?';
    $types .= 'i';
    $params[] = $user_id;
}

$stmt = $conn->prepare($sql);
if (!$stmt) {
    error_log('update_appointment_status.php: prepare failed: ' . $conn->error);
    $_SESSION['flash'] = 'The appointment could not be updated. Try again later.';
    redirect('appointments.php');
}
$stmt->bind_param($types, ...$params);
$stmt->execute();
$changed = $stmt->affected_rows;
$stmt->close();

$_SESSION['flash'] = $changed === 1
    ? 'Appointment updated.'
    : 'The appointment was not updated. It may have changed already, or it is not yours to change.';
redirect('appointments.php');
