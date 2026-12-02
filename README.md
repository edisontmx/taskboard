# TaskBoard

Tablero Kanban colaborativo (estilo Trello). Proyecto de portafolio full stack.

**Stack:** NestJS · Next.js · PostgreSQL · Docker/Devcontainers · TypeScript

## Arranque rápido

1. Requisitos: Docker + VS Code con la extensión *Dev Containers*.
2. Abre la carpeta en VS Code → **Reopen in Container**.
3. `cp .env.example .env`
4. `npm run dev:api` (http://localhost:3001) y `npm run dev:web` (http://localhost:3000)

## Estructura

```
apps/api   → NestJS (API REST)
apps/web   → Next.js (frontend)
docs/      → arquitectura, decisiones (ADRs), contrato de API
HANDOFF.md → estado del proyecto y siguiente paso
```
