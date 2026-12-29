# ESSIA Site

> **La página de ESSIA se mudó.** Desde el 28 de diciembre de 2026 vive en [ninidev20.dev/essia](https://ninidev20.dev/essia/) y se edita en [ninidev20/ninidev20.dev](https://github.com/ninidev20/ninidev20.dev). Este repositorio solo mantiene la redirección desde `essia.ninidev20.dev`.

Página oficial de **ESSIA** — _«La esencia de crear»_, una familia de herramientas creativas open source centrada en la identidad, la libertad y la capacidad humana de crear.

## La familia ESSIA

| #   | Instrumento      | Disciplina                                  | Estado actual                             |
| :-- | :--------------- | :------------------------------------------ | :---------------------------------------- |
| 01  | **ESSIA Eidos**  | Edición visual y prototipado de páginas web | En desarrollo activo (primer instrumento) |
| 02  | **ESSIA Aurea**  | Ilustración vectorial                       | En horizonte (visión de la familia)       |
| 03  | **ESSIA Gaia**   | Modelado y creación 3D                      | En horizonte (visión de la familia)       |
| 04  | **ESSIA Aion**   | Animación y movimiento                      | En horizonte (visión de la familia)       |
| 05  | **ESSIA Luma**   | Edición y composición de imágenes           | En horizonte (visión de la familia)       |
| 06  | **ESSIA Chroma** | Color, tipografía y sistemas de diseño      | En horizonte (visión de la familia)       |

## Stack técnico

- **SvelteKit 3** + **Svelte 5** (modo runes estricto)
- **TypeScript 6**
- **CSS nativo** con tokens de diseño propios (`src/lib/styles/tokens.css`)
- **Pruebas unitarias** con el runner nativo de Node (`node --test`)

## Dirección visual

Implementa **Atelier Crepuscular** (crepúsculo índigo-amatista cálido `#0E091D`, luz marfil vela `#FAF5EC`, dorado suave `#F3C476` y lentes de cuarzo) complementada con el pliego editorial en alabastro cálido (`#FAF6EE`) de **Códice de Luz** y micro-instrumentos interactivos por disciplina inspirados en **Taller Abierto**.

Más detalles en [docs/DESIGN_SPEC.md](docs/DESIGN_SPEC.md).

## Scripts disponibles

```bash
# Servidor de desarrollo
bun run dev

# Comprobación de tipos Svelte y TypeScript
bun run check

# Formateo y linter (Prettier + ESLint)
bun run lint
bun run format

# Pruebas automatizadas
bun run test

# Build de producción y vista previa local
bun run build
bun run preview
```

## Estructura principal

```text
src/
├── app.html
├── lib/
│   ├── assets/favicon.svg
│   ├── components/
│   │   ├── CommunitySection.svelte
│   │   ├── DisciplineSandbox.svelte
│   │   ├── EcosystemSection.svelte
│   │   ├── EssiaEmblem.svelte
│   │   ├── HeroSection.svelte
│   │   ├── PhilosophySection.svelte
│   │   ├── ProductGlyph.svelte
│   │   ├── SiteFooter.svelte
│   │   └── SiteHeader.svelte
│   ├── data/
│   │   ├── craft-math.ts
│   │   └── ecosystem.ts
│   └── styles/
│       ├── base.css
│       └── tokens.css
└── routes/
    ├── +layout.svelte
    └── +page.svelte
tests/
└── essia.test.ts
docs/
└── DESIGN_SPEC.md
```

## Despliegue

El repo está conectado a **Cloudflare Workers Builds** (cuenta de NiniDev20, Worker `essia-site`). Cada push a `main` construye y **publica en producción**, así que todo cambio entra por rama y PR, y solo se fusiona con el visto bueno de Ricardo. No hay `deploy.yml` ni secretos en GitHub.

Gestor de paquetes: **Bun** (versión fijada en `packageManager`). Instala con `bun install`.

## Licencia

El código de esta web está bajo la [GNU Affero General Public License v3.0 o posterior](LICENSE) (`AGPL-3.0-or-later`). Si ofreces una versión modificada de este sitio como servicio en red, tienes que ofrecer su código fuente a quienes lo usen; el pie de la página enlaza este repositorio por esa razón.

El nombre ESSIA, el emblema y el wordmark `ESSIΛ` son marcas de Ricardo A. Sanjur G. y no están incluidos en esa licencia.
