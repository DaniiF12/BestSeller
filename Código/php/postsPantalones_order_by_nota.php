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


$methodHTTP = $_SERVER['REQUEST_METHOD'];

switch ($methodHTTP) {

  case 'GET':
    if(empty($_GET)){
      $ctl = new Controller();
      $data = $ctl->getPostsPantalonesByNota();
      echo json_encode(["posts" => $data]);
    }else{
      $data = $_GET;
      $ctl = new Controller();
      $result = $ctl->getPostsPantalonesByNota($data);
      echo json_encode([ "data" => $result  ]);

    }

  default:
    # code...
    break;
}





?>

