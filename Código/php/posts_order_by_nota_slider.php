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
    if (isset($_GET['value1']) && isset($_GET['value2'])) {
    $value1 = $_GET['value1'];
    $value2 = $_GET['value2'];
    echo "Value1: $value1, Value2: $value2";
} else {
    echo "Parámetros no recibidos.";
}


  default:
    # code...
    break;
}





?>

