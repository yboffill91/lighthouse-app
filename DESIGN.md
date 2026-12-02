# Lighthouse App — Design Contract

Contrato visual del proyecto. Es la referencia rápida para cualquier persona o
agente que construya UI. La fuente completa está en
[`docs/design/design-system.md`](./docs/design/design-system.md).

---

## 1. Principio central

Interfaz **cálida, clara y confiable**. La metáfora del faro se usa de forma
abstracta: luz, señal y dirección. Nunca un faro literal.

Toda decisión visual debe responder a:

1. ¿Se entiende en menos de 5 segundos?
2. ¿La acción principal es obvia?
3. ¿Funciona en móvil primero?
4. ¿El color comunica sin ser el único portador de significado?

---

## 2. Sistema de 3 colores

| Familia     | Rol                         | Proporción | Token base            |
| ----------- | --------------------------- | ---------- | --------------------- |
| **Neutral** | Fondos, superficies, bordes | **60%**    | `--neutral` `#F4EFE6` |
| **Primary** | Texto, iconos, estructura   | **30%**    | `--primary` `#2E2A24` |
| **Accent**  | CTA, foco, señal            | **10%**    | `--accent` `#D95D39`  |

### Reglas duras

- **Neutral 60%:** `bg-background`, `bg-card`, `border-border`, `bg-muted`.
- **Primary 30%:** `text-foreground`, `text-muted-foreground`, iconos.
- **Accent 10%:** solo CTA principal, foco, tab activo, indicador clave.
- Para texto o CTA con contraste AA usa `accent-strong` (`#A63F24`).
- **Prohibido** un cuarto color de marca. Si falta un color, es un tinte de las
  tres familias o un semántico.
- **Prohibido** `#hex`, `rgb()`, `hsl()`, `oklch()` o `text-gray-500` en
  componentes. Solo tokens.
- **Prohibido** cualquier valor arbitrario de Tailwind para color, espaciado,
  radios, sombras o tipografía: `bg-[#...]`, `p-[13px]`, `rounded-[7px]`,
  `shadow-[...]`, `text-[15px]`.
- **Prohibido** interpolar clases: `text-${color}`, `col-span-${n}`.
- **Los tokens de `src/app/globals.css` son la única fuente de verdad.**
  Excepciones solo justificadas y documentadas.

### Semánticos derivados

| Estado      | Token     | Fondo          |
| ----------- | --------- | -------------- |
| Éxito       | `success` | `success-soft` |
| Advertencia | `warning` | `warning-soft` |
| Error       | `error`   | `error-soft`   |
| Info        | `info`    | `info-soft`    |

Los semánticos **no decoran**: solo comunican estado.

---

## 3. Tipografía

| Rol                | Fuente              | Token          |
| ------------------ | ------------------- | -------------- |
| Display / headings | Bricolage Grotesque | `font-display` |
| Body / UI          | DM Sans             | `font-sans`    |
| Código / datos     | JetBrains Mono      | `font-mono`    |

- Headings: `font-display font-semibold tracking-tight`.
- Body: máximo 70 caracteres por línea.
- Scores y métricas: `tabular-nums` con `font-mono` cuando aplique.
- Máximo dos pesos por pantalla.
- Nunca justificar texto ni usar mayúsculas sostenidas en párrafos.

---

## 4. Espaciado, radios y sombras

- Base **4 px**; ritmo de bloques en 8/16/24/32.
- Radios: `rounded-sm` 8 px, `rounded-md` 12 px, `rounded-lg` 16 px,
  `rounded-xl` 24 px.
- Tarjetas: `border` + `shadow-sm`. No sombras pesadas.
- No anidar tarjetas con sombra.

---

## 5. Componentes

La UI se reparte en tres ubicaciones:

- `src/shared/ui`: primitivas shadcn/ui.
- `src/shared/components`: compuestos reutilizables y layout.
- `src/features/<feature>/components`: UI propia de esa feature.

Reglas:

- `shared` **nunca** importa `features`; las features sí consumen `shared`.
- Ejemplo: `ReportProgress` y `AuditProgress` usan el mismo `shared/ui/progress`,
  pero cada uno vive en su feature.
- Si un componente de dominio lo necesitan 2+ features, se promueve a
  `shared/components`.
- **Sin barriles `index.ts`.** Imports directos.

### Reglas por componente

- **Button:** una sola CTA primaria por vista. Variantes `primary`
  (`accent-strong`), `secondary`, `outline`, `ghost`, `destructive`.
  Alturas 36/44/52 px. Estados hover, focus-visible, active, disabled y loading.
- **Input:** 44 px de alto, label visible, error inline con icono y texto,
  `aria-invalid` y `aria-describedby`, 16 px en móvil.
- **Card:** `bg-card`, `border-border`, `rounded-lg`, `shadow-sm`.
- **Badge:** semántico y siempre con icono + palabra cuando indica severidad.
- **Tabs:** navegación por teclado, indicador `accent`, máximo 5.
- **Dialog/Sheet:** título obligatorio, foco atrapado, cierre con Escape.
- **Skeleton:** replica la forma del contenido final. Nunca spinner de página
  completa.
- **Toast:** máximo 3, auto-cierre a los 5 s salvo errores. No para errores de
  formulario.

### Componentes de dominio

`ScoreGauge`, `VitalBar`, `RecommendationCard`, `FindingRow`, `HistoryItem`,
`CompareTable`, `EmptyState`, `ErrorState`.

Cada uno debe incluir interpretación, no solo dato. Un score nunca aparece solo.

---

## 6. Carga y estados

Cada página declara su estrategia:

| Página                  | Estrategia                         |
| ----------------------- | ---------------------------------- |
| Home                    | Static / prerender                 |
| Landing informativa     | Static / prerender                 |
| Formulario de auditoría | Static shell + interacción cliente |
| Ejecución de auditoría  | Dinámica                           |
| Resultado de auditoría  | Dinámica + streaming               |
| Historial               | Dinámica según sesión              |
| Reporte público         | Dinámica + cache controlado        |

- **PPR/streaming no se aplica por reflejo.**
- Datos dinámicos dentro de `<Suspense>` con skeleton como `fallback`.
- **Prohibido** bloquear toda la pantalla con un loader.
- Toda pantalla define: cargando, vacío, error y éxito.
- Todo error explica qué pasó y qué hacer.
- Toda lista tiene empty state con CTA.

---

## 7. Reutilización

Antes de crear un componente:

1. **Busca** en `shared/ui`, `shared/components`, `features/*/components` y el
   resto del proyecto.
2. **Diseña sus partes**: estructura, props, estados, variantes.
3. **Compón con lo existente.** Solo crea si no alcanza.
4. **Regla de tres:** un uso no justifica abstracción.
5. **La UI propia de una feature vive en `features/<feature>/components`.**
6. **`shared/ui` no tiene lógica de negocio.**
7. **No dupliques lógica** de scores, formato o priorización; va a
   `infrastructure/services` o `shared/lib`.
8. **No crees barriles `index.ts`.** Imports directos.

---

## 8. Accesibilidad

- Contraste AA: 4.5:1 texto normal, 3:1 texto grande y UI.
- HTML semántico, un `h1` por pantalla, jerarquía sin saltos.
- Navegación completa por teclado y foco visible.
- `aria-label` en iconos interactivos.
- Touch targets ≥ 44×44 px.
- Respetar `prefers-reduced-motion`.
- No depender del color para comunicar estado.
- Probar zoom al 200%.

---

## 9. Checklist de UI

- [ ] Solo tokens del design system.
- [ ] Proporción 60/30/10 respetada.
- [ ] Sin `#hex`, `rgb()`, `hsl()` ni `oklch()`.
- [ ] Sin valores arbitrarios de Tailwind.
- [ ] Sin clases Tailwind dinámicas.
- [ ] Sin barriles `index.ts`.
- [ ] Una sola CTA primaria.
- [ ] Estados hover/focus/active/disabled/loading.
- [ ] Estado vacío y de error.
- [ ] Skeleton con la forma final, sin loader de página completa.
- [ ] Responsive en 360, 768 y 1280 px.
- [ ] Contraste AA verificado.
- [ ] Navegación por teclado y `aria-label` en iconos.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Textos es/en completos.
- [ ] Se reutilizó un componente existente antes de crear uno nuevo.
