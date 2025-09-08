<?php
session_start();
include("config/config.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['register'])) {
    $username = trim($_POST['username']);
    $password = trim($_POST['password']);

    // Check if username already exists
    $sql = "SELECT * FROM test WHERE username = ?";
    $stmt = $db->prepare($sql);
    $stmt->execute([$username]);
    $existingUser = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($existingUser) {
        $error = "Username already taken!";
    } else {
        // Hash the password before storing
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

        $insert = "INSERT INTO test (username, password) VALUES (?, ?)";
        $stmt = $db->prepare($insert);
        $stmt->execute([$username, $hashedPassword]);

        // Auto-login after registration
        $_SESSION['username'] = $username;
        header("Location: home.php");
        exit();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Register</title>
    <link rel="stylesheet" href="asset/css/login.css"> <!-- reusing same css -->
</head>
<body>
    <div class="login-container">
        <h2>Create Account</h2>
        <?php if (!empty($error)) echo "<p class='error'>$error</p>"; ?>
        <form method="post">
            <label>Username:</label>
            <input type="text" name="username" required>
            
            <label>Password:</label>
            <input type="password" name="password" required>
            
            <button type="submit" name="register">Register</button>
        </form>
        <p style="margin-top: 15px; font-size: 14px;">
            Already have an account? <a href="login.php">Login here</a>
        </p>
    </div>
</body>
</html>

