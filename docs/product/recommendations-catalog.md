# Catálogo de recomendaciones

| Campo            | Valor                                                                 |
| ---------------- | --------------------------------------------------------------------- |
| Producto         | Lighthouse App                                                        |
| Estado           | Catálogo inicial en revisión                                          |
| Versión          | 1.0.0                                                                 |
| Fecha            | 2026-12-10                                                            |
| Fuente de verdad | `src/features/audit/infrastructure/catalog/recommendation.catalog.ts` |

El catálogo traduce hallazgos técnicos en acciones claras. La fuente de verdad es
el catálogo tipado; este documento resume su inventario para revisión de producto.

## Modelo

```ts
type LocalizedText = Readonly<Record<Locale, string>>;

interface Recommendation {
  id: string;
  categoryId: "performance" | "seo" | "best-practices";
  severity: "critical" | "high" | "medium" | "low";
  impact: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  effort: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  title: LocalizedText;
  description: LocalizedText;
  fix: LocalizedText;
  lighthouseAuditIds: string[];
}
```

- `id` es un slug estable y no traducido.
- `categoryId` apunta al diccionario de categorías.
- `severity` es un enum para UI, orden y badges.
- `impact`: 1 insignificante, 10 crítico.
- `effort`: 1 cambio rápido, 10 proyecto grande.
- `title`, `description` y `fix` existen en `es` y `en`.
- `lighthouseAuditIds` conecta la recomendación con PageSpeed.
- La prioridad se calcula como `impact / max(effort, 1)` y luego se ordena por
  severidad.

## Categorías

| ID               | Español          | English        |
| ---------------- | ---------------- | -------------- |
| `performance`    | Rendimiento      | Performance    |
| `seo`            | SEO              | SEO            |
| `best-practices` | Buenas prácticas | Best Practices |

## Inventario

### Rendimiento

| ID                                    | Severidad | Impacto | Esfuerzo | Auditorías Lighthouse                                                        |
| ------------------------------------- | --------- | ------- | -------- | ---------------------------------------------------------------------------- |
| `optimize-lcp-image`                  | critical  | 10      | 4        | `largest-contentful-paint`, `prioritize-lcp-image`, `uses-responsive-images` |
| `preload-critical-fonts`              | high      | 7       | 3        | `font-display`, `preload-fonts`, `font-size`                                 |
| `remove-unused-javascript`            | high      | 8       | 6        | `unused-javascript`, `unused-css-rules`                                      |
| `eliminate-render-blocking-resources` | high      | 8       | 5        | `render-blocking-resources`, `render-blocking-insight`                       |
| `enable-text-compression`             | high      | 7       | 2        | `uses-text-compression`                                                      |
| `serve-modern-image-formats`          | medium    | 6       | 4        | `modern-image-formats`, `uses-optimized-images`                              |
| `reserve-image-space`                 | medium    | 6       | 2        | `unsized-images`, `cumulative-layout-shift`                                  |
| `improve-server-response-time`        | high      | 8       | 5        | `server-response-time`, `time-to-first-byte`                                 |
| `leverage-browser-caching`            | medium    | 5       | 2        | `uses-long-cache-ttl`                                                        |
| `minify-css-and-javascript`           | low       | 4       | 2        | `unminified-css`, `unminified-javascript`                                    |
| `reduce-page-weight`                  | medium    | 6       | 5        | `total-byte-weight`, `enormous-payloads`                                     |
| `reduce-main-thread-work`             | high      | 8       | 7        | `mainthread-work-breakdown`, `long-tasks`, `bootup-time`                     |

### SEO

| ID                          | Severidad | Impacto | Esfuerzo | Auditorías Lighthouse |
| --------------------------- | --------- | ------- | -------- | --------------------- |
| `add-document-title`        | critical  | 10      | 1        | `document-title`      |
| `write-meta-description`    | high      | 8       | 1        | `meta-description`    |
| `use-crawlable-links`       | high      | 7       | 3        | `crawlable-anchors`   |
| `implement-hreflang`        | medium    | 6       | 4        | `hreflang`            |
| `set-canonical-url`         | high      | 7       | 2        | `canonical`           |
| `fix-robots-txt`            | high      | 7       | 2        | `robots-txt`          |
| `validate-structured-data`  | medium    | 5       | 3        | `structured-data`     |
| `use-descriptive-link-text` | low       | 4       | 2        | `link-text`           |
| `configure-mobile-viewport` | high      | 8       | 1        | `viewport`            |
| `ensure-page-is-indexable`  | critical  | 10      | 2        | `is-crawlable`        |

### Buenas prácticas

| ID                              | Severidad | Impacto | Esfuerzo | Auditorías Lighthouse                           |
| ------------------------------- | --------- | ------- | -------- | ----------------------------------------------- |
| `serve-over-https`              | critical  | 10      | 3        | `is-on-https`                                   |
| `remove-mixed-content`          | high      | 9       | 4        | `mixed-content`                                 |
| `adopt-content-security-policy` | medium    | 6       | 6        | `csp-xss`                                       |
| `replace-deprecated-apis`       | medium    | 5       | 4        | `deprecations`                                  |
| `fix-image-aspect-ratio`        | medium    | 5       | 2        | `image-aspect-ratio`                            |
| `resolve-console-errors`        | medium    | 6       | 3        | `errors-in-console`                             |
| `secure-external-links`         | low       | 3       | 1        | `external-anchors-use-rel-noopener`             |
| `defer-permission-requests`     | low       | 3       | 2        | `geolocation-on-start`, `notification-on-start` |

## Reglas de mantenimiento

1. Todo nuevo idioma se añade en `siteConfig.locales` y se completa en cada
   `LocalizedText`.
2. Los IDs no cambian una vez publicados.
3. Una recomendación debe responder qué pasa, qué significa y qué hacer.
4. Los valores de impacto y esfuerzo usan la escala 1–10 con los anclajes del
   modelo.
5. Toda recomendación debe mapear al menos una auditoría de Lighthouse.
6. Los cambios de catálogo requieren actualizar `RECOMMENDATION_CATALOG_VERSION`.
