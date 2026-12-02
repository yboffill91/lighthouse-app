---
name: Component Design
description:
  Use before creating or modifying a React component in Lighthouse App. Forces
  an inventory of existing components, a decision between feature-owned UI and
  shared UI, a design of the component's parts and states, and reuse before
  writing new JSX.
---

# Component Design Policy

Nunca empieces escribiendo JSX. Primero **inventaria, decide y diseña**.

## 1. Inventario obligatorio

Antes de crear un componente:

1. Busca en `src/shared/ui` (primitivas shadcn).
2. Busca en `src/shared/components` (compuestos y layout).
3. Busca en `src/features/*/components` (UI propia de features).
4. Busca en `src/shared/lib` (formato, utilidades).
5. Revisa si una variante o prop de un componente existente resuelve el caso.
6. Revisa las dependencias ya instaladas antes de añadir una nueva.

Si existe algo equivalente, **reutilízalo o extiéndelo**. No dupliques.

## 2. ¿Feature o shared?

| Caso                                     | Ubicación                           |
| ---------------------------------------- | ----------------------------------- |
| Primitiva genérica sin lógica de negocio | `src/shared/ui`                     |
| Compuesto reutilizable por 2+ features   | `src/shared/components`             |
| UI que solo usa una feature              | `src/features/<feature>/components` |

Reglas:

- `shared` **nunca** importa `features`.
- Las features sí consumen `shared`.
- Ejemplo: `ReportProgress` y `AuditProgress` pueden existir por separado y
  compartir `shared/ui/progress`.
- Si un componente de dominio lo necesitan 2+ features, se promueve a
  `shared/components`.
- **Sin barriles `index.ts`.** Imports directos.

## 3. Diseño antes de código

Define por escrito (o en el plan) las partes del componente:

- Propósito en una frase.
- Dónde se usa y qué datos recibe.
- Estructura: contenedor, encabezado, cuerpo, acciones, metadatos.
- Props y variantes.
- Estados: default, hover, focus-visible, active, disabled, loading, empty,
  error, éxito.
- Comportamiento responsive (360/768/1280).
- Accesibilidad: semántica, teclado, `aria-*`, contraste.
- Textos es/en.

Si el componente supera ~150 líneas o mezcla datos + layout + interacción,
divídelo.

## 4. Composición

- Primitivas genéricas → `src/shared/ui`.
- Compuestos reutilizables → `src/shared/components`.
- UI propia → `src/features/<feature>/components`.
- No hay componentes de UI dentro de `app/`.
- `shared/ui` no contiene lógica de negocio.
- Usa `cn` para clases y `cva` para variantes.
- Sin wrappers que solo renombran props.
- **Regla de tres:** un solo uso no justifica abstracción.

## 5. Datos

- El componente no llama `fetch`.
- Recibe datos por props (SSR) o por un hook de TanStack Query (CSR).
- No dupliques lógica de scores, priorización o formato.
- No uses el índice como `key` en listas reordenables.

## 6. Calidad

- Solo tokens del design system.
- Sin `#hex`, `rgb()`, `hsl()` ni `oklch()`.
- Sin valores arbitrarios de Tailwind para color, espaciado, radios, sombras o
  tipografía.
- Severidad = color + icono + palabra.
- Toda acción asíncrona tiene loading, success y error.
- Toda lista tiene empty state.
- Skeleton con la forma del contenido final.
- Sin `alert`, `confirm` ni `prompt`.
- Sin `dangerouslySetInnerHTML` sin sanitizar.

## Checklist de entrega

- [ ] Revisé y reutilicé componentes existentes.
- [ ] Decidí correctamente entre feature-owned y shared.
- [ ] Diseñé las partes y estados antes de escribir JSX.
- [ ] Respeta las capas y `shared` no importa features.
- [ ] Sin barriles `index.ts`.
- [ ] Usa tokens, sin hex/funciones de color ni valores arbitrarios.
- [ ] Tiene estados loading/empty/error.
- [ ] Es responsive y accesible.
- [ ] Tiene textos es/en.
- [ ] Pasa lint, typecheck y tests.
