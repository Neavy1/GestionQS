# Configuración Cloudflare

## Servicios utilizados

- **DNS**: Apuntar dominio a Netlify (web) y Render (API)
- **SSL/TLS**: Full (strict) con certificados automáticos
- **CDN**: Cache de assets estáticos del frontend
- **WAF**: Reglas básicas contra ataques comunes
- **DDoS**: Protección automática incluida

## Pasos de configuración

### 1. Agregar dominio

1. Registrar dominio en Cloudflare (ej. `neavyinventory.com`)
2. Cambiar nameservers del registrador a Cloudflare

### 2. DNS Records

| Tipo | Nombre | Contenido | Proxy |
|------|--------|-----------|-------|
| CNAME | @ | neavyinventory.netlify.app | ✅ |
| CNAME | www | neavyinventory.netlify.app | ✅ |
| CNAME | api | neavyinventory-api.onrender.com | ✅ |

### 3. SSL/TLS

- Modo: **Full (strict)**
- Always Use HTTPS: **On**
- Minimum TLS Version: **1.2**

### 4. WAF Rules

```
(http.request.uri.path contains "/api/") and (cf.threat_score gt 10) → Block
```

### 5. Page Rules / Cache

- `*.neavyinventory.com/assets/*` → Cache Everything, TTL 1 month
- `api.neavyinventory.com/*` → Bypass Cache

### 6. Variables de entorno

```
CLOUDFLARE_API_TOKEN=your-token
CLOUDFLARE_ZONE_ID=your-zone-id
```

## Beneficios

- Latencia reducida en Latinoamérica
- Protección DDoS sin configuración adicional
- SSL gratuito y automático
- Analytics de tráfico
