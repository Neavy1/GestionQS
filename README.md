<div align="center">

# NeavyInventory

**Multi-tenant SaaS to run a small business from anywhere: inventory, sales, purchases, customers, suppliers and reports, with an AI assistant built in.**

![Angular](https://img.shields.io/badge/Angular_21-DD0031?style=flat-square&logo=angular&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm_monorepo-F69220?style=flat-square&logo=pnpm&logoColor=white)

</div>

## Why

Small businesses often track stock in spreadsheets and find out they ran out of something when a customer asks for it. NeavyInventory puts items, stock levels and alerts for several companies in one place, so each business sees what it has and what it needs before it becomes a problem.

## What it does

- **Multi-tenant:** many businesses and branches on one platform, each isolated from the others.
- **Day-to-day operations:** products, categories, inventory, sales, purchases, invoices, customers and suppliers.
- **Control:** role-based access (RBAC), JWT with refresh tokens and an audit log.
- **Insight:** dashboard, reports and notifications such as low-stock alerts.
- **AI assistant:** questions about the business answered in natural language, with generated UI.

## Architecture

| Layer | Technology |
|---|---|
| Frontend | Angular 21 (Signals, SSR, PWA) + TailwindCSS |
| Backend | NestJS + Prisma + PostgreSQL |
| Auth | JWT + refresh tokens, RBAC |
| AI | LLM via Groq |
| Deploy | Netlify (web) · Render (API and database) · Cloudflare |

```
apps/api      NestJS API (Swagger at /docs)
apps/web      Angular 21 app
packages/     shared types and enums
docs/         architecture, roadmap, security, scalability
```

## Run it locally

```bash
pnpm install
cp .env.example .env && cp .env.example apps/api/.env
docker compose up -d postgres
pnpm db:generate && pnpm db:migrate && pnpm db:seed
pnpm dev        # API on :3000, web on :4200
```

Requires Node.js 20+, pnpm 9+ and Docker.

## Status

Initial scaffold of the platform with the main modules in place. Next steps are in the [roadmap](docs/roadmap-mvp.md).

---

Full setup guide and demo accounts (Spanish): [README.es.md](README.es.md) · Author: [José Alejandro Salazar](https://neavy1.github.io/)
