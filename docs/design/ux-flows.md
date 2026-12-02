# Lighthouse App — UX Flows & Wireframes

| Campo       | Valor                                                           |
| ----------- | --------------------------------------------------------------- |
| Estado      | Borrador de diseño                                              |
| Versión     | 0.1                                                             |
| Fecha       | 2026-12-02                                                      |
| Producto    | Lighthouse App                                                  |
| Alcance     | MVP v1                                                          |
| Relacionado | `docs/product/product-brief.md`, `docs/design/design-system.md` |

---

## 1. Contexto

Lighthouse App ayuda a dueños de negocio local, desarrolladores y equipos de marketing a entender la salud de una web y priorizar mejoras. El MVP entrega una auditoría por URL (rendimiento, SEO y buenas prácticas), un reporte claro, un enlace público, PDF y un historial básico sin necesidad de registro.

Este documento define la arquitectura de información, los flujos y los wireframes de baja fidelidad del MVP.

---

## 2. Principios de UX

1. **Resumen primero, detalle después.** El usuario no técnico ve veredicto y acciones; el técnico despliega el detalle.
2. **Nunca un score sin interpretación.** Cada categoría lleva una frase en lenguaje claro.
3. **Severidad con palabras, no solo color.** `Urgente`, `Recomendado`, `Opcional`.
4. **Toda recomendación responde:** qué pasa, qué significa y qué hacer.
5. **Progreso visible.** El usuario sabe qué se está analizando y cuánto falta.
6. **Mobile-first.** El reporte se comparte por WhatsApp y email; debe leerse bien en móvil.
7. **Accesibilidad AA obligatoria** sobre la paleta cálida.
8. **Sin jerga innecesaria.** El detalle técnico existe, pero está escondido tras una acción explícita.

---

## 3. Usuarios y necesidades

| Persona                    | Necesidad principal                                                          | Cómo la atendemos                                                  |
| -------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Dueño de negocio local     | Entender por qué su web va lenta o no aparece y qué pedir a su desarrollador | Veredicto claro, prioridades y acciones redactadas sin tecnicismos |
| Desarrollador / equipo web | Diagnóstico técnico rápido y priorizado                                      | Detalle expandible por hallazgo, métricas y severidad              |
| Marketing in-house         | Reportes recurrentes y comparativas para stakeholders                        | Enlace público, PDF e historial comparativo                        |

---

## 4. Arquitectura de información

### 4.1 Rutas

```txt
/[locale]                        Landing
/[locale]/audit?url=...          Progreso → Reporte
/[locale]/r/[slug]               Reporte público (read-only)
/[locale]/history                Historial de la sesión
/[locale]/compare?ids=a,b        Comparación
/[locale]/limit                  Límite diario alcanzado
/[locale]/privacy                Política de privacidad
/[locale]/terms                  Términos de uso
```

`locale` = `es` | `en`. Detección automática por navegador con fallback a `es` y selector manual persistido en cookie.

### 4.2 Navegación global

- **Header:** logo Lighthouse, selector de idioma, enlace a historial.
- **Footer:** privacidad, términos, retención de datos.
- **Reporte público:** sin navegación personal; CTA para auditar la propia web.

---

## 5. Flujos principales

### 5.1 Flujo A — Primera auditoría (invitado)

```mermaid
flowchart TD
  A[Landing] --> B[Ingresar URL]
  B --> C{URL válida?}
  C -- No --> D[Error inline]
  C -- Sí --> E[POST /api/audit]
  E --> F[Pantalla de progreso]
  F --> G{¿Éxito?}
  G -- No --> H[Error con reintento]
  G -- Sí --> I[Reporte guardado]
  I --> J[Cookie de sesión anónima]
  J --> K[Compartir / PDF / Nueva auditoría]
```

**Reglas**

- La auditoría no se guarda si falla la validación o la API.
- El enlace público y el PDF solo se generan cuando el reporte está completo.
- Una sesión anónima puede acumular máximo 3 auditorías por día.

### 5.2 Flujo B — Compartir reporte

```mermaid
flowchart LR
  A[Reporte] --> B[Compartir]
  B --> C[Copiar enlace]
  B --> D[Enviar por email]
  C --> E[Reporte público /r/slug]
  D --> E
  E --> F[CTA: audita tu web]
```

- El enlace público es de solo lectura.
- Caduca junto con la retención de la auditoría (30 días).
- El reporte público mantiene el idioma original con selector.

### 5.3 Flujo C — Historial y comparación

```mermaid
flowchart TD
  A[Historial] --> B[Lista de auditorías de la sesión]
  B --> C[Abrir reporte]
  B --> D[Seleccionar dos]
  D --> E[Comparar]
  E --> F[Deltas por score y Core Web Vitals]
```

- El historial se vincula a la cookie anónima del dispositivo.
- Sin auditorías, se muestra un estado vacío con CTA.
- “Borrar historial” pide confirmación, borra reportes y auditorías, e invalida enlaces públicos sin cerrar la sesión.

### 5.4 Flujo D — Límite diario alcanzado

```mermaid
flowchart TD
  A[4ª auditoría del día] --> B[Pantalla /limit]
  B --> C[Mostrar hora de reinicio]
  B --> D[CTA: crear cuenta - post-MVP]
```

### 5.5 Flujo E — Errores

| Caso                  | Comportamiento                        |
| --------------------- | ------------------------------------- |
| URL inválida          | Error inline, sin request             |
| Dominio inaccesible   | Error con reintento, no se guarda     |
| Timeout > 60 s        | Mensaje y reintento                   |
| API caída             | Estado de servicio, no consume cuota  |
| Link público expirado | Página de reporte caducado + CTA      |
| PDF fallando          | Toast y enlace alternativo al reporte |

---

## 6. Wireframes

> Wireframes de baja fidelidad. La dirección visual es **cálida y amigable**, con el tono **claro y directo**.

### 6.1 Landing — desktop

```txt
┌──────────────────────────────────────────────────────────────┐
│ ◉ Lighthouse                              [ES|EN]  Historial  │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│            Tu web, explicada en claro.                       │
│   Auditoría de rendimiento y SEO en minutos, sin registro.   │
│                                                              │
│      ┌───────────────────────────────────────────┐           │
│      │ 🔗  miweb.com                    [Auditar] │           │
│      └───────────────────────────────────────────┘           │
│         Gratis · Sin registro · Resultados en ~30s           │
│                                                              │
│   ┌────────────┐   ┌────────────┐   ┌──────────────────┐     │
│   │ Rendimiento│   │    SEO     │   │ Buenas prácticas │     │
│   │ velocidad  │   │ visibilidad│   │   seguridad      │     │
│   └────────────┘   └────────────┘   └──────────────────┘     │
│                                                              │
│   Cómo funciona:  1 Ingresa tu URL → 2 Analizamos → 3 Plan   │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Privacidad · Términos · © Lighthouse App                     │
└──────────────────────────────────────────────────────────────┘
```

**Móvil:** una columna, input full-width, CTA sticky bajo el input. Sin ilustraciones pesadas.

### 6.2 Progreso

```txt
┌──────────────────────────────────────────────┐
│ ◉ Lighthouse                                 │
├──────────────────────────────────────────────┤
│  Analizando miweb.com                        │
│                                              │
│  ✓ Descargando la página                     │
│  ◐ Midiendo rendimiento                      │
│  ○ Revisando SEO y buenas prácticas          │
│                                              │
│  ▓▓▓▓▓▓▓░░░░░░  ~20 s restantes              │
│                                              │
│  Mientras esperas:                           │
│  “El 70% de los usuarios abandona una web    │
│   que tarda más de 3 segundos.”              │
│                                              │
│                          [Cancelar]          │
└──────────────────────────────────────────────┘
```

**Regla:** si supera 60 s, mostrar mensaje de que el sitio tarda en responder y ofrecer reintentar.

### 6.3 Reporte — privado

```txt
┌──────────────────────────────────────────────────────────────┐
│ ◉ Lighthouse     miweb.com · 2 dic 2026   [Móvil|Escritorio] │
│                                  [Compartir] [PDF] [Nueva]   │
├──────────────────────────────────────────────────────────────┤
│  Veredicto:  Tu web tiene una base sólida, pero tarda en      │
│              mostrar el contenido principal.                  │
│                                                              │
│   ┌─────────┐   ┌─────────────┐ ┌──────┐ ┌─────────────────┐ │
│   │   78    │   │ Rendimiento │ │ SEO  │ │ Buenas prácticas│ │
│   │ Global  │   │     62      │ │ 100  │ │       80        │ │
│   └─────────┘   └─────────────┘ └──────┘ └─────────────────┘ │
├──────────────────────────────────────────────────────────────┤
│  Velocidad percibida (Core Web Vitals)                       │
│  LCP  ███████░░░  2.8 s   Mejorable                          │
│  CLS  ██░░░░░░░░  0.04    Bien                               │
│  TBT  █████░░░░░  320 ms  Mejorable                          │
├──────────────────────────────────────────────────────────────┤
│  Prioridades para tu web                                     │
│                                                              │
│  ● Urgente · Optimiza la imagen principal                    │
│    Qué significa: es lo primero que ve el usuario y tarda.   │
│    Qué hacer: comprime y sirve en WebP.        [Ver detalle] │
│                                                              │
│  ● Recomendado · Reduce JavaScript sin usar                  │
│  ● Opcional · Añade metadatos a los enlaces                 │
├──────────────────────────────────────────────────────────────┤
│  Todos los hallazgos                                         │
│  [Rendimiento 8] [SEO 5] [Buenas prácticas 6]   ← tabs       │
│  ▸ Largest Contentful Paint         2.8 s   Mejorable        │
│  ▸ Total Blocking Time              320 ms  Mejorable        │
│    … detalle técnico expandible                              │
├──────────────────────────────────────────────────────────────┤
│  Reporte guardado 30 días · Enlace público · Hecho con ♥     │
└──────────────────────────────────────────────────────────────┘
```

### 6.4 Reporte — público

Comparte layout con el privado. Cambios:

- Sin acción “Nueva auditoría” personal.
- CTA: “Audita tu web gratis”.
- Aviso de caducidad del enlace.
- Sin enlace al historial de la sesión.

### 6.5 Historial

```txt
┌──────────────────────────────────────────────────────────────┐
│ Historial                                    [Nueva auditoría]│
├──────────────────────────────────────────────────────────────┤
│ Buscar por dominio…                         [Comparar (2)]   │
│                                                              │
│ ☐  miweb.com        Hoy 10:32   Móvil   62/100/80            │
│ ☑  miweb.com        Ayer 18:10  Móvil   58/100/80            │
│ ☑  tienda.com       Ayer 09:02  Escrit. 90/95/100            │
│                                                              │
│ Sin historial:                                                │
│ “Aún no hay auditorías. Analiza tu primera web.” [Empezar]    │
└──────────────────────────────────────────────────────────────┘
```

### 6.6 Comparación

```txt
┌──────────────────────────────────────────────────────────────┐
│ miweb.com · 1 dic vs 2 dic                                   │
├──────────────────┬──────────────┬──────────────┬─────────────┤
│ Métrica          │ 1 dic        │ 2 dic        │ Cambio      │
├──────────────────┼──────────────┼──────────────┼─────────────┤
│ Rendimiento      │ 58           │ 62           │ ▲ +4        │
│ SEO              │ 100          │ 100          │ =           │
│ LCP              │ 3.4 s        │ 2.8 s        │ ▲ -0.6 s    │
│ CLS              │ 0.10         │ 0.04         │ ▲ mejor     │
└──────────────────┴──────────────┴──────────────┴─────────────┘
```

### 6.7 Límite diario

```txt
┌──────────────────────────────────────────────┐
│ ◉ Lighthouse                                 │
├──────────────────────────────────────────────┤
│  Has usado tus 3 auditorías de hoy.          │
│                                              │
│  Vuelve disponible a las 00:00 (UTC-5).      │
│                                              │
│  [Volver al inicio]                          │
│  (Post-MVP) [Crear cuenta para más cuota]    │
└──────────────────────────────────────────────┘
```

### 6.8 PDF (A4, marca Lighthouse)

```txt
Pág 1: Portada  → logo, dominio, fecha, score global, veredicto
Pág 2: Resumen  → 3 categorías + Core Web Vitals
Pág 3: Plan     → top 5 recomendaciones (qué significa / qué hacer)
Pág 4+: Anexo   → hallazgos por categoría, versión, notas
Footer: “Generado por Lighthouse App · fecha · enlace público”
```

---

## 7. Inventario de componentes

| Componente                    | Uso                                           |
| ----------------------------- | --------------------------------------------- |
| `SiteHeader`                  | Logo, idioma, historial                       |
| `LanguageSwitcher`            | Cambio es/en                                  |
| `UrlAuditForm`                | Input + validación + CTA                      |
| `AuditProgress`               | Estado y pasos de la auditoría                |
| `StepList`                    | Pasos con estados pendiente/activo/completado |
| `ScoreGauge`                  | Score global y por categoría                  |
| `CategoryCard`                | Score + veredicto por categoría               |
| `VerdictBanner`               | Frase resumen del reporte                     |
| `VitalBar`                    | Core Web Vitals con umbrales                  |
| `PriorityCard`                | Recomendación priorizada                      |
| `RecommendationDetail`        | Detalle expandible                            |
| `FindingsTabs`                | Hallazgos por categoría                       |
| `FindingRow`                  | Fila de hallazgo técnica                      |
| `DeviceToggle`                | Móvil / escritorio                            |
| `ShareDialog`                 | Copiar enlace / email                         |
| `PdfButton`                   | Descarga de PDF                               |
| `HistoryList` / `HistoryItem` | Historial                                     |
| `CompareTable`                | Comparación                                   |
| `EmptyState`                  | Estados vacíos                                |
| `LimitNotice`                 | Límite diario                                 |
| `ErrorState`                  | Errores con reintento                         |
| `Toast`                       | Feedback efímero                              |
| `PdfDocument`                 | Plantilla del PDF                             |

---

## 8. Estados y casos borde

| Caso                  | Comportamiento                                         |
| --------------------- | ------------------------------------------------------ |
| URL inválida          | Error inline, sin request                              |
| Dominio inaccesible   | Error con reintento, no se guarda                      |
| Timeout > 60 s        | Mensaje y reintento                                    |
| API caída             | Estado de servicio, no consume cuota                   |
| Sin historial         | Empty state con CTA                                    |
| Link público expirado | Página de reporte caducado + CTA                       |
| Límite diario         | `/limit` con hora de reinicio                          |
| PDF fallando          | Toast y enlace alternativo al reporte                  |
| Auditoría parcial     | Mostrar lo disponible y marcar categorías no evaluadas |

---

## 9. Copy base (es/en)

| Clave           | Español                                      | English                                  |
| --------------- | -------------------------------------------- | ---------------------------------------- |
| CTA principal   | Auditar mi web                               | Audit my site                            |
| Placeholder URL | miweb.com                                    | mywebsite.com                            |
| Veredicto bueno | Buena base, con mejoras clave                | Solid foundation, with key improvements  |
| Veredicto medio | Funciona, pero pierde usuarios por velocidad | It works, but speed is costing you users |
| Veredicto bajo  | Necesita mejoras urgentes                    | Needs urgent improvements                |
| Severidad alta  | Urgente                                      | Critical                                 |
| Severidad media | Recomendado                                  | Recommended                              |
| Severidad baja  | Opcional                                     | Optional                                 |
| Estado vacío    | Aún no hay auditorías                        | No audits yet                            |
| Límite          | Has usado tus 3 auditorías de hoy            | You've used your 3 audits for today      |
| Compartir       | Compartir                                    | Share                                    |
| Descargar       | Descargar PDF                                | Download PDF                             |

---

## 10. Responsive y accesibilidad

- **Breakpoints:** móvil `<768px`, tablet `768–1024px`, desktop `>1024px`.
- **Móvil:** una columna; acciones del reporte en barra sticky inferior; tablas de comparación con scroll horizontal.
- **Contraste AA** en textos, badges y estados.
- **Foco visible** en todos los controles.
- **Jerarquía semántica:** un `h1` por pantalla, secciones con `h2`.
- **No depender solo del color** para severidad: siempre palabra + icono.
- **Respetar `prefers-reduced-motion`** en animaciones de progreso.

---

## 11. i18n

- Detección por `Accept-Language`, fallback `es`.
- Selector manual persistido en cookie.
- El reporte conserva el idioma con el que se generó; el selector permite cambiarlo.
- Fechas y números con `Intl` por locale.
- El catálogo de recomendaciones se traduce en origen (`es`/`en`), no en tiempo de ejecución.

---

## 12. Decisiones abiertas

1. **PDF:** Chromium headless vs. `@react-pdf/renderer` (se resuelve en diseño técnico).
2. **Comparación:** ¿solo dos auditorías o curvas de evolución por dominio? (MVP: dos).
3. **Reporte público:** ¿permitir `noindex` por defecto? (propuesta: sí, `noindex`).
4. **Sesión anónima:** duración de la cookie y mecanismo de “reclamar” historial al crear cuenta (post-MVP).
5. **Identidad visual:** definir paleta cálida, tipografía y tokens en `design-system.md`.

---

## 13. Próximos pasos

1. Diseñar el sistema visual (`docs/design/design-system.md`).
2. Diseño técnico: arquitectura, modelo de datos, contratos de API y PDF (`docs/tech/`).
3. Catálogo curado de recomendaciones es/en (`docs/product/recommendations-catalog.md`).
4. Implementar el MVP sobre la arquitectura acordada.
