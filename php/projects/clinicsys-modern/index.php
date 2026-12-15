<?php
// Auth + session logic must run BEFORE any HTML output (headers not yet sent)
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}
require_once 'db.php';
require_once 'functions.php';

$error_message = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = trim($_POST["email"]);
    $password = $_POST["password"]; // never altered: checked exactly as typed

    if (empty($email) || empty($password)) {
        $error_message = "Email and password are required.";
    } else {
        $stmt = $conn->prepare("SELECT id, nom, mot_de_passe, role FROM users WHERE email = ?");
        if ($stmt === false) {
            $error_message = "Database error: Could not prepare statement.";
        } else {
            $stmt->bind_param("s", $email);
            $stmt->execute();
            $result = $stmt->get_result();

            if ($result->num_rows == 1) {
                $user = $result->fetch_assoc();
                $stored = $user["mot_de_passe"];
                $is_hash = password_get_info($stored)["algo"] !== null;
                $valid = $is_hash
                    ? password_verify($password, $stored)
                    : hash_equals($stored, $password); // legacy plaintext row, upgraded below
                if ($valid && !$is_hash) {
                    $new_hash = password_hash($password, PASSWORD_DEFAULT);
                    $upgrade = $conn->prepare("UPDATE users SET mot_de_passe = ? WHERE id = ?");
                    $upgrade->bind_param("si", $new_hash, $user["id"]);
                    $upgrade->execute();
                    $upgrade->close();
                }
                if ($valid) {
                    session_regenerate_id(true);
                    $_SESSION["user_id"] = $user["id"];
                    $_SESSION["user_name"] = $user["nom"];
                    $_SESSION["user_role"] = $user["role"];
                    redirect("dashboard.php");
                } else {
                    $error_message = "Invalid email or password.";
                }
            } else {
                $error_message = "Invalid email or password.";
            }
            $stmt->close();
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Clinic Appointment System - Login</title>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&family=Orbitron:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="login-container">
        <div class="login-art-panel">
            <!-- Placeholder for futuristic medical animation or graphic -->
            <div class="art-content">
                <h2>Future of Health, Today.</h2>
                <p>Seamlessly manage appointments and patient care with our next-generation platform.</p>
                <div class="animated-bg-shapes">
                    <span></span><span></span><span></span><span></span><span></span>
                    <span></span><span></span><span></span><span></span><span></span>
                </div>
            </div>
        </div>
        <div class="login-form-panel">
            <div class="form-wrapper">
                <div class="logo-header">
                    <!-- You can replace text with an actual logo image -->
                    <h1>ClinicSys</h1>
                    <p>Welcome Back! Please login to your account.</p>
                </div>
                <form action="index.php" method="POST" class="login-form">
                    <?php echo csrf_field(); ?>
                    <?php if (!empty($error_message)): ?>
                        <div class="error-message-login"><?php echo $error_message; ?></div>
                    <?php endif; ?>
                    <div class="form-group">
                        <label for="email">Email Address</label>
                        <input type="email" id="email" name="email" placeholder="Enter your email" required>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password" placeholder="Enter your password" required>
                    </div>
                    <div class="form-options">
                        <label class="remember-me">
                            <input type="checkbox" name="remember">
                            Remember me
                        </label>
                        <span class="forgot-password">Forgot your password? Ask the clinic administrator to reset it.</span>
                    </div>
                    <button type="submit" class="btn-login">Login</button>
                </form>
                <div class="register-link">
                    <p>Don't have an account? <a href="register.php">Sign Up</a></p>
                </div>
            </div>
        </div>
    </div>
    <script src="animations.js"></script> <!-- Placeholder for JS animations -->
</body>
</html>

