# AguaAlerta

Sistema web para monitorear, reportar y dar seguimiento al abastecimiento de agua potable en colonias y comunidades (reportes de fugas, niveles de depósitos y atención de técnicos). Proyecto del ordinario de Plataformas Abiertas I.

Este repositorio es el **front** (Vite + HTML, CSS y JavaScript). Todos los datos se guardan en la base de datos a través de nuestra API.

## Integrantes

- Samuel Cuatzo Conde
- Hagen Gael Tellez Herrera

## Enlaces

| | |
|---|---|
| Sitio publicado (Vercel) | https://maquetado-parcial3.vercel.app/ |
| API publicada (Render) | https://aguaalerta-api.onrender.com |
| Repositorio de la API | https://github.com/Guaguen/ProyectoAbstracto |

La API está en un plan gratuito: si lleva un rato sin usarse, la primera petición puede tardar cerca de un minuto en responder.

## Usuarios de prueba

Todos con la contraseña `123456`.

| Rol | Correo |
|---|---|
| Administrador | samuel.admin@aguaalerta.com |
| Técnico | samuel.tecnico@aguaalerta.com |
| Ciudadano | ciudadano@aguaalerta.com |

## Qué puede hacer cada rol

| Pantalla o acción | Administrador | Técnico | Ciudadano |
|---|---|---|---|
| Ver reportes y depósitos | Sí | Sí | Sí |
| Crear reportes | Sí | Sí | Sí |
| Editar reportes y depósitos, crear depósitos | Sí | Sí | No |
| Eliminar reportes, depósitos y usuarios | Sí | No | No |
| Usuarios, ciudadanos y técnicos | Sí | No | No |
| Infraestructura y notificaciones | Sí | Sí | No |

Los botones que el rol no puede usar se ocultan y la API también responde 403 si se intenta la acción.

## Cómo correrlo en local

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Crear el archivo `.env.local` a partir de `.env.example`. Para usar la API local:

   ```
   VITE_API_URL=http://localhost:8080
   ```

   Para usar la API publicada: `VITE_API_URL=https://aguaalerta-api.onrender.com`

3. Correr el proyecto:

   ```bash
   npm run dev
   ```

Versión de producción: `npm run build`.

## Variables de entorno

| Variable | Para qué sirve |
|---|---|
| `VITE_API_URL` | Dirección de la API. En Vercel apunta a la API de Render. |

## Cómo se conecta con la API

- `src/js/api.js` hace las peticiones con `fetch`, manda el token en el header `Authorization: Bearer` y cierra la sesión si la API responde 401.
- `src/js/datos.js` tiene una función por cada ruta de la API. Las pantallas solo llaman a esas funciones.
- `src/js/permisos.js` define qué rol entra a cada pantalla y qué rol puede editar o eliminar.
- El token y el usuario se guardan en `localStorage` (`src/js/sesion.js`).

## Pantallas

| Pantalla | Archivo |
|---|---|
| Portada | index.html |
| Inicio de sesión | login.html |
| Inicio del sistema | home.html |
| Usuarios (lista, detalle, formulario) | usuarios.html, usuario.html, usuario-form.html |
| Reportes (lista, detalle, formulario) | reportes.html, reporte.html, reporte-form.html |
| Depósitos (lista, detalle, formulario) | depositos.html, deposito.html, deposito-form.html |
| Ciudadanos, técnicos | ciudadanos.html, tecnicos.html |
| Infraestructura, notificaciones | infraestructura.html, notificaciones.html |
| Contacto | contact.html |

## Tecnologías

HTML, CSS y JavaScript con Vite. Desplegado en Vercel.