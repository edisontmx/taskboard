# HANDOFF — TaskBoard

> Actualizar al final de CADA sesión de trabajo.

## Proyecto

**TaskBoard**: tablero Kanban (tableros, listas, tarjetas, drag & drop) con auth JWT.
Primero de 3 proyectos de portafolio: TaskBoard (simple) → Shop (intermedio) → Mini Linear (profesional).
Objetivo personal: aprender código y estructura rápido, con despliegue temprano.

## Stack y decisiones

- Backend: NestJS (TypeScript) → docs/decisions/0001-stack.md
- Frontend: Next.js (App Router, Tailwind, src dir)
- BD: PostgreSQL 16 (pendiente de conectar)
- Entorno: Devcontainer con Docker compose (Node 22 + Postgres 16), El compose lleva `user`, `:z` y `docker.io/` por Podman/SELinux; no quitarlos.
- El Compose lleva user, :z y Docker .io/ por Podman/SELinux.
- Sin npm workspaces: cada app tiene su propio package.json y node_modules → docs/decisions/0002-sin-workspaces.md
- Puerto del API: variable PORT (default 3001), compatible con Railway
- CORS del API habilitado solo para http://localhost:3000

## Estado actual

- [x] Estructura del monorepo y documentación base
- [x] Devcontainer funcionando (Node 22)
- [x] Scaffold de apps/api (NestJS) y apps/web (Next.js)
- [x] Repo publicado en GitHub
- [x] API: GET /health
- [x] Front consume /health (muestra "API: ok")
- [x] Devcontainer con compose y Postgres 16 corriendo (DATABASE_URL verificada)
- [x] Commit de /health y conexión front-API
- [ ] Postgres con Docker Compose + ORM (Prisma o TypeORM, por decidir)
- [ ] /health verifica conexión a la BD
- [ ] Despliegue temprano en Alma Linux (Docker Compose + Nginx)
- [ ] Auth JWT (registro/login)
- [ ] CRUD: boards, lists, cards
- [ ] Drag & drop, comentarios, etiquetas, búsqueda
- [ ] Tests + CI
- [ ] Despliegue en Railway

## Última sesión

Sesión 1: definición del proyecto, esqueleto del repo y devcontainer.
Sesión 2: se resolvió el bug de npm (`edgesOut`) quitando los workspaces y reinstalando cada app por separado. API y web levantan y se comunican vía /health. Se reconstruyó el devcontainer con compose y Postgres 16 (Node 22).

## Siguiente paso exacto

Instalar Prisma 7 en apps/api (adapter-pg), crear el modelo User, migrar y hacer que /health verifique la BD.

## Cómo correrlo

1. VS Code → Reopen in Container
2. `cd apps/api && npm install && npm run start:dev` → http://localhost:3001/health
3. `cd apps/web && npm install && npm run dev` → http://localhost:3000
4. Crear `apps/web/.env.local` con `NEXT_PUBLIC_API_URL=http://localhost:3001`

## Errores conocidos / notas

- `npm error Cannot read properties of null (reading 'edgesOut')`: bug de npm con workspaces; resuelto quitando los workspaces y reinstalando cada app por separado (Node 22)
- Los archivos generados por el CLI de Nest vienen con imports `.js` y `ObserveInstrument` en app.module; mantener ese estilo.
- docker-compose.yml existe pero el devcontainer aún no lo usa; se reintegra al agregar Postgres.
- Pendiente: sincronizar .env.example (usa API_PORT, ahora es PORT) y docs/architecture.md (aún menciona workspaces).
