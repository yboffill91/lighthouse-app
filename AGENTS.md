# Lighthouse App — Agent Instructions

Instrucciones persistentes para cualquier persona o agente que trabaje en este
repositorio. La documentación detallada vive en `docs/`; este archivo resume lo
que **nunca** debe romperse.

## Producto

Lighthouse App audita rendimiento, SEO y buenas prácticas de una URL y traduce
los hallazgos en recomendaciones claras, bilingües y compartibles. Audiencia:
dueños de negocio local, desarrolladores/equipos web y marketing in-house.

- MVP sin login, sin pagos y sin GMB.
- Español e inglés desde el primer día.
- 3 auditorías/día por sesión y 12/día por IP/IPv6 `/64`.
- Retención anónima de 30 días.

## Comandos

```bash
pnpm dev            # desarrollo
pnpm build          # build de producción
pnpm lint           # ESLint
pnpm typecheck      # TypeScript
pnpm test:run       # tests unitarios
pnpm security:check # guards de seguridad
pnpm format         # Prettier
```

Antes de terminar cualquier cambio: `pnpm security:check`, `pnpm lint`,
`pnpm typecheck` y, si tocaste lógica, `pnpm test:run`.

## Arquitectura en 3 capas

```txt
UI → Infrastructure → Model
```

```txt
src/
├─ app/            routing delgado y composición
├─ features/
│  ├─ audit/
│  │  ├─ components/      UI propia de audit
│  │  ├─ models/          interfaces de dominio y DTOs
│  │  ├─ infrastructure/  repositories y services
│  │  └─ hooks/           TanStack Query (CSR)
│  ├─ report/
│  └─ history/
└─ shared/
   ├─ ui/                 primitivas shadcn/ui
   ├─ components/         compuestos reutilizables
   ├─ hooks/
   ├─ lib/
   ├─ config/
   └─ infrastructure/     Repository base + FetchClient
```

### Reglas no negociables

1. `app/` solo enruta, compone y define metadatos. Sin lógica de negocio.
2. Cada feature puede tener `components/` para UI que **solo ella usa**.
3. **`shared` nunca importa `features`.** Las features sí consumen `shared`.
4. Una feature no importa internals de otra. Si hay dependencia, se promueve a
   `shared` con una API explícita.
5. El flujo es unidireccional: UI → Infraestructura → Modelo.
6. La UI propia de una feature se compone de primitivas y compuestos de
   `shared`. Ejemplo: `ReportProgress` y `AuditProgress` usan el mismo
   `shared/ui/progress`, pero cada uno vive en su feature.
7. Si un componente de dominio lo necesitan 2+ features, se promueve a
   `shared/components`.

## Sin archivos barril

- **Prohibido** `index.ts` como barril en `shared/ui`, `shared/components`,
  `shared/lib` o en features.
- **Prohibido** `export * from ...`.
- Usa imports directos y explícitos por ruta.
- Motivo: evitar cargar código que la ruta no necesita y facilitar lazy loading.
- No existe una “API pública de feature” vía barrel. Se importa el archivo
  concreto.

## Repositorios stateless

- Todo repositorio extiende `Repository` de
  `@/shared/infrastructure/base/repository`.
- Cada repositorio se exporta como **singleton**.
- El singleton solo guarda dependencias **compartidas y seguras**:
  `FetchClient`, configuración estática, reloj.
- **Nunca** guarda sesión, cookies, headers, locale, usuario ni datos de una
  request.
- Las dependencias request-scoped se inyectan desde el punto de composición
  (route handler, Server Component o hook) mediante un contexto explícito.
- Sin estado mutable en el repositorio.
- Sin cachear datos de peticiones en el repositorio; el cache vive en TanStack
  Query o en la capa HTTP.

```ts
interface RequestContext {
  sessionId?: string;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

class ReportRepository extends Repository {
  async getById(id: string, ctx?: RequestContext): Promise<Report> {
    const dto = await this.http.get<ReportDTO>(`/api/reports/${id}`, ctx);
    return dto as Report;
  }
}

export const reportRepository = new ReportRepository();
```

## Datos

- Modelos y DTOs son **interfaces**. En el MVP son idénticos.
- El repositorio castea el DTO al modelo: `return dto as Model`.
- Sin mappers salvo que el DTO diverja del modelo.
- **Prohibido** `fetch` directo en componentes.
- **CSR:** hook de TanStack Query. **SSR:** repositorio llamado desde el Server
  Component.
- **Prohibido** persistir payloads de PageSpeed en `localStorage`.

## Estrategia de renderizado por página

| Página                  | Estrategia                         |
| ----------------------- | ---------------------------------- |
| Home                    | Static / prerender                 |
| Landing informativa     | Static / prerender                 |
| Formulario de auditoría | Static shell + interacción cliente |
| Ejecución de auditoría  | Dinámica                           |
| Resultado de auditoría  | Dinámica + streaming               |
| Historial               | Dinámica según sesión              |
| Reporte público         | Dinámica + cache controlado        |

- No aplicar PPR/streaming por reflejo; cada página declara su estrategia.
- Datos dinámicos dentro de `<Suspense>` con un **skeleton que replica la UI
  final**.
- **Prohibido** el loader de página completa o un spinner genérico.

## UI y diseño

- Contrato visual: `DESIGN.md`; detalle: `docs/design/design-system.md`.
- Sistema de **3 colores**: neutral 60% (fondos), primary 30% (texto), accent
  10% (CTA/señal). Semánticos derivados del accent.
- Los tokens de `src/app/globals.css` son la única fuente de verdad.
- **Prohibido** `#hex`, `rgb()`, `hsl()`, `oklch()` y cualquier función de color
  en componentes.
- **Prohibido** cualquier valor arbitrario de Tailwind para color, espaciado,
  radios, sombras o tipografía: `bg-[#...]`, `text-[rgb(...)]`, `p-[13px]`,
  `rounded-[7px]`, `shadow-[...]`, `text-[15px]`.
- Excepciones solo justificadas y documentadas.
- Una sola CTA primaria por vista.
- Severidad = color + icono + palabra.
- Tipografía: Bricolage Grotesque (display), DM Sans (body), JetBrains Mono
  (datos).
- Touch targets ≥ 44×44 px; inputs de 16 px en móvil.
- Accesibilidad AA obligatoria.

## Seguridad de URLs y SSRF — no negociable

Toda URL proporcionada por el usuario se valida **en servidor** antes de
cualquier petición. La validación del frontend es solo UX.

1. Aceptar únicamente `http` y `https`.
2. Rechazar credenciales embebidas (`user:pass@host`).
3. Rechazar `localhost`, `.localhost`, loopback, IPv4/IPv6 privadas,
   link-local, CGNAT, multicast, rangos reservados y metadatos cloud
   (`169.254.169.254`).
4. Resolver DNS y validar **todas** las direcciones A/AAAA antes de conectar.
5. Revalidar cada redirección y limitar el número de saltos.
6. Mitigar DNS rebinding: conectar a la IP validada o revalidar la resolución.
7. Permitir solo puertos 80 y 443.
8. Aplicar timeout de conexión y total, más límite de tamaño de respuesta.
9. Normalizar hostnames para evitar bypasses con IPs decimales/octales/hex,
   IDNA o punto final.
10. Todo fetch server-side a una URL de usuario pasa por un único
    `UrlSafetyService`.
11. PageSpeed API no exime de validar; un futuro Lighthouse directo también
    debe usarlo.
12. Loguear rechazos sin exponer detalles internos.

## Rate limiting anónimo — no negociable

Se aplican **dos buckets independientes**; la solicitud se rechaza si cualquiera
se agota. Nunca una sola clave `hash(sesión + IP)`.

| Bucket           | Límite             | Objetivo                     |
| ---------------- | ------------------ | ---------------------------- |
| Sesión           | 3/día              | Cuota de producto            |
| IP / IPv6 `/64`  | 12/día             | Mitigar rotación de sesiones |
| Global PageSpeed | Presupuesto diario | Proteger coste               |

1. **Sesión:** cookie `__Host-lh_session` en producción (`lh_session` en local),
   `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`. Valor JWT firmado con
   `SESSION_SECRET` que contiene `{ sid: uuid }`. El `sid` no se expone.
2. **IP:** solo desde proxies autorizados. El cliente nunca define su IP.
   Centralizar en `getClientIp` (`src/shared/infrastructure/security/client-ip.ts`);
   ningún endpoint parsea cabeceras por su cuenta.
3. **`X-Forwarded-For`:** recorrer de derecha a izquierda descartando proxies
   confiables; el primer valor no confiable es el cliente. Validar con
   `net.isIP`, normalizar IPv4-mapped, quitar puerto/zona. Sin IP confiable:
   `503 IP_UNAVAILABLE`, sin fallback abierto.
4. **Privacidad:** `ipKey = HMAC-SHA256(IP_HASH_SECRET, ipNormalizada)`. Nunca
   guardar la IP cruda. IPv6 se agrupa por `/64`.
5. **Almacenamiento centralizado en PostgreSQL:**
   `rate_limits(scope, key_hash, window_start, count, expires_at)` y
   `rate_limit_reservations`. Sin contadores en memoria.
6. **Atomicidad:** transacción con orden fijo sesión → IP. Cada bucket usa
   `INSERT ... ON CONFLICT ... DO UPDATE ... WHERE count < limit RETURNING`.
   Sin fila = límite alcanzado. Si un bucket falla, `ROLLBACK` completo.
7. **Reservas:** idempotentes. Se liberan solo si **ambas** estrategias fallan;
   si una tuvo éxito, quedan `consumed`. Reservas `reserved` con más de 5
   minutos se limpian por cron.
8. **Concurrencia:** el lock de fila serializa las solicitudes. Con contador 2 y
   límite 3, una petición sube a 3 y la segunda reevalúa y recibe `429`. El
   límite no se supera por condición de carrera.
9. **Ventana fija UTC:** `00:00` a `23:59:59`; `expires_at = window_start + 2 días`.
10. **Respuesta:** `429 RATE_LIMITED` con `resetAt`, `Retry-After` y
    `X-RateLimit-Limit/Remaining/Reset`. No revelar si bloqueó sesión o IP.
11. **Sin confianza en el cliente** para sesión, IP, límites ni ownership.

## Retención y borrado — no negociable

| Dato                                   | Retención                      |
| -------------------------------------- | ------------------------------ |
| Reportes, auditorías, URLs e historial | 30 días desde creación         |
| Sesiones anónimas                      | 30 días desde última actividad |
| Rate limits                            | 2 días                         |
| Reservas de rate limit                 | 1 día                          |
| Payload crudo de PageSpeed             | **No se persiste en el MVP**   |
| Logs, analytics y errores              | Máximo 30 días, sin PII        |
| PDFs                                   | Bajo demanda; no se almacenan  |
| Caché/CDN                              | TTL ≤ expiración del reporte   |
| Backups                                | Máximo 35 días, cifrados       |

1. `reports.expires_at` es obligatorio; toda consulta filtra
   `expires_at > now()`.
2. Un cron diario idempotente borra reportes expirados (cascade a auditorías),
   sesiones inactivas, rate limits y reservas antiguas, y purga cachés.
3. La retención aplica a **todos** los mecanismos: DB, caché, logs, analytics,
   errores, PDFs y backups. Un nuevo mecanismo de persistencia no se aprueba sin
   retención y limpieza definidas.
4. **Borrado manual:** `DELETE /api/reports/[id]` y `DELETE /api/history`.
   Verificar ownership por `sid`, hard delete, invalidar slug y caché, responder
   `204`.
5. Borrar historial **no** rota el `sid` ni reinicia rate limits; hacerlo abriría
   un bypass de cuota.
6. Reporte expirado → `410 Gone`; reporte borrado → `404 Not Found`.
7. La UI de historial ofrece “Borrar historial” con confirmación.

## Checks de seguridad obligatorios

`pnpm security:check` es obligatorio antes de cerrar cualquier cambio y en CI.
El script `scripts/security-check.mjs` debe fallar si detecta:

- `fetch(` fuera de `shared/infrastructure` o `features/*/infrastructure`.
- Lectura de `x-forwarded-for` fuera de `getClientIp`.
- `#hex`, `rgb()`, `hsl()` u `oklch()` fuera de `src/app/globals.css`.
- Valores arbitrarios de Tailwind para color, espaciado, radios, sombras o
  tipografía.
- Barriles `index.ts` o `export *`.
- `dangerouslySetInnerHTML` sin justificación.
- `NEXT_PUBLIC_*` con nombres propios de secretos.
- Persistencia de payloads de PageSpeed en `localStorage` o en la base de datos.

Además, en cada revisión se verifica manualmente:

1. Toda URL de usuario pasa por `UrlSafetyService` en servidor.
2. El rate limit usa dos buckets, IP confiable, HMAC y operación atómica.
3. La retención cubre toda persistencia nueva.
4. Ningún endpoint confía en el cliente para ownership, límites o validación.
5. No hay secretos en cliente, logs ni repositorio.
6. Headers de seguridad y `noindex` donde corresponde.
7. Dependencias nuevas revisadas con `pnpm audit --prod`.

Una excepción debe justificarse en el PR y permitirse con una allowlist mínima
en el script. Nunca se desactiva el check para “avanzar”.

## Antes de implementar

1. **Busca** si la implementación ya existe (componente, hook, modelo,
   repositorio, utilidad o dependencia).
2. Si vas a crear un componente, **diseña sus partes y estados** y compón con lo
   existente.
3. Decide si es primitiva (`shared/ui`), compuesto reutilizable
   (`shared/components`) o UI propia de feature (`features/<feature>/components`).
4. Aplica la **regla de tres**: un solo uso no justifica una abstracción.
5. No dupliques lógica de negocio; muévela a `infrastructure/services` o
   `shared/lib`.

## TypeScript

- `strict: true`. Prohibido `any`; usa `unknown` y estrecha.
- Importa tipos con `import type`.
- Modelos y DTOs usan `interface`.
- El único `as` permitido es el casteo DTO→Modelo documentado.

## i18n

- Prohibido hardcodear strings visibles.
- Claves por feature: `audit.*`, `report.*`, `history.*`, `common.*`.
- El catálogo de recomendaciones usa `LocalizedText`
  (`Readonly<Record<Locale, string>>`); añadir un locale obliga a completar todos
  los textos.
- Severidad es enum; impacto y esfuerzo son enteros de 1 a 10.
- Todo texto nuevo entra en `es` y `en` en el mismo cambio.
- Fechas y números con `Intl`.

## Testing

- Unitarios: Vitest. Integración: route handlers. E2E: Playwright.
- Los tests no usan la red real; PageSpeed y `fetch` se mockean.
- Un bug corregido lleva su test de regresión.

## Git

- Ramas: `feat/*`, `fix/*`, `docs/*`, `chore/*`.
- Conventional Commits: `feat(audit): ...`, `fix(report): ...`.
- Sin secretos, `console.log` ni código muerto.
- Un PR debe revisarse en menos de 30 minutos; si no, se divide.

## Skills del proyecto

- `design-system`: cualquier cambio visual.
- `architecture`: features, repositorios, modelos, hooks y flujo de datos.
- `component-design`: antes de crear o modificar un componente.
- `security`: rate limiting, retención, SSRF y checks de seguridad.

## Documentación

- Producto: `docs/product/product-brief.md`, `mvp-spec.md`, `milestones.md`.
- Diseño: `docs/design/ux-flows.md`, `design-system.md`.
- Técnica: `docs/tech/mvp-technical-spec.md`.
- Reglas: `docs/engineering/development-rules.md`.
- Si cambia un contrato de API o de UI, actualiza su documento.
