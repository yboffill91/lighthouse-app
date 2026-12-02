---
name: Architecture
description:
  Use when adding data access, repositories, models, DTOs, hooks, API calls, or
  server/client data flow in Lighthouse App. Enforces the three-layer
  UI → infrastructure → model architecture, feature-owned UI, repository
  singletons, stateless data access, and per-page rendering strategies.
---

# Architecture Policy

Lighthouse App usa **screaming architecture por feature** con **tres capas**:

```txt
UI → Infrastructure → Model
```

## Fuentes de verdad

1. `AGENTS.md` en la raíz.
2. `docs/tech/mvp-technical-spec.md` para arquitectura, API, datos y SSRF.
3. `docs/engineering/development-rules.md` para reglas y anti-patrones.
4. `src/shared/infrastructure` para la implementación base.

## Estructura

```txt
src/
├─ app/            routing delgado y composición
├─ features/
│  ├─ <feature>/
│  │  ├─ components/      UI propia de la feature
│  │  ├─ models/          interfaces de dominio y DTOs
│  │  ├─ infrastructure/  repositories y services
│  │  └─ hooks/           TanStack Query (CSR)
└─ shared/
   ├─ ui/                 primitivas shadcn
   ├─ components/         compuestos reutilizables
   ├─ hooks/
   ├─ lib/
   ├─ config/
   └─ infrastructure/     Repository base + FetchClient
```

## Reglas de dependencia

```txt
app → features/* + shared/*
features/*/components → features/*/hooks + shared/ui + shared/components + shared/lib
features/*/infrastructure → features/*/models + shared/infrastructure + shared/lib
features/*/hooks → features/*/infrastructure + features/*/models
shared/* → nada de features
```

1. `app/` solo enruta y compone. Sin lógica de negocio.
2. Cada feature puede tener `components/` para UI que solo ella usa.
3. **`shared` nunca importa `features`.** Las features sí consumen `shared`.
4. Ninguna feature importa internals de otra.
5. La UI propia se compone de primitivas y compuestos de `shared`.
6. Si un componente de dominio lo usan 2+ features, se promueve a
   `shared/components`.
7. El flujo es unidireccional: UI → Infra → Model.

## Sin barriles

- Prohibido `index.ts` como barril en `shared/ui`, `shared/components`,
  `shared/lib` o en features.
- Prohibido `export * from ...`.
- Imports directos y explícitos.
- Motivo: evitar cargar código no usado y facilitar lazy loading.

## Repositorios stateless

1. Todo repositorio extiende `Repository` de
   `@/shared/infrastructure/base/repository`.
2. Cada repositorio se exporta como **singleton**.
3. El singleton solo guarda dependencias compartidas y seguras:
   `FetchClient`, configuración estática, reloj.
4. **Nunca** guarda sesión, cookies, headers, locale, usuario ni datos de una
   request.
5. Las dependencias request-scoped se inyectan desde el punto de composición
   mediante un contexto explícito:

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

6. Modelos y DTOs son **interfaces**. En el MVP son idénticos.
7. Castea el DTO al modelo. Sin mapper salvo que el DTO diverja.
8. Sin estado mutable y sin cache de requests en el repositorio.
9. No instancies repositorios en hooks ni componentes.

## Consumo desde UI

- **CSR:** hook de TanStack Query que llama al repositorio.
- **SSR:** Server Component que llama al repositorio directamente.
- **Prohibido:** `fetch` directo en componentes.
- **Prohibido:** `useEffect` para datos resolubles en servidor o con Query.
- **Prohibido:** persistir payloads de PageSpeed en `localStorage`.

## Renderizado por página

| Página                  | Estrategia                         |
| ----------------------- | ---------------------------------- |
| Home                    | Static / prerender                 |
| Landing informativa     | Static / prerender                 |
| Formulario de auditoría | Static shell + interacción cliente |
| Ejecución de auditoría  | Dinámica                           |
| Resultado de auditoría  | Dinámica + streaming               |
| Historial               | Dinámica según sesión              |
| Reporte público         | Dinámica + cache controlado        |

- No aplicar PPR/streaming por reflejo.
- `<Suspense>` con skeleton que replica la UI final.
- Prohibido el loader de página completa.

## SSRF

Toda URL de usuario se valida en servidor. No implementes fetch server-side sin
pasar por `UrlSafetyService`. Revisa la sección SSRF de `AGENTS.md` y de
`docs/tech/mvp-technical-spec.md`.

## Rate limiting y retención

- Rate limit de **dos buckets** (sesión 3/día, IP/IPv6 `/64` 12/día). Se rechaza
  si cualquiera se agota. Nunca `hash(sesión + IP)`.
- IP solo desde proxies autorizados vía `getClientIp`; nunca parsear
  `X-Forwarded-For` en endpoints.
- Contadores en PostgreSQL con operación atómica y reservas idempotentes. Sin
  contadores en memoria.
- Reportes, auditorías y sesiones: 30 días. Rate limits: 2 días. Reservas: 1 día.
- No persistir payload crudo de PageSpeed.
- Todo mecanismo de persistencia nuevo define retención y limpieza.
- `DELETE` de reporte e historial con ownership por `sid`; no rotar el `sid`.
- `pnpm security:check` es obligatorio.

## Antes de implementar

1. Busca si ya existe el modelo, repositorio, servicio, hook o componente.
2. Respeta los límites de la feature.
3. Si dos features necesitan lo mismo, promuévelo a `shared` con una API
   explícita.
4. Actualiza `docs/tech/mvp-technical-spec.md` si cambia un contrato.
