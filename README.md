# SeedLibra API REST

Sistema backend API REST desarrollado para **SeedLibra**, una plataforma orientada a promover la literatura independiente y conectar a lectores con escritores y editoriales independientes.

Proyecto integrador — **Diplomatura en Programación Backend (UNTREF - Sede Guaminí)**.

---

## Tecnologías y Stack
* **Entorno:** Node.js con Módulos EcmaScript (ESM)
* **Framework:** Express
* **Base de Datos:** MySQL con ORM Sequelize (`mysql2`)
* **Autenticación y Seguridad:** JWT almacenado en cookies `HTTPOnly`, `bcryptjs`, `helmet`, `express-rate-limit`
* **Logging:** Winston (`logs/error.log` y `logs/combined.log`)
* **Documentación:** Swagger / OpenAPI (`swagger-jsdoc` y `swagger-ui-express`)

---

## Arquitectura del Proyecto
* `src/config/` — Conexión a MySQL (Sequelize), logger (Winston) y configuración de Swagger.
* `src/controllers/` — Lógica de negocio de autenticación y gestión de libros.
* `src/middlewares/` — Verificación de JWT en cookie, control de roles y manejo global de errores.
* `src/models/` — Modelos Sequelize (`User` y `Book`) y sus relaciones.
* `src/routes/` — Definición de endpoints y anotaciones `@swagger`.
* `src/app.js` — Configuración de Express, seguridad y middlewares globales.
* `server.js` — Punto de entrada, sincronización de modelos y arranque del servidor.
* `.env.example` — Plantilla de variables de entorno requeridas.

---

## Requisitos Previos
* Node.js (v18 o superior)
* Servidor MySQL activo (ej. XAMPP en puerto `3306`)

---

## Instalación y Ejecución

1. **Clonar el repositorio e instalar dependencias:**
   `git clone https://github.com/espacioreal/seedlibra-api.git`
   `cd seedlibra-api`
   `npm install`

2. **Configurar variables de entorno:**
   Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example` con los siguientes campos:
   * `PORT=3008`
   * `NODE_ENV=development`
   * `DB_NAME=seedlibra_db`
   * `DB_USER=root`
   * `DB_PASSWORD=`
   * `DB_HOST=localhost`
   * `DB_PORT=3306`
   * `JWT_SECRET=tu_clave_secreta`

3. **Crear la base de datos en MySQL:**
   Ejecutar `CREATE DATABASE seedlibra_db;` en MySQL/phpMyAdmin. Sequelize creará y sincronizará las tablas `users` y `books` automáticamente al iniciar el servidor.

4. **Ejecutar el servidor:**
   * Modo desarrollo (con `--watch`): `npm run dev`
   * Modo producción: `npm start`

---

## Seguridad, Roles y Manejo de Errores

* **Contraseñas:** Encriptadas con `bcryptjs` (10 rondas de salt) antes de persistirse en MySQL.
* **Sesión:** Al iniciar sesión, se firma un JWT y se almacena en una cookie `HTTPOnly` (`SameSite=Strict`) para prevenir ataques XSS.
* **Control de acceso por roles:**
  * `lector`: Puede consultar todo el catálogo y filtrar obras.
  * `autor` / `editorial`: Puede publicar libros y editar o eliminar únicamente las obras de su autoría.
  * `admin`: Acceso total de gestión sobre el catálogo.
* **Protección adicional:** Cabeceras HTTP reforzadas con `helmet` y límite de 5 intentos cada 15 minutos en `/api/auth/login` mediante `express-rate-limit`.

### Códigos de Respuesta HTTP
| Código | Significado | Cuándo ocurre |
| :--- | :--- | :--- |
| **200** | OK | Consulta, actualización o cierre de sesión exitoso. |
| **201** | Created | Usuario registrado o libro publicado correctamente. |
| **400** | Bad Request | Faltan campos obligatorios en el cuerpo de la petición. |
| **401** | Unauthorized | Credenciales inválidas, token ausente o expirado. |
| **403** | Forbidden | El rol del usuario no tiene permisos o intenta modificar un libro ajeno. |
| **404** | Not Found | El libro solicitado por ID o la ruta consultada no existen. |
| **409** | Conflict | El email ingresado ya se encuentra registrado. |
| **429** | Too Many Requests | Se superó el límite de intentos de inicio de sesión (`rate-limit`). |
| **500** | Internal Server Error | Error inesperado del servidor (registrado en `logs/error.log` vía Winston). |

---

## Documentación y Endpoints (Swagger)

Con el servidor activo, acceder desde el navegador a:
`http://localhost:3008/api-docs`

### Autenticación (`/api/auth`)
* `POST /api/auth/register` — Registro de nuevo usuario (`lector`, `autor`, `editorial`).
* `POST /api/auth/login` — Inicio de sesión y emisión de cookie `HTTPOnly` con JWT.
* `POST /api/auth/logout` — Cierre de sesión y eliminación de cookie (requiere sesión activa).

### Libros (`/api/books`)
* `GET /api/books` — Listado público del catálogo. Soporta filtros por `req.query` (`?genre=`, `?format=`, `?search=`).
* `GET /api/books/:id` — Detalle de un libro específico mediante `req.params`.
* `POST /api/books` — Publicar un nuevo libro (requiere rol `autor`, `editorial` o `admin`).
* `PUT /api/books/:id` — Actualizar un libro existente (requiere ser dueño del libro o `admin`).
* `DELETE /api/books/:id` — Eliminar un libro del catálogo (requiere ser dueño del libro o `admin`).

---

## Secuencia de Prueba Recomendada (Postman / Swagger)
1. **Consultar catálogo público:** `GET /api/books` (devuelve el listado de obras registradas).
2. **Probar protección de escritura sin sesión:** `POST /api/books` (devuelve `401 Unauthorized`).
3. **Registrar un autor:** `POST /api/auth/register` con `"role": "autor"` (devuelve `201 Created`).
4. **Iniciar sesión:** `POST /api/auth/login` con el email y contraseña registrados (devuelve `200 OK` y guarda la cookie `token`).
5. **Publicar un libro:** `POST /api/books` con título, autor, género, sinopsis y precio (devuelve `201 Created`).
6. **Consultar por ID y filtros:** Probar `GET /api/books/1` (`req.params`) y `GET /api/books?genre=Poesia` (`req.query`).
7. **Probar ruta inexistente:** `GET /api/ruta-falsa` (devuelve `404 Not Found` desde el middleware global).
8. **Cerrar sesión:** `POST /api/auth/logout` (limpia la cookie `HTTPOnly`).