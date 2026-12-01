<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST["name"];
    $phone = $_POST["phone"];
    $message = $_POST["message"];

    $to = "zbzzz2809@gmail.ru";

    $subject = "Заказ вязаной игрушки от $name";

    $email_message = "Имя: $name\n";
    $email_message .= "Телефон: $phone\n";
    $email_message .= "Сообщение:\n$message";

    mail($to, $subject, $email_message);

    header("Location: thank_you.html");
    exit();
}
?>
