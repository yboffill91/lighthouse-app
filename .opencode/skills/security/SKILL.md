---
name: Security
description:
  Use when adding or reviewing authentication, rate limiting, retention, URL
  fetching, persistence, endpoints, secrets, headers, or any change that could
  create an SSRF, quota-bypass, data-retention, or PII breach in Lighthouse App.
  Enforces the non-negotiable security contract and the automated checks.
---

# Security Policy

Aplica estas reglas a **cualquier** cambio que toque red, sesión, persistencia,
límites, borrado o datos de usuario.

## Fuentes de verdad

1. `AGENTS.md` — secciones SSRF, rate limiting, retención y checks.
2. `docs/tech/mvp-technical-spec.md` — esquema, atomicidad y ciclo de vida.
3. `docs/engineering/development-rules.md` — reglas de implementación.
4. `scripts/security-check.mjs` — guards automáticos.

Si una regla de este skill contradice los documentos, gana el documento.

## Regla previa

Antes de escribir código, identifica qué condiciones de seguridad puede romper
el cambio:

- ¿Acepta una URL o un host?
- ¿Lee una IP, cookie o cabecera?
- ¿Escribe en DB, caché, logs o almacenamiento?
- ¿Añade un endpoint o una mutación?
- ¿Expone un secreto o un dato de otra sesión?

Si la respuesta es sí, aplica la sección correspondiente antes de implementar.

## SSRF — no negociable

Toda URL de usuario se valida en **servidor** antes de cualquier petición.

1. Solo `http` y `https`.
2. Rechazar credenciales embebidas.
3. Rechazar `localhost`, loopback, IPv4/IPv6 privadas, link-local, CGNAT,
   multicast, rangos reservados y metadatos cloud (`169.254.169.254`).
4. Resolver DNS y validar **todas** las A/AAAA.
5. Revalidar cada redirección; máximo 3 saltos.
6. Mitigar DNS rebinding: conectar a la IP validada o revalidar la resolución.
7. Solo puertos 80 y 443.
8. Timeout de conexión y total; límite de tamaño de respuesta.
9. Normalizar hostnames: IPs decimales/octales/hex, IDNA, punto final.
10. Todo fetch server-side a URL de usuario pasa por `UrlSafetyService`.
11. La validación del frontend es solo UX.
12. Loguear rechazos sin detalles internos.

Prohibido añadir `fetch` server-side a una URL de usuario fuera del servicio.

## Rate limiting

- **Dos buckets independientes:** sesión **3/día**, IP/IPv6 `/64` **12/día**.
  Se rechaza si cualquiera se agota. Nunca `hash(sesión + IP)`.
- Sesión: cookie `__Host-lh_session` en producción, `HttpOnly`, `Secure`,
  `SameSite=Lax`, JWT firmado con `SESSION_SECRET` y `{ sid }`.
- IP: solo proxies autorizados. Centralizar en `getClientIp`; nunca parsear
  `X-Forwarded-For` en endpoints.
- `ipKey = HMAC-SHA256(IP_HASH_SECRET, ipNormalizada)`. Nunca guardar IP cruda.
  IPv6 por `/64`.
- Contadores en PostgreSQL; prohibidos contadores en memoria.
- Transacción con orden sesión → IP:
  `INSERT ... ON CONFLICT ... DO UPDATE ... WHERE count < limit RETURNING`.
- Sin fila = límite. Si falla un bucket, `ROLLBACK`.
- Reservas idempotentes; liberar solo si ambas estrategias fallan. Si una tuvo
  éxito, `consumed`. Reservas `reserved` > 5 min se limpian por cron.
- El lock de fila evita carreras: dos solicitudes simultáneas no superan el
  límite.
- Ventana fija UTC. `429` con `resetAt`, `Retry-After` y `X-RateLimit-*`.
- No revelar qué bucket bloqueó.

## Retención y borrado

| Dato                                   | Retención                      |
| -------------------------------------- | ------------------------------ |
| Reportes, auditorías, URLs e historial | 30 días                        |
| Sesiones anónimas                      | 30 días desde última actividad |
| Rate limits                            | 2 días                         |
| Reservas                               | 1 día                          |
| Payload crudo PageSpeed                | No se persiste                 |
| Logs, analytics y errores              | Máximo 30 días, sin PII        |
| PDFs                                   | Bajo demanda; no se almacenan  |
| Caché/CDN                              | TTL ≤ expiración del reporte   |
| Backups                                | Máximo 35 días, cifrados       |

- `expires_at` obligatorio; filtrar `expires_at > now()`.
- Cron diario idempotente para reportes, sesiones, rate limits, reservas y caché.
- `DELETE /api/reports/[id]` y `DELETE /api/history` con ownership por `sid`,
  hard delete, invalidación de slug/caché y `204`.
- Borrar historial **no** rota el `sid` ni reinicia rate limits.
- Reporte expirado → `410`; borrado → `404`.
- Todo mecanismo nuevo de persistencia define retención y limpieza.

## Endpoints y datos

- Validación Zod en body, query y params.
- Verificar ownership por `sid` en toda lectura o mutación privada.
- No confiar en el cliente para límites, ownership ni validación de URLs.
- No devolver datos de otra sesión; `403` o `404` según el contrato.
- Secretos solo en servidor. Prohibido `NEXT_PUBLIC_` para claves.
- Errores seguros: sin stack traces, SQL ni respuestas crudas.
- `noindex` en reportes públicos.
- Headers: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`.
- Sin HTML de usuario en PDF ni `dangerouslySetInnerHTML` sin sanitizar.

## Checks obligatorios

Ejecuta antes de terminar:

```bash
pnpm security:check
pnpm lint
pnpm typecheck
pnpm test:run
pnpm audit --prod
```

`security:check` detecta, como mínimo:

- `fetch(` fuera de infraestructura.
- `x-forwarded-for` fuera de `getClientIp`.
- Colores fuera de tokens o valores arbitrarios de Tailwind.
- Barriles `index.ts` y `export *`.
- `dangerouslySetInnerHTML` sin justificar.
- `NEXT_PUBLIC_*` con nombres de secretos.
- Payloads de PageSpeed en `localStorage` o en DB.

El script no reemplaza la revisión manual de SSRF, atomicidad, retención,
ownership, headers ni dependencias.

## Cómo revisar un cambio

1. **Red:** ¿hay fetch nuevo? ¿pasa por `UrlSafetyService`?
2. **Identidad:** ¿la IP viene de `getClientIp`? ¿la sesión es confiable?
3. **Cuota:** ¿ambos buckets se reservan atómicamente? ¿la liberación es
   idempotente?
4. **Persistencia:** ¿todo dato nuevo tiene retención y limpieza?
5. **Borrado:** ¿verifica ownership? ¿invalida slug/caché? ¿rota el `sid`?
6. **Secretos:** ¿algo sensible llega al cliente, logs o repo?
7. **Dependencias:** ¿hay paquetes nuevos? ¿`pnpm audit --prod` limpio?
8. **Tests:** ¿hay test de regresión para el riesgo cubierto?

## Excepciones

Una excepción debe:

1. justificarse en el PR,
2. limitarse con una allowlist mínima en `security-check.mjs`,
3. tener test o revisión manual asociada.

Nunca se desactiva el check, se elimina una regla ni se ignora un hallazgo para
“avanzar”.
