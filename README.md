# Around The U.S. — Proyecto Full Stack

Proyecto final del bootcamp de Desarrollo Web de TripleTen.

## Descripción

Around The U.S. es una aplicación web que permite a los usuarios registrarse, iniciar sesión, administrar su perfil y compartir fotografías de lugares mediante tarjetas interactivas.

El proyecto integra un frontend desarrollado con React y un backend construido con Node.js, Express y MongoDB.

## Tecnologías utilizadas

**Frontend:** HTML5, CSS3, JavaScript, React, React Router y Vite.

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT y bcryptjs.

**Validación y seguridad:** Celebrate, Joi, Validator y CORS.

**Herramientas:** Git, GitHub, ESLint, Winston y Nodemon.

## Funcionalidades

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Protección de rutas privadas.
- Edición de nombre, descripción y avatar.
- Creación y visualización de tarjetas.
- Añadir y quitar likes.
- Eliminación de tarjetas propias mediante confirmación.
- Validación de datos del lado del servidor.
- Manejo centralizado de errores.
- Registro de solicitudes y errores en archivos JSON.

## Estructura del proyecto

- `frontend/` — Aplicación React.
- `backend/` — API REST y conexión con MongoDB.
- `README.md` — Documentación del proyecto.

## Instalación y ejecución local

**Requisitos:** Node.js, npm y MongoDB.

1. Clonar el repositorio.
2. Entrar en `backend/` y ejecutar `npm install`.
3. Iniciar MongoDB localmente.
4. Ejecutar `npm run dev` dentro de `backend/`.
5. Entrar en `frontend/` y ejecutar `npm install`.
6. Ejecutar `npm run dev` dentro de `frontend/`.
7. Abrir la dirección local proporcionada por Vite.

Por defecto, el backend utiliza el puerto `3000`.

La URL de la API se configura en el frontend mediante la variable de entorno `VITE_API_URL`. Si no está definida, se utiliza `http://localhost:3000`.

## Endpoints principales

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/signup` | Registrar usuario |
| POST | `/signin` | Iniciar sesión |
| GET | `/users/me` | Consultar perfil |
| PATCH | `/users/me` | Actualizar perfil |
| PATCH | `/users/me/avatar` | Actualizar avatar |
| GET | `/cards` | Obtener tarjetas |
| POST | `/cards` | Crear tarjeta |
| DELETE | `/cards/:cardId` | Eliminar tarjeta propia |
| PUT | `/cards/:cardId/likes` | Añadir like |
| DELETE | `/cards/:cardId/likes` | Quitar like |

Las rutas de usuarios y tarjetas requieren un JWT válido.

## Calidad y pruebas

Se realizaron pruebas locales de autenticación, autorización, validación de solicitudes, manejo de errores y operaciones CRUD.

Se verificó el funcionamiento de ESLint en el frontend y backend, así como la compilación de producción mediante Vite.

## Despliegue

El despliegue público está pendiente de configuración. Al finalizarlo, se añadirán las direcciones del frontend y de la API, junto con la información de acceso requerida para la revisión.

## Autor

Luis Duarte

Proyecto desarrollado como parte del bootcamp de Desarrollo Web de TripleTen.