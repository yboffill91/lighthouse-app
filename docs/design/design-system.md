# Lighthouse App — Design System & UI Rules

| Campo       | Valor                                                                           |
| ----------- | ------------------------------------------------------------------------------- |
| Producto    | Lighthouse App                                                                  |
| Estado      | Borrador para revisión                                                          |
| Versión     | 2.0                                                                             |
| Fecha       | 2026-12-02                                                                      |
| Relacionado | `DESIGN.md`, `docs/design/ux-flows.md`, `docs/engineering/development-rules.md` |

---

## 1. Atributos de marca

| Atributo   | Significado                               |
| ---------- | ----------------------------------------- |
| Cálida     | Cercana, humana, sin frialdad corporativa |
| Clara      | Jerarquía obvia, sin ruido                |
| Confiable  | Datos serios presentados con calma        |
| Competente | Precisión técnica sin arrogancia          |
| Optimista  | El progreso se puede ver y celebrar       |

La metáfora del faro se usa de forma **abstracta** (haz de luz, punto de señal), no literal.

---

## 2. Sistema de 3 colores

La interfaz se construye con **tres familias de color** y una proporción visual estricta:

| Familia     | Rol                    | Proporción | Dónde se usa                                              |
| ----------- | ---------------------- | ---------- | --------------------------------------------------------- |
| **Neutral** | Base y superficies     | **60%**    | Fondo de app, tarjetas, bordes, skeletons, estados vacíos |
| **Primary** | Contenido y estructura | **30%**    | Textos, headings, iconos, navegación, tablas              |
| **Accent**  | Señal y acción         | **10%**    | CTA principal, foco, tab activo, métrica clave            |

> Regla: si una pantalla empieza a tener más de 10% de accent, el accent dejó de señalar.

### 2.1 Colores núcleo

| Token       | Hex       | Rol                                    |
| ----------- | --------- | -------------------------------------- |
| `--neutral` | `#F4EFE6` | Neutral base (arena cálida)            |
| `--primary` | `#2E2A24` | Primary (carbón cálido) para contenido |
| `--accent`  | `#D95D39` | Accent (terracota) para señales        |

### 2.2 Escala neutral (tintes del neutral)

| Token           | Hex       | Uso                       |
| --------------- | --------- | ------------------------- |
| `--neutral-50`  | `#FBF8F2` | Superficie de tarjetas    |
| `--neutral-100` | `#F4EFE6` | Fondo de app              |
| `--neutral-200` | `#E7DFD2` | Muted, bordes suaves      |
| `--neutral-300` | `#D4C9B8` | Bordes fuertes, divisores |
| `--neutral-400` | `#B3A795` | Placeholder, disabled     |
| `--neutral-500` | `#8A8175` | Texto secundario          |
| `--neutral-600` | `#5C554B` | Texto terciario           |

### 2.3 Escala primary (tintes del primary)

| Token                  | Hex       | Uso                     |
| ---------------------- | --------- | ----------------------- |
| `--primary`            | `#2E2A24` | Texto principal, iconos |
| `--primary-soft`       | `#5C554B` | Texto secundario fuerte |
| `--primary-muted`      | `#8A8175` | Texto deshabilitado     |
| `--primary-foreground` | `#FBF8F2` | Texto sobre primary     |

### 2.4 Accent y derivados

| Token                 | Hex       | Uso                                             |
| --------------------- | --------- | ----------------------------------------------- |
| `--accent`            | `#D95D39` | Relleno de señal, indicadores, highlights       |
| `--accent-strong`     | `#A63F24` | Texto de enlace y fondo de CTA con texto blanco |
| `--accent-soft`       | `#F6D9CF` | Fondo suave de acento                           |
| `--accent-foreground` | `#FFFFFF` | Texto sobre `accent-strong`                     |

### 2.5 Colores semánticos derivados

Los semánticos se calculan a partir de la familia del accent para mantener armonía. No son colores de marca; son estados.

| Token            | Hex       | Derivación                        | Uso                      |
| ---------------- | --------- | --------------------------------- | ------------------------ |
| `--success`      | `#2F7D5B` | Complemento desaturado del accent | Éxito, score bueno       |
| `--success-soft` | `#E3F1E8` | Tinte de success                  | Fondo de éxito           |
| `--warning`      | `#B7791F` | Accent desplazado a ámbar         | Advertencia, score medio |
| `--warning-soft` | `#F8EBD3` | Tinte de warning                  | Fondo de advertencia     |
| `--error`        | `#B3261E` | Accent desplazado a rojo          | Error, score bajo        |
| `--error-soft`   | `#F7E3E0` | Tinte de error                    | Fondo de error           |
| `--info`         | `#3B6E8F` | Complemento frío desaturado       | Información neutral      |
| `--info-soft`    | `#E4EEF4` | Tinte de info                     | Fondo informativo        |

### 2.6 Tema oscuro (v1.1)

| Token                  | Hex       |
| ---------------------- | --------- |
| `--neutral`            | `#1C1915` |
| `--neutral-50`         | `#24201B` |
| `--neutral-100`        | `#1C1915` |
| `--neutral-200`        | `#332D26` |
| `--neutral-300`        | `#4A4238` |
| `--primary`            | `#F4EFE6` |
| `--primary-soft`       | `#D4C9B8` |
| `--primary-muted`      | `#8A8175` |
| `--primary-foreground` | `#1C1915` |
| `--accent`             | `#E8825F` |
| `--accent-strong`      | `#F2A184` |
| `--accent-soft`        | `#3A241C` |
| `--accent-foreground`  | `#1C1915` |

### 2.7 Reglas de color

1. **Neutral 60%.** Fondos, tarjetas, bordes y superficies.
2. **Primary 30%.** Texto, headings, iconos y estructura.
3. **Accent 10%.** Solo CTA principal, foco, tab activo y señales.
4. **Los semánticos no decoran.** Solo comunican estado.
5. **El color nunca es el único portador de significado.** Severidad = color + icono + palabra.
6. **Contraste AA:** 4.5:1 texto normal, 3:1 texto grande y UI.
7. **Accent normal sobre neutral no llega a AA.** Para texto usa `--accent-strong`.
8. **Prohibido `#hex`, `rgb()`, `hsl()` y `oklch()`** en componentes. Usar tokens.
9. **Prohibidos valores arbitrarios de Tailwind** para color, espaciado, radios, sombras o tipografía: `bg-[#...]`, `text-[rgb(...)]`, `p-[13px]`, `rounded-[7px]`, `shadow-[...]`, `text-[15px]`.
10. **Los tokens de `src/app/globals.css` son la única fuente de verdad.** Excepciones solo justificadas y documentadas.
11. **No agregar una cuarta familia de color.** Si falta un color, es un tinte de las tres familias o un semántico.

### 2.8 Uso correcto

| Necesidad        | Token                                     |
| ---------------- | ----------------------------------------- |
| Fondo de app     | `bg-background` (neutral-100)             |
| Tarjeta          | `bg-card` (neutral-50)                    |
| Texto principal  | `text-foreground` (primary)               |
| Texto secundario | `text-muted-foreground` (neutral-500)     |
| Borde            | `border-border` (neutral-200)             |
| CTA principal    | `bg-accent-strong text-accent-foreground` |
| Enlace           | `text-accent-strong`                      |
| Foco             | `ring-accent-strong`                      |
| Indicador activo | `bg-accent`                               |
| Éxito            | `bg-success-soft text-success`            |
| Advertencia      | `bg-warning-soft text-warning`            |
| Error            | `bg-error-soft text-error`                |

---

## 3. Tipografía

### 3.1 Familias

| Rol                     | Fuente                  | Variable         |
| ----------------------- | ----------------------- | ---------------- |
| Display / headings      | **Bricolage Grotesque** | `--font-display` |
| Body / UI               | **DM Sans**             | `--font-sans`    |
| Código / datos técnicos | **JetBrains Mono**      | `--font-mono`    |

Carga con `next/font/google`, subset `latin` y `display: swap`. No cargar más de 3 familias.

### 3.2 Escala

| Token       | Tamaño | Line-height | Uso                |
| ----------- | ------ | ----------- | ------------------ |
| `text-xs`   | 12 px  | 16 px       | Metadatos, badges  |
| `text-sm`   | 14 px  | 20 px       | Texto secundario   |
| `text-base` | 16 px  | 24 px       | Body               |
| `text-lg`   | 18 px  | 28 px       | Subtítulos         |
| `text-xl`   | 20 px  | 28 px       | Títulos de tarjeta |
| `text-2xl`  | 24 px  | 32 px       | Títulos de sección |
| `text-3xl`  | 30 px  | 36 px       | H1 de página       |
| `text-4xl`  | 36 px  | 40 px       | Hero desktop       |
| `text-5xl`  | 48 px  | 52 px       | Hero destacado     |

### 3.3 Reglas tipográficas

- Headings en Bricolage Grotesque, `font-semibold`, tracking ajustado.
- Body en DM Sans, máximo 70 caracteres por línea.
- Números de score con `font-variant-numeric: tabular-nums`.
- No usar más de dos pesos por pantalla.
- No justificar texto.
- No usar mayúsculas sostenidas en párrafos.

---

## 4. Espaciado

Base 4 px.

| Token      | Valor |
| ---------- | ----- |
| `space-1`  | 4 px  |
| `space-2`  | 8 px  |
| `space-3`  | 12 px |
| `space-4`  | 16 px |
| `space-6`  | 24 px |
| `space-8`  | 32 px |
| `space-12` | 48 px |
| `space-16` | 64 px |
| `space-24` | 96 px |

Ritmo recomendado: 8/16/24/32 entre bloques; 4/8 dentro de componentes.

---

## 5. Radios y sombras

### Radios

| Token         | Valor   | Uso                     |
| ------------- | ------- | ----------------------- |
| `radius-sm`   | 8 px    | Badges, inputs pequeños |
| `radius-md`   | 12 px   | Botones, inputs         |
| `radius-lg`   | 16 px   | Tarjetas, modales       |
| `radius-xl`   | 24 px   | Contenedores destacados |
| `radius-full` | 9999 px | Pills, avatares         |

### Sombras

| Token       | Valor                             |
| ----------- | --------------------------------- |
| `shadow-sm` | `0 1px 2px rgba(46,42,36,0.06)`   |
| `shadow-md` | `0 4px 12px rgba(46,42,36,0.08)`  |
| `shadow-lg` | `0 12px 32px rgba(46,42,36,0.10)` |

Las tarjetas usan `border` + `shadow-sm`; no sombras pesadas.

---

## 6. Movimiento

- Duración: 150 ms (micro), 200 ms (transición), 300 ms (entrada).
- Easing: `ease-out` para entradas, `ease-in` para salidas.
- Prohibido animar layout de forma brusca.
- Respetar `prefers-reduced-motion`.
- No autoplay de video ni animaciones infinitas decorativas.
- El progreso puede animarse; el contenido no debe rebotar.

---

## 7. Iconografía

- Lucide React.
- Stroke 1.75, tamaños 16/20/24.
- Icono + texto en acciones; icono solo con `aria-label`.
- Severidad siempre con icono + palabra.
- No mezclar iconos de otras librerías.

---

## 8. Layout y breakpoints

| Breakpoint | Ancho   |
| ---------- | ------- |
| `sm`       | 640 px  |
| `md`       | 768 px  |
| `lg`       | 1024 px |
| `xl`       | 1280 px |

- Contenedor máximo: 1200 px.
- Contenido de lectura: 720 px.
- Móvil: una columna, padding lateral 16 px.
- Desktop: grid de 12 columnas con gap de 24 px.
- Header sticky con blur suave y borde inferior.
- Reporte: acciones sticky en móvil.

---

## 9. Componentes base (shadcn/ui)

Las primitivas viven en `src/shared/ui` y los compuestos reutilizables en `src/shared/components`. La UI propia de una feature vive en `src/features/<feature>/components`. Se usa **shadcn/ui** como base.

- `shared` **nunca** importa `features`.
- `features` sí consume `shared`.
- Un componente propio de una feature se compone de primitivas y compuestos de `shared`.
- Si un componente de dominio lo necesitan 2+ features, se promueve a `shared/components`.

### Button

| Variante      | Uso                                |
| ------------- | ---------------------------------- |
| `primary`     | Acción principal (`accent-strong`) |
| `secondary`   | Superficie neutral                 |
| `outline`     | Acción terciaria                   |
| `ghost`       | Acciones en contexto               |
| `destructive` | Acción destructiva (`error`)       |

- Alturas: `sm` 36 px, `md` 44 px, `lg` 52 px.
- Radio `radius-md`, icono 16/20, gap 8.
- Estados: hover, focus-visible, active, disabled, loading.
- `loading` deshabilita y muestra spinner, sin cambiar el ancho.

### Input

- Altura 44 px, radio `radius-md`, borde `--neutral-300`.
- Label siempre visible; placeholder solo como ejemplo.
- Error debajo del campo, con icono y texto.
- `font-size: 16px` en móvil para evitar zoom.
- `aria-invalid` y `aria-describedby`.

### Card

- Fondo `--neutral-50`, borde `--neutral-200`, radio `radius-lg`, sombra `shadow-sm`.
- Padding 16/24.
- Título en `text-lg`, descripción en `text-sm`.
- No anidar tarjetas con sombra.

### Badge

- Variantes semánticas: `success`, `warning`, `error`, `info`, `neutral`.
- Siempre icono + texto cuando indica severidad.
- No usar badges como botones.

### Tabs

- Navegación por teclado (flechas, Home/End).
- Estado activo con indicador `accent`.
- No más de 5 tabs visibles.

### Dialog / Sheet

- Título obligatorio, descripción opcional.
- Foco atrapado y retorno al trigger.
- Cierre con Escape y botón visible.
- En móvil, sheet desde abajo.

### Progress / Skeleton

- Progreso con `role="progressbar"` y valor accesible.
- Skeletons con la misma forma que el contenido final.
- No usar spinners de página completa; usar Suspense + skeleton.

### Toast

- Máximo 3 visibles.
- Auto-cierre a los 5 s, salvo errores.
- No usar toast para errores de formulario.

---

## 10. Componentes de dominio

| Componente           | Regla                                         |
| -------------------- | --------------------------------------------- |
| `ScoreGauge`         | Score + palabra + color; nunca solo el número |
| `VitalBar`           | Valor, unidad, umbral y estado                |
| `RecommendationCard` | Severidad, título, qué significa, qué hacer   |
| `FindingRow`         | Título técnico + valor + detalle expandible   |
| `HistoryItem`        | URL, fecha, estrategia y tres scores          |
| `CompareTable`       | Delta con flecha y texto, no solo color       |
| `EmptyState`         | Icono, explicación y CTA                      |
| `ErrorState`         | Qué pasó, qué hacer, reintentar               |

---

## 11. Reglas globales de UI

1. Usar solo tokens del design system.
2. Respetar 60% neutral / 30% primary / 10% accent.
3. No usar `#hex`, `rgb()`, `hsl()` ni `oklch()` en componentes.
4. No usar valores arbitrarios de Tailwind para color, espaciado, radios, sombras o tipografía.
5. No interpolar clases de Tailwind dinámicamente.
6. Una sola CTA primaria por vista.
7. Toda acción asíncrona tiene estado loading, success y error.
8. Toda lista tiene estado vacío.
9. Todo error explica qué pasó y qué hacer.
10. Los scores siempre llevan interpretación.
11. La severidad siempre lleva icono + palabra.
12. Touch targets de al menos 44×44 px.
13. Inputs de 16 px en móvil.
14. No centrar párrafos largos.
15. No usar más de dos familias tipográficas por pantalla.
16. Mantener el ritmo de espaciado de 4 px.
17. Consistencia de radios y sombras por tipo de superficie.
18. El foco debe ser visible en todos los controles.
19. No depender del hover para información esencial.
20. Respetar `prefers-reduced-motion`.
21. No usar `alert()`, `confirm()` ni `prompt()`.
22. No mostrar stack traces ni mensajes crudos de API.
23. No usar loaders de página completa; usar Suspense + skeleton.
24. Antes de crear un componente, buscar uno existente y reutilizarlo.

---

## 12. Content design

- Frases cortas, voz activa, segunda persona.
- Explicar siglas la primera vez (LCP, CLS, TBT).
- Números con unidad y contexto: “2.8 s (mejorable)”.
- Evitar culpar: “Tu web tarda en mostrar el contenido” en vez de “Tienes un LCP horrible”.
- Cada recomendación: qué pasa → qué significa → qué hacer.
- Español neutro; inglés simple.
- No usar jerga en el resumen; sí en el detalle técnico.
- Fechas con `Intl` y zona del usuario cuando aplique.

### Ejemplos

| Bien                                           | Mal                    |
| ---------------------------------------------- | ---------------------- |
| “La imagen principal tarda 3.2 s en aparecer.” | “LCP 3.2s.”            |
| “Comprime la imagen y sírvela en WebP.”        | “Optimiza los assets.” |
| “Buen trabajo: tu SEO está en 100.”            | “SEO: 100.”            |

---

## 13. Accesibilidad

- Contraste AA.
- HTML semántico y landmarks.
- Un `h1` por pantalla; jerarquía sin saltos.
- Navegación completa por teclado.
- Foco visible y no oculto por sticky.
- `aria-label` en iconos interactivos.
- `aria-invalid` y mensajes de error asociados.
- Texto alternativo significativo.
- Soporte de zoom 200%.
- Respeto de `prefers-reduced-motion`.
- No usar solo color para estados.

---

## 14. Implementación en Tailwind 4

```css
@import "tailwindcss";

@theme inline {
  --font-display: var(--font-bricolage);
  --font-sans: var(--font-dm-sans);
  --font-mono: var(--font-jetbrains);

  --color-background: var(--neutral-100);
  --color-foreground: var(--primary);
  --color-card: var(--neutral-50);
  --color-card-foreground: var(--primary);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--neutral-200);
  --color-secondary-foreground: var(--primary);
  --color-muted: var(--neutral-200);
  --color-muted-foreground: var(--neutral-500);
  --color-accent: var(--accent);
  --color-accent-strong: var(--accent-strong);
  --color-accent-soft: var(--accent-soft);
  --color-accent-foreground: var(--accent-foreground);
  --color-border: var(--neutral-200);
  --color-border-strong: var(--neutral-300);
  --color-input: var(--neutral-50);
  --color-ring: var(--accent-strong);
  --color-success: var(--success);
  --color-success-soft: var(--success-soft);
  --color-warning: var(--warning);
  --color-warning-soft: var(--warning-soft);
  --color-error: var(--error);
  --color-error-soft: var(--error-soft);
  --color-info: var(--info);
  --color-info-soft: var(--info-soft);

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
}

:root {
  --neutral: #f4efe6;
  --neutral-50: #fbf8f2;
  --neutral-100: #f4efe6;
  --neutral-200: #e7dfd2;
  --neutral-300: #d4c9b8;
  --neutral-400: #b3a795;
  --neutral-500: #8a8175;
  --neutral-600: #5c554b;

  --primary: #2e2a24;
  --primary-soft: #5c554b;
  --primary-muted: #8a8175;
  --primary-foreground: #fbf8f2;

  --accent: #d95d39;
  --accent-strong: #a63f24;
  --accent-soft: #f6d9cf;
  --accent-foreground: #ffffff;

  --success: #2f7d5b;
  --success-soft: #e3f1e8;
  --warning: #b7791f;
  --warning-soft: #f8ebd3;
  --error: #b3261e;
  --error-soft: #f7e3e0;
  --info: #3b6e8f;
  --info-soft: #e4eef4;
}
```

- Configurar shadcn/ui con `aliases.ui = "@/shared/ui"` y `aliases.utils = "@/shared/lib/utils"`.
- Primitivas en `src/shared/ui`; compuestos reutilizables en `src/shared/components`.
- La UI propia de cada feature vive en `src/features/<feature>/components`.
- No crear barriles `index.ts` en `shared/ui`, `shared/components` ni en features. Imports directos.
- `shared` nunca importa `features`; las features consumen `shared`.

---

## 15. Do / Don't

| Do                                          | Don't                           |
| ------------------------------------------- | ------------------------------- |
| `bg-background text-foreground`             | `bg-[#F4EFE6]`                  |
| `text-muted-foreground`                     | `text-gray-500`                 |
| `bg-accent-strong text-accent-foreground`   | `bg-accent` con texto blanco    |
| `const color = { success: 'text-success' }` | `text-${color}`                 |
| `gap-4`                                     | `gap-[13px]`                    |
| `rounded-lg`                                | `rounded-[7px]`                 |
| `shadow-sm`                                 | `shadow-[0_4px_12px_#00000020]` |
| Un CTA primario                             | Tres botones primarios          |
| Icono + “Urgente”                           | Solo un badge rojo              |
| Skeleton con forma real                     | Spinner de página completa      |
| Medir contraste                             | Asumir que “se ve bien”         |

---

## 16. Checklist de PR de UI

- [ ] Usa solo tokens del design system.
- [ ] Respeta 60/30/10.
- [ ] Sin `#hex`, `rgb()`, `hsl()` ni `oklch()`.
- [ ] Sin valores arbitrarios de Tailwind (`bg-[...]`, `p-[...]`, etc.).
- [ ] Sin clases Tailwind dinámicas.
- [ ] Estados hover/focus/active/disabled/loading.
- [ ] Estado vacío y de error.
- [ ] Sin loaders de página completa; Suspense + skeleton.
- [ ] Responsive en 360, 768 y 1280 px.
- [ ] Contraste AA verificado.
- [ ] Navegación por teclado.
- [ ] `aria-label` en iconos.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Textos es/en completos.
- [ ] Sin `alert()` ni mensajes crudos de API.
- [ ] Se reutilizó un componente existente antes de crear uno nuevo.
