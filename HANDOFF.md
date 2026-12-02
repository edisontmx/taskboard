# HANDOFF — TaskBoard

> Actualizar al final de CADA sesión de trabajo.

## Proyecto
**TaskBoard**: tablero Kanban (tableros, listas, tarjetas, drag & drop) con auth JWT.
Primero de 3 proyectos de portafolio: TaskBoard (simple) → Shop (intermedio) → Mini Linear (profesional).
Objetivo personal: aprender código y estructura rápido, con despliegue temprano.

## Stack y decisiones
- Backend: NestJS (TypeScript) → estructura modular, similar a Spring/.NET → docs/decisions/0001-stack.md
- Frontend: Next.js (App Router) → mismo lenguaje que el back
- BD: PostgreSQL 16
- Entorno: Devcontainer + Docker Compose → portabilidad
- Stacks alternativos a futuro (reimplementar solo el back): Django, .NET

## Estado actual
- [x] Estructura del monorepo, devcontainer y Postgres
- [ ] Scaffold de apps/api (NestJS) y apps/web (Next.js)
- [ ] API: health check + conexión a Postgres
- [ ] Front mínimo que consuma la API
- [ ] Despliegue temprano en Alma Linux (Docker Compose + Nginx)
- [ ] Auth JWT (registro/login)
- [ ] CRUD: boards, lists, cards
- [ ] Drag & drop, comentarios, etiquetas, búsqueda
- [ ] Tests + CI
- [ ] Despliegue en Railway

## Última sesión
Sesión 1: se definió el proyecto y se creó el esqueleto del repo.

## Siguiente paso exacto
Abrir en devcontainer y ejecutar los comandos de scaffold (ver docs/architecture.md → "Scaffold").

## Cómo correrlo
Ver README.md.

## Errores conocidos / notas
- (ninguno aún)
