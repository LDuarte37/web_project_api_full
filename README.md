# Around The U.S. — Proyecto Full Stack

Proyecto 19 del bootcamp de Desarrollo Web de TripleTen.

## Descripción

Around The U.S. es una aplicación web full stack que permite a los usuarios registrarse, iniciar sesión, administrar su perfil y compartir fotografías de lugares mediante tarjetas interactivas.

El proyecto integra un frontend desarrollado con React y un backend construido con Node.js, Express y MongoDB.

La aplicación está desplegada en Google Cloud y utiliza HTTPS para proteger las comunicaciones entre el navegador y el servidor.

## Aplicación desplegada

**Sitio web:** https://136-116-118-168.sslip.io/

**Inicio de sesión:** https://136-116-118-168.sslip.io/signin

**Registro:** https://136-116-118-168.sslip.io/signup

**API REST:** https://api.136-116-118-168.sslip.io/

El frontend y el backend están publicados mediante HTTPS.

La API cuenta con un subdominio independiente. Por compatibilidad, el frontend también puede comunicarse mediante el prefijo `/api` del dominio principal, que nginx redirige internamente hacia Express.

## Tecnologías utilizadas

**Frontend:** HTML5, CSS3, JavaScript, React, React Router y Vite.

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT y bcryptjs.

**Validación y seguridad:** Celebrate, Joi, Validator y CORS.

**Herramientas:** Git, GitHub, ESLint, Winston, Nodemon y npm.

**Despliegue:** Google Cloud Compute Engine, Ubuntu Server, nginx, PM2, Certbot y Let's Encrypt.

## Funcionalidades

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Protección de rutas privadas.
- Edición del nombre, descripción y avatar.
- Creación y visualización de tarjetas con fotografías.
- Añadir y quitar likes.
- Eliminación de tarjetas propias mediante confirmación.
- Persistencia de información en MongoDB.
- Validación de datos del lado del servidor.
- Manejo centralizado de errores.
- Registro de solicitudes y errores mediante Winston.

## Estructura del proyecto

```text
web_project_api_full/
├── backend/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Instalación y ejecución local

**Requisitos previos:**

- Node.js y npm.
- MongoDB.
- Git.

### 1. Clonar el repositorio

```bash
git clone https://github.com/LDuarte37/web_project_api_full.git
cd web_project_api_full
```

Se necesita acceso autorizado al repositorio si permanece privado.

### 2. Configurar el backend

```bash
cd backend
npm install
```

Configurar las variables de entorno necesarias en un archivo `.env`:

```dotenv
NODE_ENV=development
JWT_SECRET=clave-secreta-de-desarrollo
MONGO_USER=usuario_local
MONGO_PASSWORD=contrasena_local
```

Los valores de MongoDB deben corresponder a un usuario configurado en la base de datos local.

No incluir archivos con credenciales reales en el repositorio.

Iniciar el servidor:

```bash
npm run dev
```

El backend utiliza por defecto el puerto `3000`.

### 3. Configurar el frontend

Desde otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite mostrará la dirección local donde puede abrirse la aplicación.

La URL del backend puede configurarse mediante `VITE_API_URL`. Si no está definida, el frontend utiliza `http://localhost:3000`.

### 4. Compilación de producción

Dentro del directorio `frontend/`:

```bash
npm run build
```

Vite generará los archivos optimizados en el directorio `dist/`.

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

Las rutas de usuarios y tarjetas requieren autenticación mediante JWT.

En producción, estas rutas son accesibles mediante el prefijo `/api`. Por ejemplo:

```text
https://136-116-118-168.sslip.io/api/users/me
```

## Arquitectura de despliegue

La aplicación se encuentra alojada en una máquina virtual de Google Cloud Compute Engine con Ubuntu Server.

**Configuración principal:**

- Máquina virtual: `around-us-server`.
- Región: `us-central1`.
- Sistema operativo: Ubuntu 24.04 LTS.
- Backend: Node.js y Express.
- Base de datos: MongoDB.
- Gestor de procesos: PM2.
- Servidor web y proxy inverso: nginx.
- Certificado HTTPS: Let's Encrypt.
- Dirección IPv4 externa estática.

**Funcionamiento:**

1. El navegador accede a la aplicación mediante HTTPS.
2. nginx entrega los archivos estáticos del frontend React.
3. Las solicitudes `/api/` se redirigen internamente a Express en `127.0.0.1:3000`.
4. Express procesa las solicitudes y se comunica con MongoDB.
5. MongoDB almacena los usuarios, perfiles, tarjetas y likes.

El servidor MongoDB está configurado para aceptar conexiones locales y utilizar autenticación.

PM2 administra el proceso del backend y permite su reinicio automático.

La configuración de HTTPS redirige las solicitudes HTTP hacia HTTPS.

## Calidad y pruebas

Se realizaron pruebas funcionales de la aplicación desplegada, incluyendo:

- Registro e inicio de sesión.
- Edición del perfil y del avatar.
- Creación de tarjetas.
- Persistencia de tarjetas después de recargar la página.
- Añadir likes y verificar su persistencia.
- Eliminar tarjetas y comprobar que permanecen eliminadas.
- Comunicación entre nginx y Express.
- Verificación de respuestas HTTP del servidor.
- Comprobación del certificado HTTPS y de la redirección automática.

También se comprobó la compilación de producción mediante Vite y se ejecutó una auditoría de dependencias de producción sin vulnerabilidades reportadas en el momento de la revisión.

## Seguridad

El backend utiliza JWT para la autenticación y bcryptjs para el hash de las contraseñas.

Se utilizan variables de entorno para la configuración sensible.

Las rutas protegidas requieren un token de autenticación y las operaciones sobre tarjetas comprueban los permisos correspondientes.

La API utiliza validaciones de solicitudes y manejo centralizado de errores.

## Autor

**Luis Duarte**

Proyecto desarrollado como parte del bootcamp de Desarrollo Web de TripleTen.
