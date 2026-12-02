# Lighthouse App — MVP Spec (Producto)

| Campo       | Valor                                                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| Producto    | Lighthouse App                                                                                                              |
| Estado      | Borrador para revisión                                                                                                      |
| Versión     | 1.0                                                                                                                         |
| Fecha       | 2026-12-02                                                                                                                  |
| Alcance     | MVP v1                                                                                                                      |
| Relacionado | `docs/product/product-brief.md`, `docs/product/milestones.md`, `docs/tech/mvp-technical-spec.md`, `docs/design/ux-flows.md` |

---

## Convenciones del checklist

- `[ ]` pendiente
- `[~]` en curso / en revisión
- `[x]` hecho
- IDs: `US-*` historias de usuario, `FR-*` requisitos funcionales, `NFR-*` no funcionales.
- Un requisito solo se marca `[x]` cuando cumple **todos** sus criterios de aceptación.

---

## 1. Objetivo del MVP

Permitir que un visitante anónimo audite una URL, entienda los resultados, comparta el reporte y consulte su historial reciente, en español o inglés.

---

## 2. Alcance

### Incluido

- Auditoría por URL, mobile y desktop.
- Performance, SEO, Best Practices y Core Web Vitals.
- Recomendaciones priorizadas con catálogo curado es/en.
- Reporte público read-only + PDF.
- Historial de sesión anónima + comparación.
- i18n es/en.
- Límite de invitado y retención de 30 días.

### Excluido

- Login, pagos, GMB, CRUX, benchmarking, monitoreo, white-label y multi-sitio.

---

## 3. User stories y criterios de aceptación

### US-01 — Auditar sin registro

> Como visitante, quiero auditar mi web sin crear cuenta.

- [ ] Acepta dominio o URL y normaliza el protocolo.
- [ ] Valida el formato inline antes de enviar.
- [ ] Muestra progreso con pasos.
- [ ] Al terminar, muestra el reporte.
- [ ] Si falla, permite reintentar y no guarda la auditoría.

### US-02 — Entender los resultados

> Como usuario no técnico, quiero saber qué significa mi score y qué hacer.

- [ ] Muestra score global y por categoría.
- [ ] Muestra un veredicto en lenguaje simple.
- [ ] Muestra Core Web Vitals con umbrales.
- [ ] Lista prioridades ordenadas por impacto.
- [ ] Permite expandir el detalle técnico.

### US-03 — Compartir el reporte

> Como usuario, quiero enviar el reporte a otra persona.

- [ ] Genera un enlace público read-only.
- [ ] Permite copiar el enlace.
- [ ] Permite descargar el PDF de la estrategia seleccionada.
- [ ] El reporte público invita a auditar la propia web.
- [ ] Muestra aviso de caducidad.

### US-04 — Consultar historial

> Como visitante, quiero ver mis auditorías recientes.

- [ ] Lista reportes de la sesión anónima.
- [ ] Permite abrir un reporte pasado.
- [ ] Muestra estado vacío con CTA.
- [ ] Respeta la retención de 30 días.
- [ ] Permite borrar un reporte y todo el historial con confirmación.

### US-05 — Comparar reportes

> Como usuario, quiero ver si mi web mejoró.

- [ ] Permite seleccionar dos reportes.
- [ ] Muestra deltas de scores y CWV.
- [ ] Solo compara misma URL y misma estrategia.
- [ ] Maneja estados con 0 o 1 selección.

### US-06 — Cambiar idioma

> Como usuario, quiero leer el producto en mi idioma.

- [ ] Detecta es/en por navegador.
- [ ] Permite cambio manual y lo persiste.
- [ ] El reporte conserva su idioma original con opción de cambio.

### US-07 — Límite de invitado

> Como operador, quiero evitar abuso de la API.

- [ ] Máximo 3 reportes/día por sesión y 12/día por IP/IPv6 `/64`.
- [ ] Se rechaza si cualquiera de los dos buckets se agota.
- [ ] Muestra pantalla de límite con hora de reinicio.
- [ ] Los fallos de API no consumen cuota.
- [ ] El límite no se puede superar con solicitudes simultáneas.
- [ ] Rotar sesión o IP no reinicia ambos buckets.

---

## 4. Requisitos funcionales

### Landing

- [ ] `FR-LAND-01` Input de URL con validación y CTA.
- [ ] `FR-LAND-02` Explicación breve de las 3 categorías.
- [ ] `FR-LAND-03` Selector de idioma y enlace a historial.
- [ ] `FR-LAND-04` Mensajes de confianza: gratis, sin registro, tiempo estimado.

### Auditoría

- [ ] `FR-AUD-01` Normalizar URL y validar dominio (solo http/https, sin SSRF).
- [ ] `FR-AUD-02` Ejecutar mobile y desktop en un mismo reporte.
- [ ] `FR-AUD-03` Estados de progreso, pasos y cancelación.
- [ ] `FR-AUD-04` Persistir reporte y auditorías con slug público.
- [ ] `FR-AUD-05` Reintento y errores humanizados.
- [ ] `FR-AUD-06` Si una estrategia falla, mostrar resultado parcial y marcar la fallida.
- [ ] `FR-AUD-07` No persistir el payload crudo de PageSpeed.

### Reporte

- [ ] `FR-REP-01` Score global y por categoría.
- [ ] `FR-REP-02` Veredicto por categoría en lenguaje simple.
- [ ] `FR-REP-03` Core Web Vitals con umbrales y estado.
- [ ] `FR-REP-04` Prioridades generadas desde el catálogo curado.
- [ ] `FR-REP-05` Hallazgos técnicos expandibles.
- [ ] `FR-REP-06` Toggle mobile/desktop.
- [ ] `FR-REP-07` Timestamp, URL, estrategia y versión de Lighthouse.
- [ ] `FR-REP-08` Ordenar prioridades por severidad e impacto/esfuerzo.

### Share y PDF

- [ ] `FR-SHR-01` Slug público no adivinable.
- [ ] `FR-SHR-02` Página pública read-only.
- [ ] `FR-SHR-03` Copiar enlace y compartir por email.
- [ ] `FR-SHR-04` PDF con portada, resumen, CWV y top 5.
- [ ] `FR-SHR-05` Página de enlace caducado.
- [ ] `FR-SHR-06` PDF refleja la estrategia seleccionada.

### Historial y comparación

- [ ] `FR-HIS-01` Listado por sesión anónima.
- [ ] `FR-HIS-02` Filtro por dominio.
- [ ] `FR-HIS-03` Comparación con deltas de scores y CWV.
- [ ] `FR-HIS-04` Empty states.
- [ ] `FR-HIS-05` Solo permitir comparar misma URL y estrategia.

### Límites y privacidad

- [ ] `FR-LIM-01` Dos buckets: sesión 3/día e IP/IPv6 `/64` 12/día; se rechaza si cualquiera se agota.
- [ ] `FR-LIM-02` IP real solo desde proxy autorizado, hasheada con HMAC.
- [ ] `FR-LIM-03` Contador atómico en PostgreSQL, sin carreras.
- [ ] `FR-LIM-04` Reserva idempotente; se libera solo si ambas estrategias fallan.
- [ ] `FR-PRV-01` Retención de 30 días para reportes, auditorías, URLs e historial.
- [ ] `FR-PRV-02` Sesiones inactivas 30 días; rate limits 2 días; reservas 1 día.
- [ ] `FR-PRV-03` Páginas de privacidad y términos.
- [ ] `FR-PRV-04` Reportes públicos con `noindex`.
- [ ] `FR-PRV-05` IP hasheada; sin PII innecesaria.
- [ ] `FR-PRV-06` Borrado manual de reporte y de historial completo.
- [ ] `FR-PRV-07` Borrar historial no rota la sesión ni reinicia la cuota.
- [ ] `FR-PRV-08` Reporte expirado responde `410`; borrado responde `404`.

### i18n

- [ ] `FR-I18N-01` Rutas `/[locale]`.
- [ ] `FR-I18N-02` Diccionarios es/en completos.
- [ ] `FR-I18N-03` Fechas y números con `Intl`.
- [ ] `FR-I18N-04` Catálogo de recomendaciones traducido.
- [ ] `FR-I18N-05` Fallback a español.

---

## 5. Requisitos no funcionales

- [ ] `NFR-01` Accesibilidad AA.
- [ ] `NFR-02` Responsive móvil/tablet/desktop.
- [ ] `NFR-03` p95 de auditoría < 60 s (sujeto a la API).
- [ ] `NFR-04` Secretos solo en servidor.
- [ ] `NFR-05` Validación Zod en todas las entradas.
- [ ] `NFR-06` Observabilidad: logs de error y latencia.
- [ ] `NFR-07` Sin PII innecesaria; IP hasheada.
- [ ] `NFR-08` Lighthouse de la propia app > 90 en performance/SEO/BP.
- [ ] `NFR-09` Tiempo de primera carga útil < 2.5 s en 4G.
- [ ] `NFR-10` Sin regresiones de layout en móvil.
- [ ] `NFR-11` Toda URL de usuario pasa por validación SSRF en servidor (protocolos, IPs privadas, DNS, redirects, puertos, timeout y tamaño).
- [ ] `NFR-12` `pnpm security:check` pasa en local y CI.
- [ ] `NFR-13` La retención se aplica a DB, caché, logs, analytics, errores y backups.

---

## 6. Modelo de datos (resumen)

- **AnonymousSession:** identifica al visitante sin cuenta.
- **Report:** una URL auditada, con slug público, locale y expiración.
- **Audit:** resultado de una estrategia (`mobile`/`desktop`) dentro de un reporte.
- **RateLimit:** contador diario por scope (`session`, `ip`, `global`) con clave hasheada.
- **RateLimitReservation:** reserva idempotente para liberar cuota.

Detalle completo en `docs/tech/mvp-technical-spec.md`.

---

## 7. API (resumen)

| Método | Ruta                    | Uso                                 |
| ------ | ----------------------- | ----------------------------------- |
| POST   | `/api/reports`          | Crear reporte y ejecutar auditorías |
| GET    | `/api/reports/[id]`     | Reporte privado de la sesión        |
| GET    | `/api/history`          | Reportes de la sesión               |
| GET    | `/api/reports/[id]/pdf` | PDF de una estrategia               |
| GET    | `/r/[slug]`             | Reporte público                     |

---

## 8. Analytics

- `audit_started`
- `audit_completed`
- `audit_failed`
- `report_viewed`
- `recommendation_opened`
- `share_clicked`
- `pdf_downloaded`
- `history_viewed`
- `compare_viewed`
- `limit_reached`

Cada evento debe incluir `locale`, `strategy` (cuando aplique) y `report_id` no reversible.

---

## 9. Definition of Done

- [ ] Requisito implementado y validado.
- [ ] Criterios de aceptación cumplidos.
- [ ] Tests del dominio y e2e del flujo principal.
- [ ] Accesibilidad y responsive revisados.
- [ ] Textos es/en completos.
- [ ] Sin errores de lint, typecheck ni build.
- [ ] Documentación actualizada.
- [ ] Analytics instrumentado.
- [ ] Sin secretos ni PII en logs.
