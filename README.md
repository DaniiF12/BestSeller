# BestSeller Clothes 👕🛒
Comparador de precios de ropa con panel de administración. Stack: **Angular (frontend), PHP (API), MySQL** + Bootstrap.

## ✨ Funcionalidades clave
- Catálogo de productos con filtros por marca y rating.
- Ficha de producto con colores, **comparativa de precios** por tienda, **comentarios** y **calculadora de talla**.
- **Wishlist** (lista de deseos).
- **Blog** básico.
- **Panel admin**: usuarios, posts, aprobación/denegación de contenido.
- Modo **oscuro/claro**.

## 📸 Capturas
![Galería](docs/screenshots/galeria.png)
![Detalle de prenda](docs/screenshots/prenda.png)
![Comparativa de precios y comentarios](docs/screenshots/comentarios.png)
![Dashboard](docs/screenshots/dashboard.png)
![Aprobar/Eliminar](docs/screenshots/aprobar%20o%20eliminar.png)
![Wishlist](docs/screenshots/lista%20deseos.png)

## 🧱 Arquitectura rápida
- **Frontend**: Angular (componentes, routing).
- **Backend**: PHP (endpoints REST sencillos).
- **DB**: MySQL (dump incluido en `/BBDD`).
- **Estilos**: Bootstrap + CSS propio.

## 🚀 Puesta en marcha (local con XAMPP)
1. Clona el repo dentro de `C:\xampp\htdocs\BestSeller Clothes\Bestseller Semi\` (ya lo tienes así).
2. Arranca **Apache** y **MySQL** en XAMPP.
3. Importa la base de datos:
   - Abre `http://localhost/phpmyadmin`
   - Crea BD (ej. `bestseller`)
   - **Importar** → selecciona el `.sql` de `/BBDD` (dump principal).
4. Configura la conexión en PHP (archivo de conexión que ya usas: host `localhost`, user `root`, pass vacío por defecto XAMPP, db `bestseller`).
5. Abre la app en `http://localhost:4200` (si usas Angular dev server) o el index que sirvas desde Apache (según tu setup).

> Si MySQL te falla por **InnoDB**, sigue los pasos de recuperación que dejé en el chat (copia `ib_logfile*`, usa el dump de `/BBDD`, etc.).

## 🔒 Roles
- Visitante: navegación, filtros.
- Usuario: wishlist, comentarios.
- Admin: gestión de usuarios, posts y aprobación.

## 📚 Estructura del repo
