<?php
/*$username = $_POST["username"];
$password = $_POST["password"];
$email = $_POST["email"];
$name = $_POST["name"];
$address = $_POST["address"];

$file = fopen("users.txt", "a");
fwrite($file, "$username|$password|$email|$name|$address\n");
fclose($file);

echo "Signup successful! <a href='login.html'>Login now</a>";
?>*/

include "db.php";

$username = $_POST["username"];
$password = $_POST["password"];
$email = $_POST["email"];
$name = $_POST["name"];
$address = $_POST["address"];

$sql = "INSERT INTO users (username, password, email, name, address)
        VALUES ('$username', '$password', '$email', '$name', '$address')";

if (mysqli_query($conn, $sql)) {
    echo "Signup successful! <a href='login.html'>Login now</a>";
} else {
    echo "Error: " . mysqli_error($conn);
}
?>
