# NeavyInventory

Plataforma SaaS Multi-Tenant para gestión empresarial: inventario, ventas, compras, clientes, proveedores, reportes e inteligencia artificial.

> **"Control total de tu negocio desde cualquier lugar."**

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | Angular 21, Signals, TailwindCSS, SSR, PWA |
| Backend | NestJS, Prisma, PostgreSQL |
| Auth | JWT + Refresh Tokens, RBAC |
| IA | Maravilla AI (Groq) + Generative UI |
| Deploy | Netlify (web) + Render (API/DB) + Cloudflare |

## Requisitos

- Node.js >= 20
- pnpm >= 9
- Docker (para PostgreSQL local)

## Inicio rápido

### 1. Clonar e instalar

```bash
git clone https://github.com/Neavy1/GestionQS.git
cd GestionQS
pnpm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
cp .env.example apps/api/.env
```

### 3. Levantar PostgreSQL

```bash
docker compose up -d postgres
```

### 4. Migrar y seed de base de datos

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

### 5. Iniciar desarrollo

```bash
pnpm dev
```

- **API**: http://localhost:3000
- **Swagger**: http://localhost:3000/docs
- **Web**: http://localhost:4200

## Credenciales demo

| Rol | Email | Contraseña |
|-----|-------|-----------|
| Super Admin | admin@neavyinventory.com | Admin123! |
| Owner | owner@demo.com | Owner123! |
| Manager | manager@demo.com | Manager123! |

## Estructura del monorepo

```
GestionQS/
├── apps/
│   ├── api/          # NestJS backend
│   └── web/          # Angular 21 frontend
├── packages/
│   └── shared/       # Tipos y enums compartidos
├── docs/             # Documentación
├── docker-compose.yml
└── package.json
```

## Scripts

| Comando | Descripción |
|---------|------------|
| `pnpm dev` | Inicia API + Web en paralelo |
| `pnpm dev:api` | Solo backend |
| `pnpm dev:web` | Solo frontend |
| `pnpm build` | Build completo |
| `pnpm db:migrate` | Ejecutar migraciones |
| `pnpm db:seed` | Datos de demostración |
| `pnpm db:studio` | Prisma Studio |

## Documentación

- [Arquitectura](docs/architecture.md)
- [Roadmap MVP](docs/roadmap-mvp.md)
- [Roadmap SaaS](docs/roadmap-saas.md)
- [Monetización](docs/monetization.md)
- [Escalabilidad](docs/scalability.md)
- [Seguridad](docs/security.md)
- [Cloudflare](docs/cloudflare.md)

## Licencia

Privado - NeavyInventory © 2026
