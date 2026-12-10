# Lighthouse App — MVP Technical Spec

| Campo       | Valor                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------- |
| Producto    | Lighthouse App                                                                                    |
| Estado      | Borrador para revisión                                                                            |
| Versión     | 1.1                                                                                               |
| Fecha       | 2026-12-02                                                                                        |
| Alcance     | MVP v1                                                                                            |
| Relacionado | `docs/product/mvp-spec.md`, `docs/product/milestones.md`, `docs/engineering/development-rules.md` |

---

## 1. Objetivos técnicos

- Implementar el MVP con una arquitectura por features (screaming architecture).
- Aislar la dependencia de PageSpeed detrás de un servicio de dominio.
- Persistir reportes y auditorías sin requerir login.
- Validar todas las entradas y proteger el coste de la API.
- Bloquear SSRF en toda URL de usuario antes de cualquier petición server-side.
- Entregar una base extensible para auth, pagos, CRUX y monitoreo.

---

## 2. Stack

| Capa                      | Tecnología                                         |
| ------------------------- | -------------------------------------------------- |
| Framework                 | Next.js 15 (App Router) + React 19                 |
| Lenguaje                  | TypeScript 5 (strict)                              |
| Estilos                   | Tailwind CSS 4 + shadcn/ui + Radix UI              |
| Iconos                    | Lucide React                                       |
| Validación                | Zod 4                                              |
| i18n                      | next-intl                                          |
| Estado servidor (cliente) | TanStack Query 5                                   |
| Base de datos             | PostgreSQL + Drizzle ORM _(proveedor por definir)_ |
| Sesión anónima            | Cookie firmada con `jose`                          |
| PDF                       | `@react-pdf/renderer` _(propuesta)_                |
| Tests                     | Vitest + Testing Library + Playwright              |
| Calidad                   | ESLint + Prettier + GitHub Actions                 |
| Auth/Pagos (post-MVP)     | Auth.js + Stripe                                   |

---

## 3. Arquitectura de carpetas

La app combina **screaming architecture por feature** con **tres capas**: `infrastructure`, `model` y `ui`.

- **model:** interfaces de dominio y DTOs. No depende de React, Next ni Drizzle.
- **infrastructure:** repositorios y servicios que hablan con APIs o base de datos.
- **ui:** componentes propios de cada feature, componentes compartidos, hooks de datos y composición de pantallas.

```txt
src/
├─ app/                               # routing delgado + composición
│  ├─ [locale]/
│  │  ├─ (marketing)/page.tsx          Landing
│  │  ├─ audit/page.tsx                Progreso / entrada al reporte
│  │  ├─ r/[slug]/page.tsx             Reporte público
│  │  ├─ history/page.tsx              Historial
│  │  ├─ compare/page.tsx              Comparación
│  │  ├─ limit/page.tsx                Límite diario
│  │  ├─ privacy/page.tsx
│  │  └─ terms/page.tsx
│  ├─ api/
│  │  ├─ reports/route.ts              POST crear reporte
│  │  ├─ reports/[id]/route.ts         GET reporte privado
│  │  ├─ reports/[id]/pdf/route.ts     GET PDF privado
│  │  ├─ public/reports/[slug]/pdf/route.ts
│  │  ├─ history/route.ts
│  │  └─ cron/cleanup/route.ts
│  ├─ layout.tsx
│  ├─ error.tsx
│  ├─ not-found.tsx
│  └─ globals.css
├─ features/                          # dominio + UI propia de cada feature
│  ├─ audit/
│  │  ├─ components/                  UI que solo usa audit
│  │  ├─ models/
│  │  │  ├─ audit.model.ts             Interfaces de dominio
│  │  │  ├─ audit.dto.ts               DTOs (interfaces)
│  │  │  ├─ category.model.ts          Categorías localizadas
│  │  │  └─ recommendation.model.ts    Recomendación y severidad
│  │  ├─ infrastructure/
│  │  │  ├─ catalog/
│  │  │  │  ├─ category.catalog.ts
│  │  │  │  └─ recommendation.catalog.ts
│  │  │  ├─ repositories/
│  │  │  │  ├─ audit.repository.ts     Extiende Repository
│  │  │  │  └─ page-speed.repository.ts
│  │  │  └─ services/
│  │  │     ├─ audit.service.ts        Scores y priorización
│  │  │     └─ recommendation.service.ts
│  │  └─ hooks/
│  │     └─ use-audit.ts               TanStack Query (CSR)
│  ├─ report/
│  │  ├─ components/
│  │  ├─ models/
│  │  ├─ infrastructure/
│  │  └─ hooks/
│  └─ history/
│     ├─ components/
│     ├─ models/
│     ├─ infrastructure/
│     └─ hooks/
├─ shared/                            # UI y utilidades reutilizables
│  ├─ infrastructure/
│  │  ├─ base/repository.ts            Clase base Repository
│  │  └─ http/fetch-client.ts          Cliente fetch + errores
│  ├─ ui/                              Primitivas shadcn/ui
│  ├─ components/                      Compuestos reutilizables
│  │  └─ layout/                       Header, Footer, Shell
│  ├─ hooks/                           Hooks de UI genéricos
│  ├─ lib/                             cn, env, errors, format, session
│  └─ config/                          site, nav, fonts
├─ i18n/
│  ├─ messages/es.json
│  ├─ messages/en.json
│  ├─ routing.ts
│  └─ request.ts
├─ db/
│  ├─ schema.ts
│  ├─ client.ts
│  └─ migrations/
└─ types/
```

### Capas y dependencias

```txt
UI (app/ + features/*/components + shared/ui + shared/components)
        ↓ consume
Infrastructure (features/*/infrastructure, shared/infrastructure)
        ↓ usa
Model (features/*/models)
```

```txt
app → features/* + shared/*
features/*/components → features/*/hooks + shared/ui + shared/components + shared/lib
features/*/infrastructure → features/*/models + shared/infrastructure + shared/lib
features/*/hooks → features/*/infrastructure + features/*/models
shared/* → nada de features
```

Reglas:

1. **`app/` solo enruta, compone y define metadatos.** No contiene lógica de negocio.
2. **Cada feature puede tener `components/`** para UI que solo ella usa.
3. **`shared` nunca importa `features`.** Las features sí consumen `shared`.
4. **Una feature no importa internals de otra.** Si hay dependencia, se promueve a `shared` con una API explícita.
5. **La UI propia de una feature se compone de primitivas y compuestos de `shared`.** Ejemplo: `ReportProgress` y `AuditProgress` usan el mismo `shared/ui/progress`, pero cada uno vive en su feature.
6. **Si un componente de dominio lo necesitan 2+ features**, se promueve a `shared/components`.
7. **La orquestación entre features ocurre en `app/`**, no dentro de una feature.

### Sin archivos barril

- **Prohibido** `index.ts` como barril en `shared/ui`, `shared/components`, `shared/lib` o en features.
- **Prohibido** `export * from ...`.
- Usa imports directos y explícitos por ruta.
- Motivo: evitar cargar código que la ruta no necesita y facilitar lazy loading.
- No existe una “API pública de feature” vía barrel.

### Patrón repository

- Cada feature tiene repositorios en `infrastructure/repositories/`.
- Todo repositorio extiende `Repository` de `shared/infrastructure/base/repository.ts`.
- Las operaciones CRUD usan `fetch` a través del cliente común `shared/infrastructure/http/fetch-client.ts`.
- Cada repositorio se exporta como **singleton**.
- El singleton solo guarda dependencias **compartidas y seguras** (`FetchClient`, configuración estática, reloj). **Nunca** guarda sesión, cookies, headers, locale, usuario ni datos de una request.
- Las dependencias request-scoped se inyectan desde el punto de composición mediante un contexto explícito.

```ts
// features/report/infrastructure/repositories/report.repository.ts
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

- **Modelos y DTOs son interfaces.** En el MVP son idénticos; el repositorio castea el DTO al modelo sin mapper.
- Si un DTO diverge del modelo, se agrega el mapper dentro del método del repositorio, no en la UI.
- La UI nunca llama `fetch` directamente: usa hooks de TanStack Query (CSR) o llama al repositorio desde un Server Component (SSR).
- Los repositorios no dependen de React ni de Next.
- Sin estado mutable y sin cache de peticiones en el singleton; el cache vive en TanStack Query o en la capa HTTP.

### Consumo desde UI

```ts
// features/report/hooks/use-report.ts (CSR)
export function useReport(id: string) {
  return useQuery({
    queryKey: ["report", id],
    queryFn: () => reportRepository.getById(id),
  });
}
```

```tsx
// app/[locale]/r/[slug]/page.tsx (SSR)
export default async function PublicReportPage({ params }) {
  const report = await reportRepository.getBySlug(params.slug);
  return <ReportView report={report} />;
}
```

### Límites por feature

- `audit`: modelos de auditoría, cliente PageSpeed, validación SSRF, cálculo de scores, catálogo, priorización y UI propia de auditoría.
- `report`: modelos de reporte, repositorio de reportes, PDF, share y UI propia del reporte.
- `history`: modelos de historial, repositorio de historial, comparación y UI propia del historial.
- `shared`: primitivas, compuestos reutilizables, repositorio base, cliente HTTP y utilidades. Nunca importa features.

---

## 4. Flujo de auditoría

```mermaid
sequenceDiagram
  participant U as Usuario
  participant W as Next.js
  participant DB as PostgreSQL
  participant P as PageSpeed API

  U->>W: POST /api/reports { url, locale }
  W->>W: Validar Zod + rate limit + sesión
  W->>DB: Crear report + audits (pending)
  W->>P: mobile + desktop en paralelo
  P-->>W: resultados
  W->>DB: Actualizar audits (completed/failed)
  W-->>U: Reporte con scores y recomendaciones
```

### Decisiones

- Ambas estrategias se ejecutan en paralelo dentro del mismo request.
- `maxDuration = 60` en la route (requiere plan de hosting adecuado).
- Si una estrategia falla, el reporte queda parcial y la auditoría se marca `failed`.
- Si ambas fallan, se libera la cuota consumida.
- El progreso del cliente es una animación de pasos, no progreso real por etapa.

### Riesgo y fallback

Si el hosting no permite 60 s, migrar a un flujo asíncrono:

1. `POST /api/reports` crea el reporte y responde `202`.
2. Un job (queue/cron) ejecuta las auditorías.
3. El cliente hace polling a `GET /api/reports/[id]`.

---

## 5. Modelo de datos

### Entidades

- `anonymous_sessions`: visitante sin cuenta.
- `reports`: URL auditada, slug público, locale y expiración.
- `audits`: resultado de una estrategia dentro de un reporte.
- `rate_limits`: contador diario por scope y clave anonimizada.
- `rate_limit_reservations`: reservas idempotentes para liberar cuota.

### Drizzle (resumen)

```ts
export const auditStrategy = pgEnum("audit_strategy", ["mobile", "desktop"]);
export const auditStatus = pgEnum("audit_status", [
  "pending",
  "completed",
  "failed",
]);
export const localeEnum = pgEnum("locale", ["es", "en"]);
export const rateLimitScope = pgEnum("rate_limit_scope", [
  "session",
  "ip",
  "global",
]);

export const anonymousSessions = pgTable("anonymous_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  lastSeenAt: timestamp("last_seen_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const reports = pgTable("reports", {
  id: uuid("id").primaryKey().defaultRandom(),
  publicSlug: text("public_slug").notNull().unique(),
  sessionId: uuid("session_id")
    .notNull()
    .references(() => anonymousSessions.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  normalizedUrl: text("normalized_url").notNull(),
  locale: localeEnum("locale").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  expiresAt: timestamp("expires_at", { withTimezone: true })
    .notNull()
    .default(sql`now() + interval '30 days'`),
});

export const audits = pgTable(
  "audits",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    reportId: uuid("report_id")
      .notNull()
      .references(() => reports.id, { onDelete: "cascade" }),
    strategy: auditStrategy("strategy").notNull(),
    status: auditStatus("status").notNull().default("pending"),
    lighthouseVersion: text("lighthouse_version"),
    scores: jsonb("scores").$type<AuditScores>(),
    metrics: jsonb("metrics").$type<CoreWebVitals>(),
    errorCode: text("error_code"),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => ({
    reportStrategyUnique: unique().on(t.reportId, t.strategy),
  }),
);

export const rateLimits = pgTable(
  "rate_limits",
  {
    scope: rateLimitScope("scope").notNull(),
    keyHash: text("key_hash").notNull(),
    windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
    count: integer("count").notNull().default(0),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.scope, t.keyHash, t.windowStart] }),
  }),
);

export const rateLimitReservations = pgTable("rate_limit_reservations", {
  id: uuid("id").primaryKey().defaultRandom(),
  sessionKey: text("session_key").notNull(),
  ipKey: text("ip_key").notNull(),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
  status: text("status").notNull().default("reserved"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  releasedAt: timestamp("released_at", { withTimezone: true }),
});
```

- No se persiste `raw_payload` de PageSpeed en el MVP.
- `status` de reservas: `reserved`, `consumed`, `released`.

### Índices

- `reports(session_id, created_at desc)`
- `reports(normalized_url, created_at desc)`
- `reports(expires_at)`
- `audits(report_id)`
- `rate_limits(expires_at)`
- `rate_limits(window_start)`
- `rate_limit_reservations(status, created_at)`

### Retención y ciclo de vida

| Dato                    | Persistencia         | Retención                      |
| ----------------------- | -------------------- | ------------------------------ |
| Reportes                | PostgreSQL           | 30 días desde creación         |
| Auditorías y scores     | PostgreSQL, cascade  | 30 días, con el reporte        |
| URL auditada            | PostgreSQL           | 30 días, con el reporte        |
| Historial               | Derivado de reportes | Desaparece con los reportes    |
| Payload crudo PageSpeed | No se persiste       | —                              |
| Sesiones anónimas       | PostgreSQL           | 30 días desde `last_seen_at`   |
| Rate limits             | PostgreSQL           | 2 días                         |
| Reservas de rate limit  | PostgreSQL           | 1 día                          |
| Logs                    | Plataforma           | Máximo 30 días                 |
| Analytics               | Proveedor            | Máximo 30 días, pseudonimizado |
| Errores                 | Proveedor            | Máximo 30 días, sin PII        |
| PDFs                    | Bajo demanda         | No se almacenan                |
| Caché/CDN               | Infraestructura      | TTL ≤ expiración del reporte   |
| Backups                 | Proveedor DB         | Máximo 35 días, cifrados       |

- `reports.expires_at = created_at + 30 días`.
- Toda consulta de reportes filtra `expires_at > now()`.
- Un cron diario e idempotente elimina reportes expirados (cascade a audits),
  sesiones inactivas, rate limits y reservas antiguas, y purga cachés.
- Las reservas `reserved` con más de 5 minutos se liberan en el mismo cron.
- Un reporte expirado responde `410 Gone`.
- Un reporte borrado manualmente responde `404 Not Found`.
- La retención aplica a **todos** los mecanismos de persistencia. Un mecanismo
  nuevo requiere retención y limpieza antes de aprobarse.

---

## 6. API

### Envelope de error

```ts
type ApiError = {
  error: {
    code:
      | "INVALID_URL"
      | "INVALID_BODY"
      | "RATE_LIMITED"
      | "IP_UNAVAILABLE"
      | "NOT_FOUND"
      | "FORBIDDEN"
      | "PAGE_SPEED_TIMEOUT"
      | "PAGE_SPEED_UNAVAILABLE"
      | "INTERNAL";
    message: string;
    details?: unknown;
  };
};
```

### `POST /api/reports`

```ts
const createReportSchema = z.object({
  url: z.string().trim().min(1).max(2048),
  locale: z.enum(["es", "en"]).default("es"),
  strategies: z
    .array(z.enum(["mobile", "desktop"]))
    .min(1)
    .max(2)
    .default(["mobile", "desktop"]),
});
```

Respuesta `201`:

```ts
type CreateReportResponse = {
  report: {
    id: string;
    publicSlug: string;
    url: string;
    normalizedUrl: string;
    locale: "es" | "en";
    createdAt: string;
    expiresAt: string;
    audits: Array<{
      id: string;
      strategy: "mobile" | "desktop";
      status: "completed" | "failed";
      scores: AuditScores | null;
      metrics: CoreWebVitals | null;
      errorCode: string | null;
    }>;
  };
};
```

### `GET /api/reports/[id]`

- Requiere sesión propietaria.
- `404` si no existe; `403` si pertenece a otra sesión.

### `GET /api/history`

- Lista reportes de la sesión.
- Query: `?domain=&cursor=&limit=20`.

### `DELETE /api/reports/[id]`

- Requiere sesión propietaria.
- Hard delete del reporte y sus auditorías.
- Invalida el slug público y purga caché/PDF asociado.
- `204` al borrar; `404` si no existe o ya fue borrado; `403` si es de otra
  sesión.

### `DELETE /api/history`

- Borra todos los reportes de la sesión y sus auditorías.
- Invalida todos los slugs públicos y purga caché.
- `204` siempre que la sesión sea válida.
- **No** rota el `sid` ni reinicia los contadores de rate limit.
- Los contadores de rate limit siguen su propia retención.

### `GET /api/reports/[id]/pdf?strategy=mobile`

- Requiere sesión propietaria.
- Devuelve `application/pdf`.
- `Content-Disposition: attachment; filename="lighthouse-<domain>-<strategy>-<date>.pdf"`.

### `GET /api/public/reports/[slug]/pdf?strategy=mobile`

- Público, solo si el reporte no ha expirado.
- `410` si expiró.

### `GET /r/[slug]`

- Server Component que lee por slug.
- `noindex` y sin sesión.
- `410` si expiró.

---

## 7. Sesión anónima

- Cookie de producción: `__Host-lh_session`; local: `lh_session`.
- Atributos: `HttpOnly`, `Secure` en producción, `SameSite=Lax`, `Path=/`,
  `Max-Age=30 días`.
- Valor: JWT firmado con `SESSION_SECRET` (HS256) que contiene `{ sid: uuid }`.
- Si no existe, el middleware crea el token.
- La fila en `anonymous_sessions` se crea/actualiza en el primer reporte.
- El `sid` no se expone en la UI ni en analytics.
- Al crear cuenta (post-MVP), se podrá reclamar el historial por `sid`.
- Borrar el historial no rota el `sid` ni reinicia la cuota.
- La sesión expira por inactividad a los 30 días.

---

## 8. Rate limit

### 8.1 Identificadores

| Identificador | Obtención                        | Uso                 |
| ------------- | -------------------------------- | ------------------- |
| `sid`         | UUID aleatorio en cookie firmada | Cuota de producto   |
| `ipKey`       | IP real normalizada + HMAC       | Guardrail antiabuso |
| `window`      | Día UTC                          | Ventana de reinicio |

- `ipKey = HMAC-SHA256(IP_HASH_SECRET, ipNormalizada)`.
- Nunca se guarda la IP cruda.
- IPv4 usa la IP completa; IPv6 se agrupa por prefijo `/64`.

### 8.2 Obtención segura de la IP

- **Nunca** confiar en `X-Forwarded-For` enviado por el cliente.
- Solo se aceptan cabeceras de proxy si la request viene de un proxy autorizado
  (`TRUSTED_PROXY_HOPS` o allowlist).
- Se recorre la cadena de derecha a izquierda, descartando proxies confiables; el
  primer valor no confiable es el cliente.
- Validar con `net.isIP`, normalizar IPv4-mapped IPv6, quitar puerto y zona.
- Sin IP confiable: `503 IP_UNAVAILABLE` y alerta. En local se permite
  `127.0.0.1`.
- Centralizar en `getClientIp(request)`
  (`src/shared/infrastructure/security/client-ip.ts`). Ningún endpoint parsea
  cabeceras por su cuenta.

### 8.3 Dos buckets

No se usa una sola clave `hash(session + ip)`, porque rotar cualquiera de las
dos reinicia la cuota.

| Bucket           | Límite             | Objetivo                    |
| ---------------- | ------------------ | --------------------------- |
| Sesión           | **3/día**          | Cuota de producto           |
| IP / IPv6 `/64`  | **12/día**         | Evitar rotación de sesiones |
| Global PageSpeed | Presupuesto diario | Proteger coste              |

- `remaining = min(sessionRemaining, ipRemaining)`.
- Si cualquiera llega a 0 → `429 RATE_LIMITED`.
- CGNAT puede compartir IP entre usuarios; por eso el límite de IP es mayor.
- Rotar cookie reinicia el bucket de sesión, pero no el de IP.
- Cambiar de IP reinicia el bucket de IP, pero no el de sesión.
- Rotar ambos queda limitado por el presupuesto global.

### 8.4 Reserva atómica

Transacción con orden fijo **sesión → IP**:

```sql
insert into rate_limits (scope, key_hash, window_start, count, expires_at)
values ('session', $1, $2, 1, $2 + interval '2 days')
on conflict (scope, key_hash, window_start)
do update set count = rate_limits.count + 1
where rate_limits.count < $3
returning count;
```

- Si no devuelve fila → límite alcanzado.
- Se repite con `scope = 'ip'` y su límite.
- Si cualquiera falla, `ROLLBACK` completo.
- La reserva (`rate_limit_reservations`) se inserta en la misma transacción.
- El lock de fila serializa solicitudes concurrentes.

### 8.5 Dos solicitudes simultáneas

Con límite 3 y contador en 2:

1. Ambas intentan actualizar la misma fila.
2. Una obtiene el lock y sube a 3.
3. La otra espera, reevalúa `count < 3` y no actualiza.
4. La primera continúa; la segunda recibe `429`.

El límite no se supera por condición de carrera.

### 8.6 Fallos y liberación

- Si ambas estrategias fallan: liberar la reserva.
- La liberación es idempotente: bloquear la reserva, marcarla `released` y
  decrementar ambos contadores con `greatest(count - 1, 0)`.
- Si una estrategia tuvo éxito, la reserva queda `consumed`.
- Reservas `reserved` con más de 5 minutos se liberan por cron.
- No se libera cuota por errores de validación ni por límite alcanzado.
- No se libera cuota si una estrategia falló pero la otra completó.

### 8.7 Expiración y respuesta

- Ventana fija UTC: `00:00` a `23:59:59`.
- `expires_at = window_start + 2 días`; el cron limpia lo anterior.
- `429` con:

```json
{
  "error": {
    "code": "RATE_LIMITED",
    "resetAt": "2026-12-03T00:00:00.000Z"
  }
}
```

- Headers: `Retry-After`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`,
  `X-RateLimit-Reset`.
- No revelar si el bloqueo fue por sesión o por IP; eso queda en logs internos.
- Tradeoff aceptado en MVP: la ventana fija permite una ráfaga en el cambio de
  día UTC. Una ventana deslizante queda para post-MVP.

---

## 9. i18n

- `next-intl` con rutas `/[locale]`.
- `localePrefix: 'always'`, `defaultLocale: 'es'`, detección por `Accept-Language`.
- Mensajes en `src/i18n/messages/{es,en}.json`.
- Claves agrupadas por feature: `audit.*`, `report.*`, `history.*`, `common.*`.
- Prohibido hardcodear strings visibles.
- El catálogo de recomendaciones usa `LocalizedText =
Readonly<Record<Locale, string>>`; al añadir un locale, TypeScript obliga a
  completar todos los textos.
- Las categorías viven en un diccionario independiente y la recomendación solo
  guarda `categoryId`.
- La severidad es un enum (`critical`, `high`, `medium`, `low`); impacto y
  esfuerzo son enteros de 1 a 10.
- Cada recomendación incluye `title`, `description`, `fix` y
  `lighthouseAuditIds`.
- Fechas y números con `Intl`.

---

## 10. PDF

- Motor propuesto: `@react-pdf/renderer` en una route handler.
- Contrato `ReportPdfData` generado desde el modelo/repositorio; el componente PDF no consulta la DB directamente.
- Contenido: portada, resumen por categoría, CWV, top 5 recomendaciones y anexo.
- Fuentes locales embebidas; no depender de Google Fonts en runtime.
- `Cache-Control: no-store`.
- Generación bajo demanda; sin almacenamiento en MVP.
- Si la fidelidad visual es insuficiente, evaluar Playwright/Chromium como fallback.

---

## 11. Errores

- `AppError` con `code`, `status`, `message` y `cause` interno.
- El servidor loguea detalle; el cliente recibe un mensaje i18n seguro.
- Mapeo PageSpeed:
  - Timeout → `PAGE_SPEED_TIMEOUT`.
  - 429/5xx → `PAGE_SPEED_UNAVAILABLE`.
  - URL inválida → `INVALID_URL`.
- Nunca exponer stack traces ni mensajes crudos de la API.

---

## 12. Seguridad

### 12.1 SSRF — no negociable

Toda URL proporcionada por el usuario se valida **en servidor** antes de
cualquier petición. La validación del frontend es solo UX.

1. Aceptar únicamente protocolos `http` y `https`.
2. Rechazar credenciales embebidas (`user:pass@host`).
3. Rechazar `localhost`, `.localhost`, loopback, IPv4/IPv6 privadas, link-local,
   CGNAT, multicast, rangos reservados y metadatos cloud (`169.254.169.254`).
4. Resolver DNS y validar **todas** las direcciones A/AAAA antes de conectar.
5. Revalidar cada redirección y limitar el número de saltos (máx. 3).
6. Mitigar DNS rebinding: conectar a la IP validada o revalidar la resolución
   antes de cada intento.
7. Permitir solo puertos 80 y 443.
8. Aplicar timeout de conexión y total, más límite de tamaño de respuesta.
9. Normalizar hostnames para evitar bypasses con IPs decimales/octales/hex,
   IDNA o punto final.
10. Todo fetch server-side a una URL de usuario pasa por un único
    `UrlSafetyService` en `features/audit/infrastructure/services`.
11. PageSpeed API no exime de validar; un futuro Lighthouse directo también
    debe usar el mismo servicio.
12. Loguear rechazos sin exponer detalles internos.

Cobertura mínima del validador:

- `127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`,
  `169.254.0.0/16`, `100.64.0.0/10`, `0.0.0.0/8`, `198.18.0.0/15`.
- `::1`, `fc00::/7`, `fe80::/10`, `::ffff:127.0.0.1` y equivalentes mapeadas.
- Rangos de documentación y benchmarking.
- Redirecciones a esquemas distintos o a hosts no validados.

### 12.2 Reglas generales

- Validación Zod en body, query y params.
- Secretos solo en servidor.
- Headers: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- Reportes públicos con `noindex`.
- Sin HTML de usuario en el PDF.
- Rate limit de dos buckets y presupuesto global.
- IP hasheada con HMAC, sin almacenar PII.
- No confiar en el cliente para límites, ownership ni validación de URLs.
- Retención aplicada a DB, caché, logs, analytics, errores, PDFs y backups.
- `DELETE` de reportes e historial con verificación de ownership.
- `pnpm security:check` obligatorio en local y CI.

### 12.3 Variables de entorno

La validación vive en `src/shared/lib/env` y se divide en dos módulos para que
los secretos nunca entren al bundle de cliente.

| Módulo   | Archivo     | Variables                                                                                                     |
| -------- | ----------- | ------------------------------------------------------------------------------------------------------------- |
| Cliente  | `client.ts` | `NEXT_PUBLIC_SITE_URL`                                                                                        |
| Servidor | `server.ts` | `DATABASE_URL`, `PAGE_SPEED_API_KEY`, `SESSION_SECRET`, `IP_HASH_SECRET`, `TRUSTED_PROXY_HOPS`, `CRON_SECRET` |

- `clientEnv` se calcula al importar y hace fallback a `http://localhost:3000`.
- `parseServerEnv`/`getServerEnv` validan en runtime; no se importan desde
  componentes de cliente.
- `SESSION_SECRET` e `IP_HASH_SECRET` exigen 32 caracteres o más.
- `TRUSTED_PROXY_HOPS` es entero entre 0 y 10.
- `.env.example` es la plantilla pública; los secretos reales nunca se commitean.

---

## 13. Performance y renderizado

Cada página declara su estrategia. No se aplica PPR/streaming por reflejo.

| Página                  | Estrategia                         | Notas                             |
| ----------------------- | ---------------------------------- | --------------------------------- |
| Home                    | Static / prerender                 | Shell y contenido estático        |
| Landing informativa     | Static / prerender                 | Sin datos de sesión               |
| Formulario de auditoría | Static shell + interacción cliente | El formulario es una isla cliente |
| Ejecución de auditoría  | Dinámica                           | Depende de red/API y sesión       |
| Resultado de auditoría  | Dinámica + streaming               | `<Suspense>` por bloque de datos  |
| Historial               | Dinámica según sesión              | Cookie anónima obligatoria        |
| Reporte público         | Dinámica + cache controlado        | `noindex`; invalida al expirar    |

Reglas:

- **PPR** se usa donde aporta: shell estático + huecos dinámicos.
- **Streaming con `<Suspense>`** para datos que dependen de red o base de datos.
- El `fallback` de cada `<Suspense>` es un **skeleton que replica la forma de la UI final**; nunca un spinner de página completa.
- Prohibido bloquear toda la pantalla con un loader; la navegación debe mantenerse usable mientras llegan los datos.
- Server Components por defecto; cliente solo para interacción.
- TanStack Query para cachear reporte e historial en cliente (CSR).
- En SSR, la página llama al repositorio directamente; no hay fetch cliente en el primer render.
- Prohibido persistir payloads de PageSpeed en `localStorage`.
- Llamadas mobile/desktop en paralelo.
- `next/image` con dominios permitidos.
- Fuentes con subset y `display: swap`.
- `maxDuration = 60` en la ruta de creación.

---

## 14. Observabilidad

- Logs estructurados JSON: `requestId`, `route`, `durationMs`, `status`, `errorCode`, `reportId`.
- Nunca loguear payload completo, IP cruda ni `sid`.
- Logs, errores y analytics con retención máxima de 30 días.
- Sentry opcional, con scrubbing de PII.
- Eventos de analytics definidos en `docs/product/mvp-spec.md`, pseudonimizados.

---

## 15. Testing

| Nivel       | Herramienta         | Cobertura                                           |
| ----------- | ------------------- | --------------------------------------------------- |
| Unitario    | Vitest              | URL, repositorios, scores, priorización, rate limit |
| Integración | Vitest + DB de test | Route handlers y persistencia                       |
| E2E         | Playwright          | Auditoría, share, PDF, historial, comparación       |
| A11y        | axe                 | Pantallas principales                               |

---

## 16. CI/CD

GitHub Actions en cada PR:

1. `pnpm install --frozen-lockfile`
2. `pnpm security:check`
3. `pnpm lint`
4. `pnpm typecheck`
5. `pnpm test:run`
6. `pnpm build`

Deploy:

- Preview por PR y producción en `main` (Vercel).
- Migraciones Drizzle en el pipeline.
- Cron de limpieza protegido con `CRON_SECRET`.

---

## 17. Variables de entorno

```bash
PAGE_SPEED_API_KEY=
DATABASE_URL=
SESSION_SECRET=
IP_HASH_SECRET=
TRUSTED_PROXY_HOPS=
NEXT_PUBLIC_SITE_URL=
CRON_SECRET=
```

Post-MVP:

```bash
AUTH_SECRET=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
CRUX_API_KEY=
```

---

## 18. Decisiones abiertas

1. Proveedor de PostgreSQL (Neon propuesto).
2. Plan de hosting que permita 60 s o flujo asíncrono.
3. Motor de PDF definitivo.
4. Modo oscuro en MVP o v1.1.
5. Proveedor de analytics/observabilidad.
6. Tamaño final del catálogo de recomendaciones.

---

## 19. Riesgos técnicos

| Riesgo                       | Mitigación                                     |
| ---------------------------- | ---------------------------------------------- |
| PageSpeed tarda > 60 s       | Timeout, fallback asíncrono, mensaje claro     |
| Límite de función serverless | Plan adecuado o queue                          |
| Coste de API                 | Rate limit, presupuesto global, caché opcional |
| Cold start del PDF           | Generación bajo demanda y fuente local         |
| Historial anónimo limitado   | Cookie + reclamo post-MVP                      |
| Deriva de traducciones       | Catálogo centralizado y tests de claves        |
