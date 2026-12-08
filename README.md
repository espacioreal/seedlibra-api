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
```text
seedlibra-api/
├── src/
│   ├── config/          # Conexión a MySQL (Sequelize), logger (Winston) y Swagger
│   ├── controllers/     # Lógica de negocio de autenticación y libros
│   ├── middlewares/     # Verificación de JWT, roles y manejo global de errores
│   ├── models/          # Modelos Sequelize (User y Book) y relaciones
│   ├── routes/          # Definición de endpoints y anotaciones @swagger
│   └── app.js           # Configuración de Express y middlewares globales
├── .env.example         # Plantilla de variables de entorno
├── .gitignore           # Exclusión de node_modules, .env y logs
├── package.json
└── server.js            # Punto de entrada y arranque del servidor