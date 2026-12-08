# SeedLibra API REST

Sistema backend API REST desarrollado para **SeedLibra**, una plataforma orientada a promover la literatura independiente y conectar a lectores con escritores y editoriales independientes.

Proyecto integrador — **Diplomatura en Programación Backend (UNTREF - Sede Guaminí)**.

## Tecnologías y Stack
* **Entorno:** Node.js con Módulos EcmaScript (ESM)
* **Framework:** Express
* **Base de Datos:** MySQL con ORM Sequelize (`mysql2`)
* **Autenticación y Seguridad:** JWT almacenado en cookies `HTTPOnly`, `bcryptjs`, `helmet`, `express-rate-limit`
* **Logging:** Winston
* **Documentación:** Swagger (`swagger-jsdoc` y `swagger-ui-express`)

## Requisitos Previos
* Node.js (v18 o superior)
* Servidor MySQL activo (ej. XAMPP)

## Instalación y Ejecución

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   npm install