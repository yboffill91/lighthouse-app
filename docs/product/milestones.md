# Lighthouse App — Milestones (MVP v1)

| Campo       | Valor                                                         |
| ----------- | ------------------------------------------------------------- |
| Producto    | Lighthouse App                                                |
| Estado      | En curso                                                      |
| Versión     | 1.0                                                           |
| Fecha       | 2026-12-02                                                    |
| Relacionado | `docs/product/mvp-spec.md`, `docs/tech/mvp-technical-spec.md` |

---

## Cómo usar este documento

- `[ ]` pendiente · `[~]` en curso/en revisión · `[x]` hecho.
- Marcar un ítem solo cuando su criterio de salida esté cumplido.
- Mantener el estado del milestone en la tabla resumen.
- Los IDs de requisitos viven en `docs/product/mvp-spec.md`.

---

## Resumen

| ID  | Milestone               | Estado | Criterio de salida                                                  |
| --- | ----------------------- | ------ | ------------------------------------------------------------------- |
| M0  | Producto y diseño       | `[~]`  | Brief, UX, spec, design system, catálogo y specs técnicas aprobadas |
| M1  | Fundaciones             | `[~]`  | Scaffold, tooling, CI, env, i18n y UI base                          |
| M2  | Dominio de auditoría    | `[ ]`  | Cliente, schemas, mapper, recomendaciones y tests                   |
| M3  | Persistencia y API      | `[ ]`  | DB, sesión anónima, endpoints, rate limit y retención               |
| M4  | Flujo de auditoría      | `[ ]`  | Landing, formulario, progreso y reporte privado                     |
| M5  | Share y PDF             | `[ ]`  | Reporte público, share, PDF y expiración                            |
| M6  | Historial y comparación | `[ ]`  | Listado, comparación y empty states                                 |
| M7  | i18n y pulido           | `[ ]`  | Traducciones, a11y, responsive y analytics                          |
| M8  | QA y lanzamiento        | `[ ]`  | E2E, performance, seguridad, docs y deploy                          |

---

## M0 — Producto y diseño

**Objetivo:** cerrar las decisiones de producto, UX y técnica antes de escribir código.

- [~] `M0-01` Product brief creado y en revisión.
- [~] `M0-02` Flujos y wireframes creados y en revisión.
- [~] `M0-03` MVP spec de producto creada y en revisión.
- [~] `M0-04` Design system y reglas de UI creados y en revisión.
- [~] `M0-05` Catálogo inicial de 30 recomendaciones es/en creado y en revisión.
- [~] `M0-06` Arquitectura y modelo de datos documentados.
- [~] `M0-07` Contratos de API documentados.
- [~] `M0-08` Reglas globales de desarrollo documentadas.

**Criterio de salida:** documentos revisados y aprobados; catálogo de recomendaciones completo.

---

## M1 — Fundaciones

**Objetivo:** dejar un proyecto vacío, reproducible y con estándares desde el primer commit.

- [x] `M1-01` Scaffold Next.js 15/16 + TypeScript strict + Tailwind 4 + App Router.
- [~] `M1-02` Estructura `app/` + `features/<feature>/` (components, models, infrastructure, hooks) + `shared/` (ui, components, lib, infra). Estructura base creada; faltan carpetas de features futuras.
- [x] `M1-03` ESLint + Prettier + scripts de lint/format/typecheck.
- [x] `M1-04` CI en GitHub Actions (lint, typecheck, test, build).
- [x] `M1-05` `env` validado con Zod y `.env.example`.
- [ ] `M1-06` i18n con `next-intl`, rutas `/[locale]` y mensajes base.
- [x] `M1-07` Design tokens, fuentes y `globals.css` con el sistema de 3 colores.
- [x] `M1-08` shadcn/ui configurado con `aliases.ui = "@/shared/ui"`.
- [x] `M1-09` `shared/ui` base (Button, Input, Card, Badge, Tabs, Dialog, Skeleton, etc.) sin barriles.
- [ ] `M1-10` `shared/components` base (Header, Footer, Shell) y selector de idioma.
- [x] `M1-11` `Repository` base stateless + cliente `fetch` + helper de errores.
- [ ] `M1-12` Estrategia de renderizado por página y ejemplo con `<Suspense>` + skeleton.
- [x] `M1-13` Test runner configurado (Vitest + Testing Library).
- [x] `M1-14` `DESIGN.md` en la raíz.
- [x] `M1-15` Skills del proyecto en `.opencode/skills/`.
- [x] `M1-16` `AGENTS.md` en la raíz con instrucciones persistentes.
- [x] `M1-17` Guard de CI contra `#hex`, `rgb()`, `hsl()`, `oklch()`, valores arbitrarios y barriles.
- [x] `M1-18` `scripts/security-check.mjs` + `pnpm security:check` (fetch, IP, secretos, HTML, localStorage).
- [x] `M1-19` `security:check` integrado en CI.

**Criterio de salida:** `security:check`, `lint`, `typecheck`, `test` y `build` verdes; app base navegable con tokens, shadcn, repositorio base stateless y estrategia de renderizado declarada.

---

## M2 — Dominio de auditoría

**Objetivo:** encapsular PageSpeed y las recomendaciones sin dependencias de UI.

- [ ] `M2-01` Interfaces de dominio y DTOs (idénticos en el MVP).
- [ ] `M2-02` Normalización y validación de URL.
- [ ] `M2-03` `UrlSafetyService` SSRF: protocolos, IPs privadas, DNS, redirects, puertos, timeout y tamaño.
- [ ] `M2-04` Repositorio PageSpeed (singleton stateless) con timeout, reintentos y errores tipados.
- [ ] `M2-05` Casting de DTO a modelo sin mapper (mapper solo si el DTO diverge).
- [ ] `M2-06` Catálogo de recomendaciones y motor de priorización.
- [ ] `M2-07` Cálculo de scores, CWV y estados.
- [ ] `M2-08` Tests unitarios de repositorios, SSRF, scores, priorización y normalización.

**Criterio de salida:** dominio testeado y sin imports de React/Next/UI; toda URL pasa por el validador SSRF.

---

## M3 — Persistencia y API

**Objetivo:** persistir reportes y exponer una API validada y segura.

- [ ] `M3-01` Schema de DB y migraciones (reports, audits, sessions, rate limits, reservations).
- [ ] `M3-02` Cliente de DB y configuración por entorno.
- [ ] `M3-03` Cookie de sesión anónima firmada (`__Host-lh_session` en producción).
- [ ] `M3-04` `POST /api/reports` con Zod, validación SSRF y ejecución de estrategias.
- [ ] `M3-05` `GET /api/reports/[id]`, `GET /api/history`, `DELETE` de reporte e historial.
- [ ] `M3-06` `getClientIp` con proxies autorizados, parseo seguro y `IP_UNAVAILABLE`.
- [ ] `M3-07` Rate limit de dos buckets (sesión 3/día, IP/IPv6 `/64` 12/día) con operación atómica.
- [ ] `M3-08` Reservas idempotentes y liberación solo si ambas estrategias fallan.
- [ ] `M3-09` Slug público no adivinable.
- [ ] `M3-10` Job de retención: reportes, sesiones, rate limits, reservas y cachés.
- [ ] `M3-11` Envelope de errores consistente.
- [ ] `M3-12` Tests de integración de endpoints, concurrencia y borrado.

**Criterio de salida:** flujo API completo, validado, con rate limit atómico, retención y borrado manual.

---

## M4 — Flujo de auditoría

**Objetivo:** permitir auditar una URL y entender el resultado.

- [ ] `M4-01` Landing static/prerender con hero, input y propuesta de valor.
- [ ] `M4-02` Formulario con validación inline (static shell + isla cliente).
- [ ] `M4-03` Pantalla de progreso con pasos y cancelación.
- [ ] `M4-04` Reporte privado: veredicto, scores y CWV.
- [ ] `M4-05` Prioridades y detalle técnico expandible.
- [ ] `M4-06` Toggle mobile/desktop.
- [ ] `M4-07` Estados de error, reintento y resultado parcial.
- [ ] `M4-08` E2E del flujo de auditoría.
- [ ] `M4-09` Resultado con streaming y skeletons por bloque.

**Criterio de salida:** un visitante completa una auditoría y entiende el resultado.

---

## M5 — Share y PDF

**Objetivo:** compartir el valor del reporte fuera de la app.

- [ ] `M5-01` Reporte público `/r/[slug]` read-only.
- [ ] `M5-02` `ShareDialog` con copiar enlace y email.
- [ ] `M5-03` Generación de PDF server-side.
- [ ] `M5-04` Diálogo/acción de descarga por estrategia.
- [ ] `M5-05` Caducidad y página de enlace expirado.
- [ ] `M5-06` `noindex` en reportes públicos.
- [ ] `M5-07` E2E de share y descarga.

**Criterio de salida:** link y PDF funcionan sin sesión y respetan la expiración.

---

## M6 — Historial y comparación

**Objetivo:** demostrar progreso en el tiempo.

- [ ] `M6-01` Historial de reportes de la sesión.
- [ ] `M6-02` Filtro por dominio.
- [ ] `M6-03` Selección de dos reportes.
- [ ] `M6-04` Comparación con deltas de scores y CWV.
- [ ] `M6-05` Restricción de misma URL y estrategia.
- [ ] `M6-06` Empty states y estados de selección.
- [ ] `M6-07` Acción “Borrar historial” con confirmación y sin rotar sesión.
- [ ] `M6-08` Borrado individual de reporte.
- [ ] `M6-09` E2E de historial, comparación y borrado.

**Criterio de salida:** el usuario ve su historial y compara dos reportes.

---

## M7 — i18n y pulido

**Objetivo:** producto consistente, accesible y medible.

- [ ] `M7-01` Diccionarios es/en completos.
- [ ] `M7-02` Catálogo de recomendaciones traducido.
- [ ] `M7-03` Revisión de accesibilidad AA.
- [ ] `M7-04` Responsive móvil/tablet/desktop.
- [ ] `M7-05` Analytics de eventos del MVP.
- [ ] `M7-06` Revisión de copy y tone of voice.
- [ ] `M7-07` Revisión de estados de carga y vacío.

**Criterio de salida:** experiencia completa en ambos idiomas y sin barreras de a11y.

---

## M8 — QA y lanzamiento

**Objetivo:** salir a producción con confianza.

- [ ] `M8-01` E2E del flujo principal en CI.
- [ ] `M8-02` Performance de la app (Lighthouse > 90).
- [ ] `M8-03` Revisión de seguridad (secretos, SSRF, rate limit atómico, retención, ownership, headers).
- [ ] `M8-04` `pnpm security:check` y `pnpm audit --prod` sin hallazgos críticos.
- [ ] `M8-05` Documentación actualizada.
- [ ] `M8-06` Variables de entorno de producción.
- [ ] `M8-07` Migraciones aplicadas.
- [ ] `M8-08` Deploy y smoke test.
- [ ] `M8-09` Plan de rollback.

**Criterio de salida:** MVP desplegado, monitoreado y con rollback disponible.
