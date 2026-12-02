# Arquitectura

## Visión general
Next.js (web) → HTTP/JSON → NestJS (api) → PostgreSQL

## Modelo de datos (borrador)
- User (id, email, passwordHash, name)
- Board (id, title, ownerId)
- BoardMember (boardId, userId, role)
- List (id, boardId, title, position)
- Card (id, listId, title, description, position)
- Comment, Label (fase 2)

## Estructura del API (por módulos)
```
apps/api/src/
├── auth/      # registro, login, JWT, guards
├── users/
├── boards/
├── lists/
├── cards/
├── common/    # filtros, pipes, decoradores compartidos
└── prisma/    # servicio de BD (ORM por confirmar en ADR 0002)
```

## Scaffold (ejecutar dentro del devcontainer)
```bash
cd apps
nest new api --package-manager npm --skip-git
npx create-next-app@latest web --ts --eslint --tailwind --app --src-dir --use-npm --no-git
cd .. && npm install
```

## Convenciones
- Commits: Conventional Commits (feat:, fix:, docs:, chore:)
- Ramas: main + feature/*
- Todo cambio de arquitectura relevante → un ADR en docs/decisions/
