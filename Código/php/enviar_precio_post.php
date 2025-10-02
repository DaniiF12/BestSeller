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
echo ("precios_posts.php");
if(isset($postdata) && !empty($postdata))
{
  $request = json_decode($postdata);
  $tienda = trim($request->tienda);
  $precio = trim($request->precio);
  $enlace = trim($request->enlace);
  $posts_id = mysqli_real_escape_string($mysqli, trim($request->posts_id));
  $sql = "INSERT INTO precios_posts(tienda, precio,enlace, posts_id) VALUES ('$tienda', '$precio', '$enlace', '$posts_id')";

  if ($mysqli->query($sql) === TRUE) {
    $authdata = [
      'tienda' => $tienda,
      'precio' => $precio,
      'enlace' => $enlace,
      'posts_id' => $posts_id,
      'Id' => mysqli_insert_id($mysqli)
    ];

    echo json_encode($authdata);
  }

}



?>
