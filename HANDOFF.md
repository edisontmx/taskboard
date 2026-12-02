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
- Entorno: Devcontainer con imagen Node 20 (sin compose por ahora)
- Sin npm workspaces: cada app tiene su propio package.json y node_modules → docs/decisions/0002-sin-workspaces.md
- Puerto del API: variable PORT (default 3001), compatible con Railway
- CORS del API habilitado solo para http://localhost:3000

## Estado actual

- [x] Estructura del monorepo y documentación base
- [x] Devcontainer funcionando (Node 20)
- [x] Scaffold de apps/api (NestJS) y apps/web (Next.js)
- [x] Repo publicado en GitHub
- [x] API: GET /health
- [x] Front consume /health (muestra "API: ok")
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
Sesión 2: se resolvió un bug de npm (`edgesOut`) con workspaces y Node 22; se simplificó el devcontainer a Node 20 sin compose y se reinstaló todo. API y web levantan y se comunican vía /health.

## Siguiente paso exacto

Levantar Postgres (docker-compose.yml, servicio `db`), decidir ORM (recomendado: Prisma) y hacer que /health compruebe la conexión.

## Cómo correrlo

1. VS Code → Reopen in Container
2. `cd apps/api && npm install && npm run start:dev` → http://localhost:3001/health
3. `cd apps/web && npm install && npm run dev` → http://localhost:3000
4. Crear `apps/web/.env.local` con `NEXT_PUBLIC_API_URL=http://localhost:3001`

## Errores conocidos / notas

- `npm error Cannot read properties of null (reading 'edgesOut')`: bug de npm con workspaces; resuelto sin workspaces y con Node 20.
- Los archivos generados por el CLI de Nest vienen con imports `.js` y `ObserveInstrument` en app.module; mantener ese estilo.
- docker-compose.yml existe pero el devcontainer aún no lo usa; se reintegra al agregar Postgres.
- Pendiente: sincronizar .env.example (usa API_PORT, ahora es PORT) y docs/architecture.md (aún menciona workspaces).
