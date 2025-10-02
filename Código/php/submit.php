<?php

  include_once("database.php");

  $postdata = file_get_contents("php://input");

  if(isset($postdata) && !empty($postdata))
  {
    $request = json_decode($postdata);
    $name = trim($request->name);
    $email = mysqli_real_escape_string($mysqli, trim($request->email));
    $message = mysqli_real_escape_string($mysqli, trim($request->message));
    $sql = "INSERT INTO tickets(name,email,message) VALUES ('$name','$email','$message')";

    if ($mysqli->query($sql) === TRUE) {
      $authdata = [
        'name' => $name,
        'email' => $email,
        'message' => $message,
        'Id' => mysqli_insert_id($mysqli)
      ];

      echo json_encode($authdata);
    }

  }

?>
