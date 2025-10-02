<?php
 
class Controller{

  public function getUsers(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM users ORDER BY name";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "name" => $row['name'],
                  "email" => $row['email'],
                  "status" => $row['status'],
                  "photo" => $row['photo']);
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getUser($data){
    $id = $data['id'];
    $list = array();
    $conexion = new Conexion();
    $db = $conexion->getConexion();
    $query = "SELECT * FROM users WHERE id=:id";
    $statement = $db->prepare($query);
    $statement->bindParam(':id', $id);
    $statement->execute();
    while($row = $statement->fetch()) {
          $list[] = array(
            "id" => $row['id'],
            "name" => $row['name'],
            "email" => $row['email'],
            "status" => $row['status'],
            "photo" => $row['photo']);
          }//fin del ciclo while

    return $list[0];
  }

  public function updateUser($data){
    try{
       $id = $data['id'];
       $name = $data['name'];
       $email = $data['email'];
       $status = $data['status'];
       $conexion = new Conexion();
       $db = $conexion->getConexion();
       $query="UPDATE users SET name=:n, email=:e, status=:s
               WHERE id=:id";
       $statement= $db->prepare($query);
       $statement->bindParam(":n", $name);
       $statement->bindParam(":e", $email);
       $statement->bindParam(":s", $status);
       $statement->bindParam(":id", $id);
       $result = $statement->execute();
       if($result){ return "updated"; }

         return "error!";

      } catch(PDOException $e){
        echo "¡Error!: " . $e->getMessage() . "<br/>";
      }
   }

   public function updatePrecio($data){
    try{
       $id = $data['id'];
       $tienda = $data['tienda'];
       $precio = $data['precio'];
       $conexion = new Conexion();
       $db = $conexion->getConexion();
       $query="UPDATE precios_posts SET tienda=:t, precio=:p 
               WHERE id=:id";
       $statement= $db->prepare($query);
       $statement->bindParam(":t", $tienda);
       $statement->bindParam(":p", $precio);
       $statement->bindParam(":id", $id);
       $result = $statement->execute();
       if($result){ return "updated"; }

         return "error!";

      } catch(PDOException $e){
        echo "¡Error!: " . $e->getMessage() . "<br/>";
      }
   }


   public function editar($data){
    try{
      $id = $data['id'];
      $name = $data['name'];
      $email = $data['email'];
      $photo = $data['photo'];
      $conexion = new Conexion();
      $db = $conexion->getConexion();
      $query="UPDATE users SET name=:n, email=:e, photo=:p WHERE id=:id";
      $statement= $db->prepare($query);
      $statement->bindParam(":n", $name);
      $statement->bindParam(":e", $email);
      $statement->bindParam(":p", $photo);
      $statement->bindParam(":id", $id);
      $result = $statement->execute();
       if($result){       
        return json_encode("update");
       }
  
         return "error!";
  
      } catch(PDOException $e){
        echo "¡Error!: " . $e->getMessage() . "<br/>";
      }
   }


  public function addUser($data){
    try{
        $name = $data['name'];
        $email = $data['email'];
        $photo = $data['photo'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "INSERT INTO users (name, email, photo) VALUES (:name,:email,:photo)";
        $statement = $db->prepare($query);
        $statement->bindParam(":name", $name);
        $statement->bindParam(":email", $email);
        $statement->bindParam(":photo", $photo);
        $result = $statement->execute();
        if($result){
           return "successfully";
        }
         return "error!";

       } catch (PDOException $e) {
        echo "¡Error!: " . $e->getMessage() . "<br/>";
     }
  }

  public function addDeseo($data){
    try{
        $name = $data['name'];
        $marca = $data['marca'];
        $tipo = $data['tipo'];
        $nota = $data['nota'];
        $photo = $data['photo'];
        $user_id = $data['user_id'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "INSERT INTO deseos (name, marca, tipo, nota, photo, user_id) VALUES (:name, :marca, :tipo, :nota, :photo, :user_id)";
        $statement = $db->prepare($query);
        $statement->bindParam(":name", $name);
        $statement->bindParam(":marca", $marca);
        $statement->bindParam(":tipo", $tipo);
        $statement->bindParam(":nota", $nota);
        $statement->bindParam(":photo", $photo);
        $statement->bindParam(":user_id", $user_id);
        $result = $statement->execute();
        if($result){
           return "successfully";
        }
         return "error!";

       } catch (PDOException $e) {
        echo "¡Error!: " . $e->getMessage() . "<br/>";
     }
  }

  public function getDeseos(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM deseos ORDER BY name";
         $statement = $db->prepare($query);    
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "user_id" => $row['user_id'],
                  "name" => $row['name'],
                  "marca" => $row['marca'],
                  "tipo" => $row['tipo'],
                  "nota" => $row['nota'],
                  "photo" => $row['photo']);
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getDeseo($data){
    $id = $data['id'];
    $list = array();
    $conexion = new Conexion();
    $db = $conexion->getConexion();
    $query = "SELECT * FROM deseos WHERE user_id=:id";
    $statement = $db->prepare($query);
    $statement->bindParam(':id', $id);
    $statement->execute();
    while($row = $statement->fetch()) {
          $list[] = array(
            "id" => $row['id'],
            "user_id" => $row['user_id'],
            "name" => $row['name'],
            "marca" => $row['marca'],
            "tipo" => $row['tipo'],
            "nota" => $row['nota'],
            "photo" => $row['photo']);
          }//fin del ciclo while

    return $list[0];
  }

  public function deleteDeseo($data){
    try{
        $id = $data['id'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "DELETE FROM deseos WHERE id = :id";
        $statement = $db->prepare($query);
        $statement->bindParam(":id", $id);
        $result = $statement->execute();
        if($result){
        return "successfully";
      }
      return "error!";

      }catch(PDOException $e){
        echo "¡Error!: " . $e->getMessage() . "<br/>";
      }
  }

  public function addPost($data){
    try{
        $title = $data['title'];
        $photo = $data['photo'];
        $marca = $data['marca'];
        $tipo = $data['tipo'];
        $nota = $data['nota'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "INSERT INTO posts (title, photo, marca, tipo, nota) VALUES (:title,:photo,:marca,:tipo,:nota)";
        $statement = $db->prepare($query);
        $statement->bindParam(":title", $title);
        $statement->bindParam(":photo", $photo);
        $statement->bindParam(":marca", $marca);
        $statement->bindParam(":tipo", $tipo);
        $statement->bindParam(":nota", $nota);
        $result = $statement->execute();
        if($result){
           return "successfully";
        }
         return "error!";

       } catch (PDOException $e) {
        echo "¡Error!: " . $e->getMessage() . "<br/>";
     }
  }

  public function getPosts(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function addPrecio($data){
    try{
        $tienda = $data['tienda'];
        $precio = $data['precio'];
        $enlace = $data['enlace'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "INSERT INTO precios_posts (tienda, precio, enlace) VALUES (:tienda,:precio,:enlace)";
        $statement = $db->prepare($query);
        $statement->bindParam(":tienda", $tienda);
        $statement->bindParam(":precio", $precio);
        $statement->bindParam(":enlace", $enlace);
        $result = $statement->execute();
        if($result){
           return "successfully";
        }
         return "error!";

       } catch (PDOException $e) {
        echo "¡Error!: " . $e->getMessage() . "<br/>";
     }
  }

   public function getPrecios(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM precios_posts ORDER BY precio ASC";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "tienda" => $row['tienda'],
              "precio" => $row['precio'],
              "enlace" => $row['enlace'],
              "posts_id" => $row['posts_id']);
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPrecio($data){
    $id = $data['id'];
    $list = array();
    $conexion = new Conexion();
    $db = $conexion->getConexion();
    $query = "SELECT * FROM precios_posts WHERE id=:id";
    $statement = $db->prepare($query);
    $statement->bindParam(':id', $id);
    $statement->execute();
    while($row = $statement->fetch()) {
          $list[] = array(
            "id" => $row['id'],
              "tienda" => $row['tienda'],
              "precio" => $row['precio'],
              "enlace" => $row['enlace'],
              "posts_id" => $row['posts_id']);
          }//fin del ciclo while

    return $list[0];
  }

   public function deletePrecio($data){
    try{
        $id = $data['id'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "DELETE FROM precios_posts WHERE id = :id";
        $statement = $db->prepare($query);
        $statement->bindParam(":id", $id);
        $result = $statement->execute();
        if($result){
        return "successfully";
      }
      return "error!";

      }catch(PDOException $e){
        echo "¡Error!: " . $e->getMessage() . "<br/>";
      }
  }


   public function getPostsSudaderas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE tipo='sudadera'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsCamisetas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE tipo='camiseta'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsPantalones(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE tipo='pantalón'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsZapatillas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE tipo='zapatillas'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsMejores(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts ORDER BY nota DESC LIMIT 5";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsPeores(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts ORDER BY nota ASC LIMIT 5";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNike(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='nike'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsAdidas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='adidas'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsReebok(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='reebok'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNewBalance(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='new balance'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function listarRopa($data){
    try{
         $list = array();
         $marca = $data['marca'];
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca=:marca";
         $statement = $db->prepare($query);
         $statement->bindParam(':marca', $marca);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "title" => $row['title'],
                  "photo" => $row['photo'],
                  "marca" => $row['marca'],
                  "tipo" => $row['tipo'],
                  "nota" => $row['nota'],
                  "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNikePantalones(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='nike' AND tipo='pantalón'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNewBalancePantalones(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='new balance' AND tipo='pantalón'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsAdidasPantalones(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='adidas' AND tipo='pantalón'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsReebokPantalones(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='reebok' AND tipo='pantalón'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNikeSudaderas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='nike' AND tipo='sudadera'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNewBalanceSudaderas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='new balance' AND tipo='sudadera'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsAdidasSudaderas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='adidas' AND tipo='sudadera'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsReebokSudaderas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='reebok' AND tipo='sudadera'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNikeCamisetas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='nike' AND tipo='camiseta'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNewBalanceCamisetas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='new balance' AND tipo='camiseta'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsAdidasCamisetas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='adidas' AND tipo='camiseta'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsReebokCamisetas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='reebok' AND tipo='camiseta'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNikeZapatillas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='nike' AND tipo='zapatillas'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsNewBalanceZapatillas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='new balance' AND tipo='zapatillas'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsAdidasZapatillas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='adidas' AND tipo='zapatillas'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsReebokZapatillas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE marca='reebok' AND tipo='zapatillas'";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
              "id" => $row['id'],
              "title" => $row['title'],
              "photo" => $row['photo'],
              "marca" => $row['marca'],
              "tipo" => $row['tipo'],
              "nota" => $row['nota'],
              "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }


  public function getPost($data){
    $id = $data['id'];
    $list = array();
    $conexion = new Conexion();
    $db = $conexion->getConexion();
    $query = "SELECT * FROM posts WHERE id=:id";
    $statement = $db->prepare($query);
    $statement->bindParam(':id', $id);
    $statement->execute();
    while($row = $statement->fetch()) {
          $list[] = array(
            "id" => $row['id'],
            "title" => $row['title'],
            "photo" => $row['photo'],
            "marca" => $row['marca'],
            "tipo" => $row['tipo'],
            "nota" => $row['nota'],
            "aprobado" => intval($row['aprobado']));
          }//fin del ciclo while

    return $list[0];
  }


   public function getPostsByNota(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts ORDER BY nota DESC";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "title" => $row['title'],
                  "photo" => $row['photo'],
                  "marca" => $row['marca'],
                  "tipo" => $row['tipo'],
                  "nota" => $row['nota'],
                  "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsByNotaSlider($data){
    try{
         $value1 = $data['value1'];
         $value2 = $data['value2'];
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE nota BETWEEN $value1 AND $value2";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "title" => $row['title'],
                  "photo" => $row['photo'],
                  "marca" => $row['marca'],
                  "tipo" => $row['tipo'],
                  "nota" => $row['nota'],
                  "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }


   public function getPostsCamisetasByNota(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE tipo='camiseta' ORDER BY nota DESC";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "title" => $row['title'],
                  "photo" => $row['photo'],
                  "marca" => $row['marca'],
                  "tipo" => $row['tipo'],
                  "nota" => $row['nota'],
                  "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsSudaderasByNota(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE tipo='sudadera' ORDER BY nota DESC";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "title" => $row['title'],
                  "photo" => $row['photo'],
                  "marca" => $row['marca'],
                  "tipo" => $row['tipo'],
                  "nota" => $row['nota'],
                  "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostsPantalonesByNota(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE tipo='pantalón' ORDER BY nota DESC";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "title" => $row['title'],
                  "photo" => $row['photo'],
                  "marca" => $row['marca'],
                  "tipo" => $row['tipo'],
                  "nota" => $row['nota'],
                  "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getPostszapatillasByNota(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM posts WHERE tipo='zapatillas' ORDER BY nota DESC";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "title" => $row['title'],
                  "photo" => $row['photo'],
                  "marca" => $row['marca'],
                  "tipo" => $row['tipo'],
                  "nota" => $row['nota'],
                  "aprobado" => intval($row['aprobado']));
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getComentarios(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();

         $query = "SELECT * FROM comentarios_posts";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "comentario" => $row['comentario'],
                  "nota" => $row['nota'],
                  "posts_id" => $row['posts_id']);
         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function getComentario($data){
    $id = $data['id'];
    $list = array();
    $conexion = new Conexion();
    $db = $conexion->getConexion();
    $query = "SELECT * FROM comentarios_posts WHERE id=:id";
    $statement = $db->prepare($query);
    $statement->bindParam(':id', $id);
    $statement->execute();
    while($row = $statement->fetch()) {
          $list[] = array(
            "id" => $row['id'],
            "comentario" => $row['comentario'],
            "nota" => $row['nota'],
            "posts_id" => $row['posts_id']);
          }//fin del ciclo while

    return $list[0];
  }

  public function deleteComentario($data){
    try{
        $id = $data['id'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "DELETE FROM comentarios_posts WHERE id = :id";
        $statement = $db->prepare($query);
        $statement->bindParam(":id", $id);
        $result = $statement->execute();
        if($result){
        return "successfully";
      }
      return "error!";

      }catch(PDOException $e){
        echo "¡Error!: " . $e->getMessage() . "<br/>";
      }
  }

  public function addComentario($data){
    try{
        $comentario = $data['comentario'];
        $nota = $data['nota'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "INSERT INTO comentarios_posts (comentario, nota) VALUES (:comentario, :nota)";
        $statement = $db->prepare($query);
        $statement->bindParam(":comentario", $comentario);
        $statement->bindParam(":nota", $nota);
        $result = $statement->execute();
        if($result){
           return "successfully";
        }
         return "error!";

       } catch (PDOException $e) {
        echo "¡Error!: " . $e->getMessage() . "<br/>";
     }
  }

  public function updatePost($data){
    try{
        $id = $data['id'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "UPDATE posts SET aprobado = 1 WHERE id = :id";
        $statement = $db->prepare($query);
        $statement->bindParam(":id", $id);
        $result = $statement->execute();
        if($result){
        return "successfully";
      }
      return "error!";

      }catch(PDOException $e){
        echo "¡Error!: " . $e->getMessage() . "<br/>";
      }
  }

  public function deletePost($data){
    try{
        $id = $data['id'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "DELETE FROM posts WHERE id = :id";
        $statement = $db->prepare($query);
        $statement->bindParam(":id", $id);
        $result = $statement->execute();
        if($result){
        return "successfully";
      }
      return "error!";

      }catch(PDOException $e){
        echo "¡Error!: " . $e->getMessage() . "<br/>";
      }
  }



  public function getEntradas(){
    try{
         $list = array();
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "SELECT * FROM entradas_blog";
         $statement = $db->prepare($query);
         $statement->execute();
         while($row = $statement->fetch()) {
            $list[] = array(
                  "id" => $row['id'],
                  "titulo" => $row['titulo'],
                  "texto" => $row['texto'],
                  "fecha" => $row['fecha'],
                  "id_users" => $row['id_users'],
                  "aprobado" => intval($row['aprobado']));

         }//fin del ciclo while

         return $list;

       }catch(PDOException $e){
         echo "¡Error!: " . $e->getMessage() . "<br/>";
       }
   }

   public function addBlog($data){
    try{
        $titulo = $data['titulo'];
        $texto = $data['texto'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "INSERT INTO entradas_blog (titulo, texto) VALUES (:titulo,:texto)";
        $statement = $db->prepare($query);
        $statement->bindParam(":titulo", $titulo);
        $statement->bindParam(":texto", $texto);
        $result = $statement->execute();
        if($result){
           return "successfully";
        }
         return "error!";

       } catch (PDOException $e) {
        echo "¡Error!: " . $e->getMessage() . "<br/>";
     }
  }

  public function deleteUser($data){
    try {
         $id = $data['id'];
         $conexion = new Conexion();
         $db = $conexion->getConexion();
         $query = "DELETE FROM users WHERE id=:id";
         $statement = $db->prepare($query);
         $statement->bindParam(':id', $id);
         $result = $statement->execute();
         if($result){
           return "removed";
         }
         return "error!";

        } catch (PDOException $e) {
            echo "¡Error!: " . $e->getMessage() . "<br/>";
    }

  }

  public function getEntrada($data){
    $id = $data['id'];
    $list = array();
    $conexion = new Conexion();
    $db = $conexion->getConexion();
    $query = "SELECT * FROM entradas_blog WHERE id=:id";
    $statement = $db->prepare($query);
    $statement->bindParam(':id', $id);
    $statement->execute();
    while($row = $statement->fetch()) {
          $list[] = array(
            "id" => $row['id'],
            "titulo" => $row['titulo'],
            "texto" => $row['texto']);
          }//fin del ciclo while

    return $list[0];
  }

  public function deleteEntrada($data){
    try{
        $id = $data['id'];
        $conexion = new Conexion();
        $db = $conexion->getConexion();
        $query = "DELETE FROM entradas_blog WHERE id = :id";
        $statement = $db->prepare($query);
        $statement->bindParam(":id", $id);
        $result = $statement->execute();
        if($result){
        return "successfully";
      }
      return "error!";

      }catch(PDOException $e){
        echo "¡Error!: " . $e->getMessage() . "<br/>";
      }
  }

  public function updateEntrada($data){
    try{
      $id = $data['id'];
      $conexion = new Conexion();
      $db = $conexion->getConexion();
      $query = "UPDATE entradas_blog SET aprobado = 1 WHERE id = :id";
      $statement = $db->prepare($query);
      $statement->bindParam(":id", $id);
      $result = $statement->execute();
      if($result){
      return "successfully";
    }
    return "error!";

    }catch(PDOException $e){
      echo "¡Error!: " . $e->getMessage() . "<br/>";
    }
  }

}

?>
