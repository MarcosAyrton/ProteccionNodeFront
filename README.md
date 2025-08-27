```markdown
# ShopX (Frontend)

Aplicación web frontend construída con React + Vite. Permite autenticación de usuarios (JWT), autorización por roles (admin, moderador, cliente) y CRUD básico de productos y usuarios. La UI usa Tailwind CSS y animaciones con Framer Motion.

## Características

- Autenticación con JWT (login y persistencia en localStorage).
- Autorización por roles:
  - Admin: acceso al panel de administración, gestión de usuarios y productos.
  - Moderador y cliente: permisos reducidos según la vista.
- Gestión de productos (listar, crear, eliminar).
- Gestión de usuarios (listar, filtrar, cambiar rol —solo admin).
- UI moderna con Tailwind CSS y animaciones suaves.
- Ruteo protegido con React Router.

## Tecnologías

- React + Vite
- React Router
- Tailwind CSS
- Framer Motion
- Context API para autenticación
- Fetch nativo para consumo de API
- npm como gestor de paquetes

## Requisitos

- Node.js 18 o superior
- npm 9+ (recomendado)
- Un backend corriendo y accesible (por defecto: http://localhost:3000)

## Instalación

1) Clonar el repositorio e ingresar al directorio del frontend.
2) Instalar dependencias:
```
bash
npm install
```
## Configuración de variables de entorno

Crear un archivo `.env.local` en la raíz del proyecto con la URL del backend:
```
dotenv
VITE_API_URL=http://localhost:3000
```
Notas:
- Ajusta el puerto y dominio según dónde corra tu backend.
- Si no se define, el frontend intentará usar `http://localhost:3000` por defecto.

## Scripts

- Desarrollo (modo hot-reload):
```
bash
npm run dev
```
- Compilar para producción:
```
bash
npm run build
```
- Previsualizar compilado (sirve la carpeta `dist`):
```
bash
npm run preview
```
## Estructura (resumen)

- Autenticación: Context API con `token` + `user` en localStorage, y bandera `isAdmin` derivada de `user.role`.
- Rutas protegidas: componentes de guarding (rutas públicas/privadas) en el router.
- Llamadas a la API: helper que agrega el header `Authorization: Bearer <token>` cuando existe token.
- Estilos: Tailwind CSS (utilidades) y clases propias para algunos componentes.

## Flujo de autenticación

1) El usuario inicia sesión contra el backend (`/auth/login`) y obtiene un JWT.
2) Se guarda `token` y los datos del usuario (incluyendo `role`) en el contexto y en localStorage.
3) La UI muestra/oculta rutas y acciones según el rol actual:
   - `admin` ve y accede al panel de administración.
   - Otros roles tienen permisos limitados.
Para tener un usuario admin, registrarse normal y cambiar en rol en la base de datos de cliente a admin o moderador