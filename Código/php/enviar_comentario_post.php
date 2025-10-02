<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Allow: GET, POST, OPTIONS, PUT, DELETE");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: X-API-KEY, Origin, Authorization,X-Requested-With, Content-Type, Accept,Access-Control-Request-Method");

include_once("database.php");
include_once("conexion.php");
include_once("controller.php");

$postdata = file_get_contents("php://input");
echo ("comentarios_posts.php");
if(isset($postdata) && !empty($postdata))
{
  $request = json_decode($postdata);
  $comentario = trim($request->comentario);
  $nota = trim($request->nota);
  $posts_id = mysqli_real_escape_string($mysqli, trim($request->posts_id));
  $sql = "INSERT INTO comentarios_posts(comentario, nota, posts_id) VALUES ('$comentario', '$nota', '$posts_id')";

  if ($mysqli->query($sql) === TRUE) {
    $authdata = [
      'comentario' => $comentario,
      'nota' => $nota,
      'posts_id' => $posts_id,
      'Id' => mysqli_insert_id($mysqli)
    ];

    echo json_encode($authdata);
  }

}



?>
