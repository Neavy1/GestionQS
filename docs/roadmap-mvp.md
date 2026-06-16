# Roadmap MVP (Fase 1) ✅

## Objetivo
Andamiaje funcional con autenticación, multi-tenant y núcleo de inventario.

## Entregado

- [x] Monorepo pnpm (api + web + shared)
- [x] Schema Prisma completo (todas las entidades)
- [x] Auth: registro, login, logout, refresh, recuperación
- [x] RBAC: SUPER_ADMIN, OWNER, MANAGER, EMPLOYEE
- [x] Multi-tenant con `businessId`
- [x] Multisucursal (branches)
- [x] CRUD Categorías y Productos
- [x] Movimientos de inventario
- [x] Frontend Angular 21 con design premium
- [x] Dashboard básico con KPIs
- [x] Pantalla de inventario conectada
- [x] Maravilla AI stub + Generative UI base
- [x] Docker + CI/CD + documentación

## Verificación

```bash
docker compose up -d postgres
pnpm db:migrate && pnpm db:seed
pnpm dev
# Login: owner@demo.com / Owner123!
# Crear producto, registrar movimiento
```

## Próximo: Fase 2

Ventas (POS), Compras, Clientes, Proveedores.
