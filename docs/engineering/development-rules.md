# Lighthouse App — Reglas de Desarrollo

| Campo       | Valor                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------- |
| Producto    | Lighthouse App                                                                              |
| Estado      | Borrador para revisión                                                                      |
| Versión     | 3.0                                                                                         |
| Fecha       | 2026-12-02                                                                                  |
| Relacionado | `AGENTS.md`, `docs/tech/mvp-technical-spec.md`, `docs/design/design-system.md`, `DESIGN.md` |

---

## 1. Arquitectura y capas

La app sigue **screaming architecture por feature** y se organiza en **tres capas**:

| Capa               | Responsabilidad                                       | Ubicación                                                         |
| ------------------ | ----------------------------------------------------- | ----------------------------------------------------------------- |
| **Model**          | Interfaces de dominio y DTOs                          | `features/*/models`                                               |
| **Infrastructure** | Repositorios y servicios que obtienen datos           | `features/*/infrastructure`, `shared/infrastructure`              |
| **UI**             | Componentes propios, compartidos, hooks y composición | `features/*/components`, `shared/ui`, `shared/components`, `app/` |

```txt
src/
├─ app/            # routing delgado y composición
├─ features/
│  ├─ audit/
│  │  ├─ components/      # UI propia de audit
│  │  ├─ models/
│  │  ├─ infrastructure/
│  │  └─ hooks/
│  ├─ report/
│  └─ history/
└─ shared/
   ├─ ui/                 # primitivas
   ├─ components/         # compuestos reutilizables
   ├─ hooks/
   ├─ lib/
   ├─ config/
   └─ infrastructure/
```

### Reglas de dependencia

```txt
app → features/* + shared/*
features/*/components → features/*/hooks + shared/ui + shared/components + shared/lib
features/*/infrastructure → features/*/models + shared/infrastructure + shared/lib
features/*/hooks → features/*/infrastructure + features/*/models
shared/* → nada de features
```

1. **`app/` solo enruta y compone.** No contiene lógica de negocio.
2. **Cada feature puede tener `components/`** para UI que solo ella usa.
3. **`shared` nunca importa `features`.** Las features sí consumen `shared`.
4. **Ninguna feature importa internals de otra.** Si hay dependencia, se promueve a `shared`.
5. **La UI de una feature se compone de `shared`.** Ejemplo: `ReportProgress` y `AuditProgress` usan el mismo `shared/ui/progress`, pero viven en su feature.
6. **Si un componente de dominio lo usan 2+ features**, se promueve a `shared/components`.
7. **La orquestación entre features ocurre en `app/`.**
8. **El flujo va en un solo sentido:** UI → infraestructura → modelo.

---

## 2. Sin archivos barril

- **Prohibido** `index.ts` como barril en `shared/ui`, `shared/components`, `shared/lib` o en features.
- **Prohibido** `export * from ...`.
- Usa imports directos y explícitos por ruta.
- Motivo: evitar cargar código que la ruta no necesita y facilitar lazy loading.
- No existe una “API pública de feature” vía barrel. Se importa el archivo concreto.

---

## 3. Patrón repository stateless

1. **Todo repositorio extiende `Repository`** de `shared/infrastructure/base/repository.ts`.
2. **Cada repositorio se exporta como singleton.**
3. **El singleton solo guarda dependencias compartidas y seguras:** `FetchClient`, configuración estática, reloj.
4. **Nunca guarda sesión, cookies, headers, locale, usuario ni datos de una request.**
5. **Las dependencias request-scoped se inyectan desde el punto de composición** (route handler, Server Component o hook) mediante un contexto explícito.
6. **Sin estado mutable y sin cache de peticiones** en el repositorio; el cache vive en TanStack Query o en la capa HTTP.
7. **Los métodos usan `fetch`** a través del cliente común.
8. **Cada método devuelve un objeto casteado a su modelo**, sin mapper en el MVP:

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

9. **Modelos y DTOs son interfaces.** En el MVP son idénticos.
10. **Si un DTO diverge del modelo**, el mapper vive dentro del método del repositorio, nunca en la UI.
11. **Los repositorios no dependen de React ni de Next.**
12. **La UI no llama `fetch` directamente.** Usa un hook de TanStack Query (CSR) o el repositorio desde un Server Component (SSR).

---

## 4. Consumo de datos desde UI

### CSR

```ts
// features/report/hooks/use-report.ts
export function useReport(id: string) {
  return useQuery({
    queryKey: ["report", id],
    queryFn: () => reportRepository.getById(id),
  });
}
```

### SSR

```tsx
// app/[locale]/r/[slug]/page.tsx
export default async function PublicReportPage({ params }) {
  const report = await reportRepository.getBySlug(params.slug);
  return <ReportView report={report} />;
}
```

Reglas:

1. **Server Components por defecto.** `"use client"` solo en islas interactivas.
2. **No hacer fetch desde componentes de cliente.** Usar hooks.
3. **No usar `useEffect` para datos** que pueden resolverse en el servidor o con TanStack Query.
4. **No duplicar llamadas.** Una operación, un hook.
5. **Toda mutación invalida** las queries afectadas.
6. **No crear un componente de cliente que envuelva media app.**
7. **Prohibido persistir payloads de PageSpeed** en `localStorage`.
8. **Las cookies de sesión son `HttpOnly`**; el cliente nunca las lee.

---

## 5. Estrategia de renderizado

| Página                  | Estrategia                         |
| ----------------------- | ---------------------------------- |
| Home                    | Static / prerender                 |
| Landing informativa     | Static / prerender                 |
| Formulario de auditoría | Static shell + interacción cliente |
| Ejecución de auditoría  | Dinámica                           |
| Resultado de auditoría  | Dinámica + streaming               |
| Historial               | Dinámica según sesión              |
| Reporte público         | Dinámica + cache controlado        |

Reglas:

1. **No aplicar PPR/streaming por reflejo.** Cada página declara su estrategia.
2. **Streaming con `<Suspense>`** para datos de red o base de datos.
3. **El `fallback` es un skeleton con la forma del contenido final**, no un spinner genérico.
4. **Prohibido el loader de página completa.** La navegación y el shell permanecen visibles.
5. **Cada pantalla define sus estados:** cargando (skeleton), vacío, error y éxito.
6. **Errores con `error.tsx` por segmento** cuando aporte contexto.
7. **No usar `loading.tsx` como componente con props.**
8. **No dejar la pantalla en blanco** mientras un provider monta.

---

## 6. Nombres y archivos

| Tipo             | Convención                  | Ejemplo                         |
| ---------------- | --------------------------- | ------------------------------- |
| Feature          | singular, kebab-case        | `audit`, `report`, `history`    |
| Componente React | PascalCase `.tsx`           | `RecommendationCard.tsx`        |
| Hook             | camelCase con `use`         | `useAuditReport.ts`             |
| Repositorio      | kebab-case `.repository.ts` | `report.repository.ts`          |
| Servicio         | kebab-case `.service.ts`    | `audit.service.ts`              |
| Modelo           | kebab-case `.model.ts`      | `report.model.ts`               |
| DTO              | kebab-case `.dto.ts`        | `report.dto.ts`                 |
| Cliente HTTP     | kebab-case `.ts`            | `fetch-client.ts`               |
| Constantes       | camelCase o SCREAMING_SNAKE | `SEVERITY_ORDER`                |
| Route handler    | `route.ts`                  | `app/api/reports/route.ts`      |
| Página           | `page.tsx`                  | `app/[locale]/history/page.tsx` |

Reglas:

- Prohibidos typos históricos: `athoms`, `DinamycBreadcumb`, `Catefory`, `Sidevar`.
- No usar puntos en nombres de archivo (`Dashboard.Layout.tsx` ❌).
- Un componente por archivo; export nombrado (excepto páginas y layouts de Next).
- **Sin barriles `index.ts`.** Imports directos.

---

## 7. TypeScript

- `strict: true` y `noUncheckedIndexedAccess` cuando sea viable.
- **Prohibido `any`.** Usar `unknown` y estrechar.
- Importar tipos con `import type`.
- **Modelos y DTOs son interfaces** (`interface`), no `type`, para permitir extensión.
- No usar `as` para silenciar errores; el único `as` permitido es el casteo DTO→Modelo documentado en el repositorio.
- No usar non-null assertions (`!`) sin justificación.
- Los tipos de dominio no dependen de librerías externas (`googleapis`, Drizzle, React).
- Los tipos de la API viven en `features/*/models` y son DTOs.

---

## 8. Validación y errores

1. **Toda entrada externa se valida con Zod** en el borde del servidor: body, query, params, cookies y env. Los modelos de dominio siguen siendo interfaces.
2. **Un error tipado** (`AppError`) con código, status y mensaje seguro.
3. **El servidor loguea el detalle; el cliente recibe un mensaje i18n.**
4. **No exponer stack traces, SQL ni respuestas crudas de terceros.**
5. **Los fallos de una estrategia no rompen todo el reporte.** Resultado parcial explícito.
6. **Los errores de formulario se muestran inline**, no en toast.
7. **No usar `try/catch` vacío.** Si se captura, se maneja o se relanza.
8. **No usar mensajes genéricos** tipo “Something went wrong” sin acción.

---

## 9. UI y estilos

1. **Los tokens de `src/app/globals.css` son la única fuente de verdad.**
2. **Respetar 60% neutral / 30% primary / 10% accent.**
3. **Prohibido `#hex`, `rgb()`, `hsl()` y `oklch()`** en componentes.
4. **Prohibidos valores arbitrarios de Tailwind** para color, espaciado, radios, sombras o tipografía: `bg-[#...]`, `text-[rgb(...)]`, `p-[13px]`, `rounded-[7px]`, `shadow-[...]`, `text-[15px]`.
5. **Excepciones solo justificadas y documentadas.**
6. **Prohibido interpolar clases Tailwind**: `text-${color}`, `col-span-${n}`.
7. **Usar `cn`** para combinar clases.
8. **Variantes con `cva`**, no condicionales gigantes.
9. **Un CTA primario por vista.**
10. **Todo estado asíncrono tiene loading, success y error.**
11. **Toda lista tiene empty state.**
12. **Severidad = color + icono + texto.**
13. **Touch targets ≥ 44 px; inputs de 16 px en móvil.**
14. **No crear componentes de UI dentro de `app/`.**

---

## 10. Política de reutilización

Antes de escribir cualquier implementación nueva:

1. **Buscar si ya existe** en `shared/ui`, `shared/components`, `shared/lib`, `features/*` o dependencias.
2. **Diseñar las partes del componente** (estructura, props, estados, variantes) antes de codificarlo.
3. **Intentar componer con lo existente.** Solo si no alcanza, crear algo nuevo.
4. **Un componente propio de una feature nace en `features/<feature>/components`.**
5. **Una primitiva genérica nace en `shared/ui`.**
6. **Un compuesto reutilizable nace en `shared/components`.**
7. **Regla de tres:** si solo hay un uso, no abstraigas. Si hay dos usos similares pero no idénticos, evalúa antes de unificar.
8. **No duplicar lógica de negocio** (scores, priorización, formato) entre componentes; va a `infrastructure/services` o `shared/lib`.
9. **No crear wrappers** que solo renombran props sin aportar valor.
10. **Si un componente supera ~150 líneas o mezcla datos + layout + interacción, se divide.**

---

## 11. Seguridad de URLs y SSRF

Regla **no negociable**. Toda URL de usuario se valida en servidor antes de
cualquier petición.

1. Solo `http` y `https`.
2. Rechazar credenciales embebidas.
3. Rechazar `localhost`, `.localhost`, loopback, IPv4/IPv6 privadas, link-local, CGNAT, multicast, rangos reservados y `169.254.169.254`.
4. Resolver DNS y validar todas las A/AAAA.
5. Revalidar cada redirección y limitar saltos (máx. 3).
6. Mitigar DNS rebinding conectando a la IP validada o revalidando.
7. Solo puertos 80 y 443.
8. Timeout de conexión y total, más límite de tamaño de respuesta.
9. Normalizar hostnames para evitar bypasses con IPs decimales/octales/hex, IDNA o punto final.
10. Todo fetch server-side a URL de usuario pasa por un único `UrlSafetyService`.
11. PageSpeed API no exime de validar; un futuro Lighthouse directo también debe usarlo.
12. No confiar en validación del frontend.
13. Loguear rechazos sin exponer detalles internos.

---

## 11.1 Rate limiting anónimo

1. **Dos buckets independientes:** sesión **3/día** e IP/IPv6 `/64` **12/día**.
   Se rechaza si cualquiera se agota. Nunca `hash(sesión + IP)`.
2. **Sesión:** cookie `__Host-lh_session` en producción, `HttpOnly`, `Secure`,
   `SameSite=Lax`, JWT firmado con `SESSION_SECRET` y `{ sid }`.
3. **IP confiable:** solo de proxies autorizados. Centralizar en `getClientIp`
   (`shared/infrastructure/security/client-ip.ts`). Nunca parsear
   `X-Forwarded-For` en endpoints.
4. **IP anonimizada:** `HMAC-SHA256(IP_HASH_SECRET, ipNormalizada)`. Nunca
   guardar la IP cruda. IPv6 por `/64`.
5. **Almacenamiento:** PostgreSQL `rate_limits` y `rate_limit_reservations`.
   Prohibidos contadores en memoria.
6. **Atomicidad:** transacción con orden sesión → IP;
   `INSERT ... ON CONFLICT ... DO UPDATE ... WHERE count < limit RETURNING`.
   Sin fila = límite. Si falla un bucket, `ROLLBACK`.
7. **Reservas idempotentes:** liberar solo si ambas estrategias fallan. Si una
   tuvo éxito, `consumed`. Reservas viejas (> 5 min) se liberan por cron.
8. **Concurrencia:** el lock de fila evita superar el límite. La segunda
   solicitud simultánea reevalúa y recibe `429`.
9. **Ventana:** día UTC fijo. Respuesta `429` con `resetAt`, `Retry-After` y
   `X-RateLimit-*`.
10. **No confiar en el cliente** para sesión, IP ni límites.

---

## 11.2 Retención y borrado

1. Reportes, auditorías, URLs e historial: **30 días**.
2. Sesiones anónimas: **30 días** desde última actividad.
3. Rate limits: **2 días**; reservas: **1 día**.
4. Payload crudo de PageSpeed: **no se persiste** en el MVP.
5. Logs, analytics y errores: máximo **30 días**, sin PII.
6. PDFs bajo demanda, sin almacenamiento. Caché con TTL ≤ expiración.
7. Backups: máximo **35 días**, cifrados.
8. Toda consulta filtra `expires_at > now()`.
9. Cron diario idempotente para reportes, sesiones, rate limits, reservas y
   cachés.
10. `DELETE /api/reports/[id]` y `DELETE /api/history` con ownership por `sid`,
    hard delete, invalidación de slug/caché y `204`.
11. Borrar historial **no** rota el `sid` ni reinicia rate limits.
12. Reporte expirado → `410`; borrado → `404`.
13. Todo mecanismo nuevo de persistencia define retención y limpieza antes de
    aprobarse.

---

## 12. Testing

| Nivel       | Qué se prueba                                                                               |
| ----------- | ------------------------------------------------------------------------------------------- |
| Unitario    | Normalización de URL, SSRF, scores, priorización, repositorios (fetch mockeado), rate limit |
| Integración | Route handlers, persistencia, sesión y errores                                              |
| E2E         | Auditoría, reporte, share, PDF, historial, comparación                                      |
| A11y        | axe en pantallas principales                                                                |

Reglas:

- Los tests viven junto al código (`*.test.ts`) o en `__tests__`.
- Un bug corregido lleva su test de regresión.
- No testear detalles de implementación; testear comportamiento.
- Los tests no dependen de la red real: PageSpeed y `fetch` se mockean.
- CI debe correr `security:check`, lint, typecheck, tests y build.

---

## 13. Git y PR

### Ramas

- `feat/<descripcion>`
- `fix/<descripcion>`
- `docs/<descripcion>`
- `chore/<descripcion>`

### Commits

Conventional Commits:

```txt
feat(audit): add page speed repository
fix(report): handle zero score
docs(product): add mvp spec
chore(ci): add typecheck step
```

### PR

- Título claro y descripción con contexto.
- Capturas para cambios de UI.
- Checklist de PR completo.
- Sin código comentado ni `console.log`.
- Sin secretos ni `.env` reales.
- Un PR debe poder revisarse en menos de 30 minutos; si no, dividir.

---

## 14. Seguridad general

1. **Secretos solo en servidor.** Nada de `NEXT_PUBLIC_` para claves.
2. **Validar URLs** con el servicio SSRF, no solo en el frontend.
3. **Rate limit** de dos buckets, IP confiable y operación atómica.
4. **IP hasheada con HMAC**, sin PII en logs.
5. **Reportes públicos `noindex`.**
6. **Headers de seguridad** en `next.config`.
7. **No HTML de usuario en PDF.**
8. **No confiar en el cliente** para límites ni ownership.
9. **Verificar ownership** de reportes por sesión.
10. **Mensajes de error seguros**; detalle solo en logs.
11. **Retención aplicada a toda persistencia**, incluida caché y backups.
12. **`pnpm security:check` obligatorio**; no se desactiva para avanzar.
13. Toda excepción se justifica en el PR con allowlist mínima.

### Qué detecta `security:check`

- `fetch(` fuera de infraestructura.
- `x-forwarded-for` fuera de `getClientIp`.
- Colores fuera de tokens o valores arbitrarios de Tailwind.
- Barriles `index.ts` y `export *`.
- `dangerouslySetInnerHTML` sin justificar.
- `NEXT_PUBLIC_*` con nombres de secretos.
- Payloads de PageSpeed en `localStorage` o en DB.

El check automático no reemplaza la revisión de SSRF, atomicidad, retención,
ownership, headers ni dependencias (`pnpm audit --prod`).

---

## 15. Performance

1. Cada página declara su estrategia de renderizado.
2. PPR + streaming donde aporte; no por reflejo.
3. Mínimo JavaScript en cliente.
4. `next/image` con dominios permitidos y tamaños correctos.
5. Fuentes con subset y `display: swap`.
6. Llamadas PageSpeed mobile/desktop en paralelo.
7. No cargar librerías pesadas en el cliente (PDF, Google APIs).
8. Evitar barriles que arrastren código no usado.
9. Medir con Lighthouse antes de cerrar cada milestone.
10. Cachear en cliente con TanStack Query, no en `localStorage`.

---

## 16. i18n

1. **Prohibido hardcodear strings visibles.**
2. Claves por feature: `audit.*`, `report.*`, `history.*`, `common.*`.
3. Todo texto nuevo entra en `es` y `en` en el mismo PR.
4. Fechas/números con `Intl`.
5. El catálogo de recomendaciones se traduce en origen, no en runtime.
6. El catálogo usa `LocalizedText = Readonly<Record<Locale, string>>`; los IDs,
   categoría, severidad, impacto y esfuerzo no se traducen.
7. Severidad es un enum; impacto y esfuerzo son enteros de 1 a 10.
8. No concatenar frases; usar interpolación de `next-intl`.
9. El locale se conserva en navegación y reportes compartidos.

---

## 17. Accesibilidad

1. HTML semántico y landmarks.
2. Un `h1` por pantalla.
3. Navegación completa por teclado.
4. Foco visible.
5. `aria-label` en iconos interactivos.
6. `aria-invalid` y errores asociados a inputs.
7. Contraste AA.
8. `prefers-reduced-motion`.
9. No depender del color.
10. Probar con zoom 200%.

---

## 18. Documentación

- Toda decisión relevante se documenta en `docs/`.
- Los cambios de API actualizan `mvp-technical-spec.md`.
- Los cambios de UI actualizan `design-system.md` o `ux-flows.md`.
- Los milestones se actualizan al cerrar cada ítem.
- No documentar lo obvio; documentar el **por qué**.

---

## 19. Checklist de PR

- [ ] Respeta las tres capas y el flujo UI → Infra → Model.
- [ ] `shared` no importa features.
- [ ] La UI propia vive en `features/<feature>/components`.
- [ ] Sin archivos barril ni `export *`.
- [ ] El repositorio es singleton y stateless.
- [ ] Sin estado request-scoped en el repositorio.
- [ ] Sin `fetch` directo en componentes.
- [ ] Sin `any`, sin `as` injustificado.
- [ ] Validación Zod en entradas del servidor.
- [ ] Validación SSRF para toda URL de usuario.
- [ ] Rate limit con dos buckets, IP confiable y operación atómica.
- [ ] Reservas idempotentes y liberación correcta.
- [ ] Retención definida para toda persistencia nueva.
- [ ] Borrado manual con ownership por `sid` y sin resetear cuota.
- [ ] `pnpm security:check` pasa.
- [ ] Errores tipados y mensajes i18n.
- [ ] Estrategia de renderizado declarada por página.
- [ ] Estados loading/empty/error; sin loader de página completa.
- [ ] Skeleton con la forma del contenido final.
- [ ] Solo tokens; sin hex, rgb, hsl, oklch ni valores arbitrarios.
- [ ] Proporción 60/30/10.
- [ ] Responsive y accesible.
- [ ] Textos es/en.
- [ ] Tests del cambio.
- [ ] Sin `console.log`, código muerto ni secretos.
- [ ] Se verificó que no existía una implementación reutilizable.
- [ ] Documentación actualizada.

---

## 20. Anti-patrones prohibidos

| Anti-patrón                                         | Por qué                                         |
| --------------------------------------------------- | ----------------------------------------------- |
| `text-${color}` / `col-span-${n}`                   | Tailwind no genera clases dinámicas             |
| `bg-[#...]` / `text-[rgb(...)]`                     | Rompe los tokens y el sistema de color          |
| `p-[13px]` / `rounded-[7px]`                        | Rompe la escala del design system               |
| `index.ts` barril / `export *`                      | Carga código no usado y rompe lazy loading      |
| `shared` importando `features`                      | Invierte la dirección de dependencias           |
| Repositorio con estado de request                   | Fugas de sesión y datos entre usuarios          |
| Instanciar repositorios en hooks                    | Rompe el singleton y duplica estado             |
| `fetch` directo en componentes                      | Salta la capa de infraestructura                |
| Parsear `X-Forwarded-For` en endpoints              | Permite falsificar la IP y evadir el rate limit |
| Rate limit en memoria o `hash(sesión+IP)`           | Se reinicia al escalar o rotar un identificador |
| Contador con read-modify-write                      | Condición de carrera; se supera el límite       |
| Rotar `sid` al borrar historial                     | Reinicia la cuota y abre bypass                 |
| Persistencia sin retención                          | Datos personales más tiempo del declarado       |
| Validar URLs solo en el frontend                    | SSRF y acceso a redes internas                  |
| `audit.score && ...`                                | `0` es un score válido                          |
| Componentes de 200+ líneas                          | Mezclan datos, layout e interacción             |
| Duplicar `StatsBadge` en dos archivos               | Deriva y bugs                                   |
| Persistir el payload completo de PageSpeed          | Peso y datos rancios                            |
| `alert('Change Plan Logics')`                       | Placeholder en producción                       |
| `try/catch` que oculta errores                      | Fallos silenciosos                              |
| Tipos de dominio importados desde UI                | Acoplamiento de capas                           |
| Rutas API duplicadas (`chrux` copia de `pagespeed`) | Mantenimiento y errores                         |
| `useEffect` con AbortController no usado            | Fugas y dobles fetch                            |
| `loading.tsx` usado como componente con props       | Ambigüedad de responsabilidad                   |
| Provider que devuelve `null` hasta montar           | Pantalla en blanco                              |
| Spinner de página completa                          | Bloquea la UI y rompe la estrategia por página  |
| `import { pagespeedonline_v5 }` como valor          | Dependencia pesada innecesaria                  |
