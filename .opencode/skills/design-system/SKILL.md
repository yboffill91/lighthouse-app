---
name: Design System
description:
  Use when building or reviewing any Lighthouse App UI, choosing colors,
  typography, spacing, components, states, or accessibility. Enforces the
  3-color 60/30/10 visual contract and the design-system tokens.
---

# Design System Policy

Aplica estas reglas a **cualquier** cambio visual en Lighthouse App.

## Fuentes de verdad

1. Lee `DESIGN.md` en la raíz para el contrato rápido.
2. Lee `docs/design/design-system.md` para el detalle completo.
3. Lee `docs/design/ux-flows.md` si el cambio afecta un flujo.

Si una regla de este skill contradice los documentos, gana el documento y
actualízalo.

## Sistema de 3 colores

| Familia | Rol                  | Proporción | Token       |
| ------- | -------------------- | ---------- | ----------- |
| Neutral | Fondos y superficies | 60%        | `--neutral` |
| Primary | Texto y estructura   | 30%        | `--primary` |
| Accent  | CTA y señal          | 10%        | `--accent`  |

- CTA y enlaces con contraste: `accent-strong`.
- Semánticos: `success`, `warning`, `error`, `info` y sus `-soft`.
- Prohibido un cuarto color de marca.
- Prohibido `#hex`, `rgb()`, `hsl()`, `oklch()`, `text-gray-*` o cualquier
  color fuera de tokens.
- Prohibido cualquier valor arbitrario de Tailwind para color, espaciado,
  radios, sombras o tipografía (`bg-[#...]`, `p-[13px]`, `rounded-[7px]`,
  `shadow-[...]`, `text-[15px]`).
- Los tokens de `src/app/globals.css` son la única fuente de verdad.

## Reglas obligatorias

1. Usa solo tokens Tailwind del tema (`bg-background`, `text-foreground`,
   `bg-accent-strong`, etc.).
2. No uses funciones de color ni valores arbitrarios de Tailwind.
3. No interpolaciones dinámicas: nada de `text-${color}` ni `col-span-${n}`.
4. Una sola CTA primaria por vista.
5. Severidad = color + icono + palabra. Nunca solo color.
6. Tipografía: Bricolage Grotesque para display, DM Sans para body, JetBrains
   Mono para datos.
7. Espaciado base 4 px, radios y sombras consistentes.
8. Touch targets ≥ 44×44 px; inputs de 16 px en móvil.
9. Contraste AA mínimo.
10. Respeta `prefers-reduced-motion`.
11. Todo componente tiene estados: hover, focus-visible, active, disabled,
    loading, vacío y error cuando aplique.

## Componentes

- Primitivas: `src/shared/ui`.
- Compuestos reutilizables: `src/shared/components`.
- UI propia de una feature: `src/features/<feature>/components`.
- `shared` nunca importa `features`; las features sí consumen `shared`.
- Sin barriles `index.ts`; imports directos.

## Carga por página

Cada página declara su estrategia; no se aplica PPR/streaming por reflejo.

| Página                  | Estrategia                         |
| ----------------------- | ---------------------------------- |
| Home                    | Static / prerender                 |
| Landing informativa     | Static / prerender                 |
| Formulario de auditoría | Static shell + interacción cliente |
| Ejecución de auditoría  | Dinámica                           |
| Resultado de auditoría  | Dinámica + streaming               |
| Historial               | Dinámica según sesión              |
| Reporte público         | Dinámica + cache controlado        |

- Skeleton con la forma del contenido final.
- Prohibido el loader de página completa.
- Prohibido usar spinner genérico como `fallback` de `<Suspense>`.

## Checklist antes de terminar

- [ ] Solo tokens.
- [ ] Proporción 60/30/10.
- [ ] Sin hex, rgb, hsl, oklch ni valores arbitrarios.
- [ ] Sin clases dinámicas.
- [ ] Sin barriles `index.ts`.
- [ ] Una CTA primaria.
- [ ] Estados completos.
- [ ] Skeleton con forma final.
- [ ] Responsive 360/768/1280.
- [ ] Contraste AA.
- [ ] Teclado y `aria-label`.
- [ ] `prefers-reduced-motion`.
- [ ] Textos es/en.
