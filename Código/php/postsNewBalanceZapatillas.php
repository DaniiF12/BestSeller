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
      $data = $ctl->getPostsNewBalanceZapatillas();
      echo json_encode(["posts" => $data]);
    }else{
      $data = $_GET;
      $ctl = new Controller();
      $result = $ctl->getPost($data);
      echo json_encode([ "data" => $result  ]);

    }

    break;

      case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        $ctl = new Controller();
        $result = $ctl->addPost($data);
        echo json_encode([ "data" => $result ]);
        break;


   case 'DELETE':
       $data = $_GET;
       $ctl = new Controller();
       $result = $ctl->deletePost($data);
       echo json_encode([ "data" => $result  ]);
       break;

   case 'PUT';
       $data = json_decode(file_get_contents('php://input'), true);
       $ctl = new Controller();
       $result = $ctl->updatePost($data);
       echo json_encode([ "data" => $result  ]);
       break;

  default:
    # code...
    break;
}





?>

