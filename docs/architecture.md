# Arquitectura NeavyInventory

## Visión general

NeavyInventory es una plataforma SaaS multi-tenant diseñada para escalar a miles de empresas en Latinoamérica.

```mermaid
flowchart LR
  user[Usuario/PWA] --> cf[Cloudflare]
  cf --> web[Angular SSR - Netlify]
  web -->|REST JWT| api[NestJS - Render]
  api --> prisma[Prisma ORM]
  prisma --> db[(PostgreSQL)]
  api --> groq[Groq API]
  groq -->|JSON| web
  web --> registry[Component Registry]
```

## Multi-Tenancy

- **Estrategia**: Base de datos compartida con columna `businessId`
- **Aislamiento**: `TenantInterceptor` + `requireBusinessId()` en servicios
- **Índices**: Compuestos `(businessId, ...)` para rendimiento
- **Constraints**: Únicos por tenant (ej. SKU único por `businessId`)

## Módulos Backend

| Módulo | Estado | Descripción |
|--------|--------|-------------|
| auth | ✅ | JWT, refresh, registro, recuperación |
| businesses | ✅ | Configuración de empresa |
| branches | ✅ | Multisucursal |
| categories | ✅ | Categorías de productos |
| products | ✅ | CRUD inventario |
| inventory | ✅ | Movimientos (entrada/salida/ajuste/transferencia) |
| sales | 🔜 Fase 2 | POS y ventas |
| purchases | 🔜 Fase 2 | Compras y recepciones |
| customers | 🔜 Fase 2 | Clientes |
| suppliers | 🔜 Fase 2 | Proveedores |
| reports | 🔜 Fase 3 | Reportes PDF/Excel |
| notifications | 🔜 Fase 3 | Alertas |
| audit | 🔜 Fase 3 | Auditoría |
| ai | 🔜 Fase 4 | Maravilla AI completo |

## RBAC

| Rol | Alcance |
|-----|---------|
| SUPER_ADMIN | Sistema completo, planes, métricas globales |
| OWNER | Empresa completa, usuarios, sucursales |
| MANAGER | Inventario, ventas, compras, reportes |
| EMPLOYEE | Ventas, consulta inventario, movimientos |

## Generative UI

La IA devuelve **solo JSON estructurado**:

```json
{
  "component": "sales-chart",
  "props": { "period": "month" }
}
```

Angular renderiza mediante `ComponentRegistry` → componentes reales (nunca HTML generado).

## Flujo de autenticación

```mermaid
sequenceDiagram
  participant C as Cliente
  participant A as API
  participant DB as PostgreSQL

  C->>A: POST /auth/login
  A->>DB: Validar credenciales
  A->>C: accessToken + refreshToken
  C->>A: GET /products (Bearer token)
  A->>A: TenantInterceptor extrae businessId
  A->>DB: Query con filtro businessId
  A->>C: Productos del tenant
```
