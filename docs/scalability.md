# Estrategia de Escalabilidad

## Objetivos de escala

| Recurso | Meta |
|---------|------|
| Empresas | 10,000 |
| Usuarios | 100,000 |
| Productos | Millones |
| Ventas | Millones |

## Base de datos

- Índices compuestos `(businessId, ...)` en todas las tablas tenant
- Particionamiento por `businessId` cuando supere 1M registros por tabla
- Read replicas en Render para reportes pesados
- Connection pooling con PgBouncer

## API

- Rate limiting: 100 req/min por IP (implementado con Throttler)
- Caching con Redis para dashboards y KPIs
- Cola de trabajos (BullMQ) para reportes PDF y emails
- Horizontal scaling en Render (múltiples instancias)

## Frontend

- SSR con prerendering de rutas públicas
- CDN Cloudflare para assets estáticos
- Lazy loading de módulos (implementado)
- Service Worker PWA para offline básico

## Multi-región (futuro)

- PostgreSQL en us-east (Render)
- Cloudflare CDN global
- Latencia < 200ms para Latinoamérica

## Monitoreo

- Health checks en `/api/v1/auth/profile`
- Logs estructurados (JSON)
- Alertas por stock crítico y errores 5xx
- Métricas de negocio por tenant
