# Lighthouse App — Product Brief

| Campo       | Valor                                                    |
| ----------- | -------------------------------------------------------- |
| Producto    | Lighthouse App                                           |
| Estado      | Borrador para revisión                                   |
| Versión     | 1.0                                                      |
| Fecha       | 2026-12-02                                               |
| Autor       | Equipo Lighthouse                                        |
| Relacionado | `docs/product/mvp-spec.md`, `docs/product/milestones.md` |

---

## 1. Resumen

Lighthouse App audita la salud de un sitio web (rendimiento, SEO técnico y buenas prácticas), traduce los hallazgos a recomendaciones claras y permite compartir reportes y seguir su evolución.

El producto está pensado para quien no vive dentro de Lighthouse pero necesita entender qué mejorar y cómo demostrarlo.

---

## 2. Problema

- **Datos sin interpretación.** PageSpeed/Lighthouse entregan métricas crudas y jerga técnica; el usuario no sabe qué hacer con ellas.
- **Sin continuidad.** Cada análisis es aislado: no hay historial ni forma sencilla de demostrar progreso.
- **Herramientas caras o complejas.** Las suites SEO profesionales están pensadas para especialistas.
- **Reportes poco presentables.** Quien reporta a un cliente o a dirección termina armando PDFs a mano.
- **Brecha de comunicación.** El dueño de negocio no sabe qué pedirle a su desarrollador; el dev pierde tiempo explicando.

---

## 3. Visión

> Que cualquier persona responsable de una web entienda en minutos qué mejorar y demuestre el progreso con reportes claros y compartibles.

---

## 4. Usuarios y trabajos por hacer

| Persona                    | Contexto                                          | Trabajo por hacer                             | Dolor                               | Éxito                                      |
| -------------------------- | ------------------------------------------------- | --------------------------------------------- | ----------------------------------- | ------------------------------------------ |
| Dueño de negocio local     | Web hecha por terceros, poco conocimiento técnico | Entender por qué su web va lenta o no aparece | No sabe qué pedir ni cómo priorizar | Sale con una lista clara de acciones       |
| Desarrollador / equipo web | Recibe o mantiene sitios de clientes              | Diagnosticar rápido y priorizar               | Demasiado ruido y poca señal        | Encuentra los 5 problemas que más impactan |
| Marketing in-house         | Reporta a stakeholders                            | Mostrar evolución y justificar trabajo        | Reportes técnicos poco presentables | Comparte link/PDF y demuestra progreso     |

### Jobs to be done

- “Cuando mi web va lenta, quiero saber qué está pasando y qué pedir, para no perder clientes.”
- “Cuando recibo una web, quiero un diagnóstico priorizado, para arreglar lo que más impacta.”
- “Cuando reporto a dirección, quiero evidencia visual y comparativas, para justificar el trabajo.”

---

## 5. Propuesta de valor

- **Claro:** veredicto y acciones en lenguaje simple.
- **Accionable:** prioridades por impacto y esfuerzo, no una lista plana.
- **Continuo:** historial y comparación en el tiempo.
- **Compartible:** enlace público y PDF con marca.
- **Bilingüe:** español e inglés desde el MVP.

---

## 6. Posicionamiento

> El informe de salud web que sí se entiende y se comparte.

No competimos con Lighthouse en profundidad técnica. Competimos en **claridad, continuidad y presentación**.

---

## 7. Diferenciadores

1. **Recomendaciones curadas**, no solo métricas.
2. **Historial y comparativas** para demostrar progreso.
3. **Simplicidad para no técnicos** con detalle para devs.
4. **Reportes compartibles** con enlace público y PDF.
5. **i18n es/en** desde el primer día.

---

## 8. Principios de producto

1. Claridad antes que exhaustividad.
2. Acción antes que diagnóstico.
3. Progreso visible.
4. Confianza y privacidad.
5. Mobile-first.
6. Nunca un score sin interpretación.
7. El detalle técnico está disponible, pero no impuesto.

---

## 9. Alcance

### MVP v1

- Auditoría por URL, mobile y desktop.
- Categorías: Performance, SEO y Best Practices + Core Web Vitals.
- Recomendaciones priorizadas con catálogo curado es/en.
- Reporte público read-only + PDF con marca Lighthouse.
- Historial por sesión anónima + comparación de dos auditorías.
- i18n es/en automático.
- Límite: 3 auditorías/día por sesión y 12/día por IP/IPv6 `/64`.
- Retención: 30 días para reportes, auditorías, URLs e historial; sesiones inactivas 30 días.
- Borrado manual de reportes y de todo el historial.

### Fuera del MVP

Login, pagos, GMB, CRUX, benchmarking, monitoreo continuo, white-label y multi-sitio.

---

## 10. Modelo de negocio

Freemium + suscripción. El MVP valida uso y valor; auth, gating y pagos entran post-MVP.

- **Invitado:** 3 auditorías/día por sesión; guardrail de 12/día por IP/IPv6 `/64`.
- **Free (post-MVP):** historial cross-device y más cuota.
- **Pro (post-MVP):** cuota alta, white-label, PDF personalizado y multi-sitio.

---

## 11. Métricas

**North star:** auditorías completadas con al menos una recomendación vista o compartida.

| Tipo       | Métrica                                     | Objetivo inicial       |
| ---------- | ------------------------------------------- | ---------------------- |
| Activación | % de visitas que completan una auditoría    | ≥ 40%                  |
| Valor      | % de reportes compartidos o PDF descargados | ≥ 20%                  |
| Retención  | retorno a 7 días                            | ≥ 15%                  |
| Eficiencia | tiempo hasta el primer insight              | < 60 s                 |
| Guardrail  | coste API por auditoría                     | dentro del presupuesto |
| Guardrail  | tasa de error de auditoría                  | < 5%                   |
| Guardrail  | p95 de respuesta                            | < 60 s                 |

---

## 12. Restricciones y supuestos

- Stack Next.js (App Router).
- Dependencia de PageSpeed Insights API.
- Sin auth ni pagos en MVP, pero sí persistencia para share/history.
- GMB no entra por ahora: requiere aprobación de Google.
- El PDF debe ser generado por el servidor.
- Los reportes públicos no deben indexarse.

---

## 13. Riesgos

| Riesgo                              | Impacto | Mitigación                                                |
| ----------------------------------- | ------- | --------------------------------------------------------- |
| Límites/latencia de PageSpeed API   | Alto    | Timeout, reintentos, límite de invitados y caché opcional |
| Coste de API con invitados          | Medio   | Dos buckets (3 sesión / 12 IP) y presupuesto global       |
| Complejidad del PDF                 | Medio   | Motor definido en la spec técnica                         |
| Historial anónimo limitado          | Bajo    | Cookie + reclamo futuro al crear cuenta                   |
| Esfuerzo de traducción del catálogo | Medio   | Catálogo acotado (~30 auditorías)                         |
| GMB requiere aprobación             | Alto    | Post-MVP; validar antes de comprometer                    |
| Función serverless excede timeout   | Alto    | `maxDuration` y fallback a job asíncrono                  |

---

## 14. Roadmap

| Versión | Contenido                                            |
| ------- | ---------------------------------------------------- |
| v1      | MVP: auditoría, reporte, share, PDF, historial, i18n |
| v1.1    | Auth, historial cross-device, gating freemium        |
| v1.2    | Pagos y suscripciones                                |
| v1.3    | CRUX / datos de campo                                |
| v1.4    | White-label                                          |
| v2      | GMB, benchmarking y monitoreo continuo               |

---

## 15. Decisiones abiertas

- Proveedor de base de datos.
- Proveedor de autenticación.
- Motor de PDF (propuesta en la spec técnica).
- Soporte de modo oscuro.
- Proveedor de analytics/observabilidad.
- Tamaño final del catálogo de recomendaciones.

---

## 16. Glosario

| Término        | Definición                                         |
| -------------- | -------------------------------------------------- |
| Auditoría      | Ejecución de PageSpeed para una URL y estrategia   |
| Reporte        | Conjunto de auditorías mobile/desktop de una URL   |
| Recomendación  | Hallazgo traducido a qué significa y qué hacer     |
| Sesión anónima | Identificador del visitante sin cuenta, vía cookie |
| Slug público   | Identificador no adivinable del reporte compartido |
| CWV            | Core Web Vitals: LCP, CLS, INP/TBT                 |
