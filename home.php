<?php
session_start();
if (!isset($_SESSION["user"])) {
    header("Location: login.html");
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Home</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="box">
    <h2>Welcome, <?php echo $_SESSION["user"]; ?></h2>
    <p>You are logged in.</p>

    <a class="btn" href="logout.php">Logout</a>
</div>

</body>
</html>