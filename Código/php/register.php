<?php

  include_once("database.php");

  $postdata = file_get_contents("php://input");

  if(isset($postdata) && !empty($postdata))
  {
    $request = json_decode($postdata);
    $name = trim($request->name);
    $pwd = mysqli_real_escape_string($mysqli, trim($request->pwd));
    $email = mysqli_real_escape_string($mysqli, trim($request->email));
    $photo = mysqli_real_escape_string($mysqli, trim($request->photo));
    $sql = "INSERT INTO users(name,password,email,photo) VALUES ('$name',SHA1('$pwd'),'$email','$photo')";

    if ($mysqli->query($sql) === TRUE) {
      $authdata = [
        'name' => $name,
        'pwd' => '',
        'email' => $email,
        'photo' => $photo,
        'Id' => mysqli_insert_id($mysqli)
      ];

      echo json_encode($authdata);
    }

  }

?>
