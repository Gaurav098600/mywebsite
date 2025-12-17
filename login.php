<?php
/*session_start();

$username = $_POST["username"];
$password = $_POST["password"];

$users = file("users.txt");
$found = false;

foreach ($users as $user) {
    list($u, $p) = explode("|", trim($user));
    if ($u == $username && $p == $password) {
        $found = true;
        break;
    }
}

if ($found) {
    $_SESSION["user"] = $username;
    header("Location: home.php");
} else {
    echo "Invalid login! <a href='login.html'>Try again</a>";
}
?>*/

session_start();
include "db.php";

$username = $_POST["username"];
$password = $_POST["password"];

$sql = "SELECT * FROM users WHERE username='$username' AND password='$password'";
$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) == 1) {
    $_SESSION["user"] = $username;
    header("Location: home.php");
} else {
    echo "Invalid login! <a href='login.html'>Try again</a>";
}
?>
