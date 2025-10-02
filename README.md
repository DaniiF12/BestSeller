# Comparador de Precios de Ropa 👗🛒

App web que compara el precio de una prenda en distintas tiendas y muestra el más económico.

## Stack
- **Frontend**: Angular, HTML, CSS, Bootstrap
- **Backend**: PHP (API)
- **Base de datos**: MySQL
- **Entorno local**: XAMPP

## Funcionalidades
- Catálogo de prendas
- Detalle + lista de tiendas con precios (ordenadas de menor a mayor)
- Búsqueda/filtrado
- Datos de ejemplo incluidos

## Cómo ejecutarlo (igual que lo tengo en local con XAMPP)
1. Inicia **Apache** y **MySQL** en XAMPP.
2. Crea la BD (p.ej. `tienda`) y **importa** `db/schema.sql` desde phpMyAdmin.
3. Coloca el backend (carpeta `Codigo/backend` o `api`) en `C:\xampp\htdocs\comparador\api\`.
4. Ajusta credenciales en `config.php` si hace falta (user/password de MySQL).
5. Levanta el **frontend Angular** (si aplica):
   ```bash
   cd Codigo/frontend
   npm install
   npm start
