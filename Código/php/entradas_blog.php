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


//$methodHTTP = $_SERVER['REQUEST_METHOD'];

/*if(empty($_GET)){
  $ctl = new Controller();
  $data = $ctl->getUsers();
  $entradas = $ctl->getEntradas();
  echo json_encode(["users" => $data]);
  echo json_encode(["entradas" => $entradas]);
}else{
  $data = $_GET;
  $ctl = new Controller();
  $result = $ctl->getUser($data);
  echo json_encode([ "data" => $result  ]);

}*/

  $postdata = file_get_contents("php://input");

  $methodHTTP = $_SERVER['REQUEST_METHOD'];

switch ($methodHTTP) {

  case 'GET':
    if(empty($_GET)){
      $ctl = new Controller();
      $data = $ctl->getEntradas();
      echo json_encode(["entradas" => $data]);
    }else{
      $data = $_GET;
      $ctl = new Controller();
      $result = $ctl->getEntrada($data);
      echo json_encode([ "data" => $result  ]);

    }

    break;

      case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        $ctl = new Controller();
        $result = $ctl->addBlog($data);
        echo json_encode([ "data" => $result ]);
        break;


   case 'DELETE':
       $data = $_GET;
       $ctl = new Controller();
       $result = $ctl->deleteEntrada($data);
       echo json_encode([ "data" => $result  ]);
       break;

   case 'PUT';
       $data = json_decode(file_get_contents('php://input'), true);
       $ctl = new Controller();
       $result = $ctl->updateEntrada($data);
       echo json_encode([ "data" => $result  ]);
       break;

  default:
    # code...
    break;
}




?>

