# Seguridad

## Autenticación

- JWT con expiración corta (15 min)
- Refresh tokens con rotación y revocación
- Passwords hasheados con bcrypt (12 rounds)
- Recuperación de contraseña con tokens de un solo uso

## Autorización

- RBAC con 4 roles y permisos granulares
- Guards globales: JwtAuthGuard, RolesGuard, PermissionsGuard
- Aislamiento multi-tenant por `businessId`

## Protecciones implementadas

| Amenaza | Mitigación |
|---------|-----------|
| SQL Injection | Prisma ORM (queries parametrizadas) |
| XSS | Angular sanitization + Helmet |
| CSRF | SameSite cookies + CORS restrictivo |
| Brute Force | Rate limiting (Throttler) |
| Secretos expuestos | Variables de entorno, nunca en frontend |

## Headers de seguridad (Helmet)

- X-Content-Type-Options
- X-Frame-Options
- Strict-Transport-Security (producción)

## Auditoría

- Registro de acciones en `AuditLog`
- IP y User-Agent en cada operación crítica
- Logs de acceso y errores

## Mejores prácticas

- Rotar JWT_SECRET periódicamente
- HTTPS obligatorio en producción
- Validación de entrada con class-validator
- Principio de menor privilegio en roles
- No incluir secretos en el repositorio
