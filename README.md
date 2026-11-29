# Gestor de Cursos

Proyecto integrador del primer parcial de Desarrollo de Aplicaciones Web Avanzado (Universidad Guayaquil).

Hecho por [Yeliza Cuadros](https://github.com/yelizacuadros) y [Samuel Izquierdo](https://github.com/Samu-Izq).

## Objetivo

Aplicación web para gestionar cursos: ver la lista, registrar un curso nuevo, cambiar su estado (activo o inactivo) y eliminarlo. El frontend está hecho en Angular y consume una API REST hecha con ASP.NET Core Web API.

## Estructura

- `backend/`: API en ASP.NET Core (modelo, servicio y controlador).
- `frontend/`: aplicación Angular (encabezado, lista, formulario y pie).
- `postman/`: colección de Postman con las pruebas de la API.

## Requisitos

- [.NET 10 SDK](https://dotnet.microsoft.com/download) para la API.
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) para el frontend. Sin Docker, hace falta Node.js 24.15 o superior.

## Cómo ejecutarlo

### 1. Levantar la API

```powershell
cd backend
dotnet run
```

La API queda en `http://localhost:5106`. La documentación interactiva está en `http://localhost:5106/swagger`.

### 2. Levantar el frontend

Con Docker:

```powershell
docker build -t gestor-cursos-web ./frontend
docker run -p 8080:80 gestor-cursos-web
```

Abrir `http://localhost:8080`.

Sin Docker:

```powershell
cd frontend
npm ci
npm start
```

Abrir `http://localhost:4200`.

La API tiene que estar corriendo para que el frontend cargue los cursos.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/cursos` | Lista todos los cursos |
| GET | `/api/cursos/{id}` | Obtiene un curso por id |
| POST | `/api/cursos` | Crea un curso |
| PUT | `/api/cursos/{id}` | Actualiza un curso |
| DELETE | `/api/cursos/{id}` | Elimina un curso |

## Pruebas

- **API:** con la API corriendo, importar `postman/Gestor Cursos (DAWA).postman_collection.json` en Postman y ejecutar la colección.
- **Frontend:** las pruebas unitarias corren dentro de Docker:

```powershell
docker build --target test -t gestor-cursos-web-test ./frontend
```

## Notas

- Los cursos se guardan en memoria: al reiniciar la API vuelven los tres cursos de ejemplo.
- La URL de la API está fija en `frontend/src/app/services/curso.service.ts`.
