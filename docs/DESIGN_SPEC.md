# ESSIA Site — Especificación Visual y Decisiones Técnicas

## 1. Dirección visual aprobada

La primera versión de `essia-site` implementa la síntesis aprobada por Ricardo:

- **Base principal — Atelier Crepuscular**:
  - Superficies crepusculares cálidas (`#0E091D`, `#17112B`, `#0B0718`), evitando negro puro (`#000000`) y evitando tarjetas moradas saturadas típicas de SaaS.
  - Luz protagonista cálida: blanco vela (`#FAF5EC`) y dorado suave (`#F3C476` / `#FFF4DA`) como señal de calor humano, foco y desarrollo activo.
  - Violeta y lavanda (`#9B6BFF` / `#C9B3FF`) reservados para refracción óptica, arcos orbitales y estado latente de los productos en horizonte.
- **Contrapunto editorial — Códice de Luz**:
  - Capítulo completo de **Filosofía y Open Source** sobre papel alabastro cálido (`#FAF6EE` / `#F2ECE1`) con tinta obsidiana violeta (`#1B1429`, contraste AAA), divisores de `1px` y acentos puntuales en serif cursiva (_Cormorant Garamond Italic_) para conceptos humanos (_«luz»_, _«identidad»_, _«raíz»_, _«nunca al revés»_).
- **Microinteracción táctil — Taller Abierto**:
  - Dentro del visor focal del ecosistema, cada uno de los seis instrumentos incorpora un **micro-instrumento SVG interactivo y ligero** (`DisciplineSandbox.svelte`) que representa su disciplina sin recurrir a capturas ficticias de software inacabado.

## 2. Sistema de tokens (`src/lib/styles/tokens.css`)

- **Superficies crepusculares**: `--essia-twilight-950` (`#0b0718`), `--essia-twilight-900` (`#0e091d`), `--essia-twilight-800` (`#17112b`).
- **Lentes de cuarzo**: `--essia-quartz-surface` (`rgba(250, 245, 236, 0.038)`), bordes especulares suaves (`--essia-quartz-border`, `--essia-quartz-border-gold`).
- **Superficies alabastro**: `--essia-alabaster-100` (`#faf6ee`), `--essia-alabaster-200` (`#f2ece1`), `--essia-alabaster-border` (`#dfd6c6`).
- **Tipografía (open source con fallbacks del sistema)**:
  - Sans principal: `Plus Jakarta Sans` (`--font-sans`).
  - Serif editorial para acentos: `Cormorant Garamond` (`--font-serif`).
  - Monoespaciada para estados e índices: `JetBrains Mono` (`--font-mono`).

## 3. Decisiones técnicas clave

1. **CSS nativo sin Tailwind ni librerías UI**: Alineado con los estándares de ingeniería del proyecto y con la filosofía de oficio artesanal de ESSIA. Todos los tokens viven en `src/lib/styles/tokens.css` y las utilidades base en `src/lib/styles/base.css`.
2. **Svelte 5 en modo runes estricto**: Todos los componentes utilizan `$props()`, `$state()`, `$derived()` y `$props.id()` (para evitar colisiones de IDs en gradientes SVG cuando `<EssiaEmblem />` se monta múltiples veces).
3. **Emblema y glifos en SVG multicapa nativo**:
   - `EssiaEmblem.svelte` reconstruye en vector el emblema luminoso (lazo infinito, llama ascendente, núcleo dorado, arcos orbitales y wordmark `ESSIΛ` con `Є` curva y `✦` interior), pesando pocos kilobytes y adaptándose a cualquier DPI.
   - `favicon.svg` reemplaza el icono por defecto de Svelte por el emblema propio de ESSIA.
4. **Matemática pura y verificable para micro-instrumentos (`src/lib/data/craft-math.ts`)**:
   - Las curvas Bézier de _Aurea_, la proyección 3D del octaedro de _Gaia_, los anillos cinéticos de _Aion_, la refracción de _Luma_ y el balance armónico de _Chroma_ se calculan mediante funciones puras en TypeScript sin dependencias externas ni WebGL pesado.
5. **Honestidad radical de disponibilidad**:
   - `ESSIA_PRODUCTS` modela explícitamente `DevelopmentStatus = 'active-development' | 'horizon'`.
   - Solo **ESSIA Eidos** tiene estado `active-development`; los otros cinco instrumentos (**Aurea, Gaia, Aion, Luma, Chroma**) tienen estado `horizon` y notas explícitas indicando que su desarrollo aún no ha comenzado. Esta invariante está cubierta por pruebas automatizadas en `tests/essia.test.ts`.
6. **Subpath imports `#lib/*.js`**:
   - Se respetó la configuración nativa de `package.json` (`"#lib/*": "./src/lib/*"`) usando extensiones `.js` en importaciones TypeScript para compatibilidad estricta con `svelte-check` y TypeScript 6.
7. **Accesibilidad y movimiento reducido**:
   - Enlace de salto al contenido principal (`.skip-link`), landmarks semánticos, `aria-pressed` en lentes y ejes, `aria-live="polite"` en el visor focal, cierre de menú móvil con `Escape` y desactivación completa de animaciones bajo `@media (prefers-reduced-motion: reduce)`.
