# HANDOFF — ESSIA Site

## Actualización 2026-12-11, más tarde (Klarihel, rama `chore/bun`)

- Ricardo volvió a elegir **Bun** para todo: `bun.lock`, `packageManager: bun@1.4.4`, sin `package-lock.json` ni `.npmrc`. Los comandos de abajo se corren con `bun run`.

## Actualización 2026-12-11 (Claude, rama `chore/agpl-npm-enlaces`)

- Licencia cambiada de MIT a **AGPL-3.0-or-later** por decisión de Ricardo (2026-12-11). El pie enlaza la licencia y el código fuente. Test: `tests/license.test.ts`.
- Gestor cambiado a **npm** (regla de Ricardo del 2026-12-09): `package-lock.json`, `packageManager: npm@10.9.9`, sin `bun.lock`.
- `AGENTS.md` con las reglas del repo y `docs/tickets/` con el trabajo pendiente.
- Ya resueltos de la lista de abajo: enlaces reales (punto 2), adaptador Cloudflare (punto 4) y commit inicial (punto 5). El sitio ya está desplegado por Workers Builds desde `main`.
- Sigue pendiente: QA visual en navegador real (ticket 01).

---

## Sesión original 2026-12-09 (Primera Versión Completa)

**Fecha:** 2026-12-09  
**Agente implementador:** Gemini Neon (Antigravity)  
**Estado:** Primera versión funcional completa implementada, verificada por build/tipos/lint/pruebas y lista para revisión visual humana o del siguiente agente. No desplegada ni publicada.

---

## 1. Qué se implementó

Se construyó la primera versión completa de la landing oficial de **ESSIA** siguiendo la dirección visual aprobada (**Atelier Crepuscular** + capítulo editorial marfil de **Códice de Luz** + micro-instrumentos interactivos de **Taller Abierto**):

- **Sistema de diseño en CSS nativo** (`src/lib/styles/tokens.css`, `src/lib/styles/base.css`): paleta completa sin negro puro ni tarjetas moradas SaaS, escala tipográfica fluida, foco accesible y soporte a `prefers-reduced-motion`.
- **Identidad visual vectorial** (`src/lib/components/EssiaEmblem.svelte`, `src/lib/assets/favicon.svg`, `src/lib/components/ProductGlyph.svelte`): reconstrucción SVG multicapa del emblema luminoso y wordmark `ESSIΛ`, favicon propio y seis glifos geométricos originales.
- **Navegación Optical Dock responsive** (`src/lib/components/SiteHeader.svelte`): cápsula flotante translúcida con indicador honesto `Eidos · En desarrollo` y menú móvil accesible (cierre con `Escape`, `aria-expanded`, `aria-controls`).
- **Hero axial luminoso** (`src/lib/components/HeroSection.svelte`): emblema respirando suavemente, lema _«La esencia de crear»_, propuesta de valor humana, CTAs, resumen transparente del estado actual y horizonte orbital SVG.
- **Ecosistema interactivo — Ignición Progresiva** (`src/lib/components/EcosystemSection.svelte`, `src/lib/components/DisciplineSandbox.svelte`, `src/lib/data/craft-math.ts`):
  - Presentación honesta de **Eidos** (_En desarrollo activo_) y de **Aurea, Gaia, Aion, Luma y Chroma** (_En horizonte · Visión de la familia_).
  - Visor focal dinámico con micro-instrumentos SVG interactivos para las seis disciplinas (ejes conceptuales de Eidos, curva Bézier de Aurea, octaedro 3D proyectado de Gaia, ondas de fase de Aion, planos de refracción de Luma y balance armónico de Chroma).
  - Seis lentes de cuarzo con iluminación especular sutil por proximidad del puntero (`--mx`, `--my`).
- **Filosofía y Open Source en pliego alabastro** (`src/lib/components/PhilosophySection.svelte`): transición a `#FAF6EE` con contraste AAA, pilares filosóficos y principios de software abierto.
- **Comunidad y Footer** (`src/lib/components/CommunitySection.svelte`, `src/lib/components/SiteFooter.svelte`): invitación abierta a contribuir en diseño/código y mención discreta del origen comunitario vinculado a **NiniDev20** manteniendo independencia visual total.
- **Datos tipados y pruebas unitarias** (`src/lib/data/ecosystem.ts`, `tests/essia.test.ts`): validación de los 6 productos, invariante de disponibilidad honesta y matemática geométrica pura.

---

## 2. Verificaciones ejecutadas

| Comprobación         | Comando                       | Resultado                                    |
| :------------------- | :---------------------------- | :------------------------------------------- |
| Tipos Svelte / TS    | `npm run check`               | ✅ 0 errores, 0 warnings                     |
| Formato y lint       | `npm run lint`                | ✅ Prettier + ESLint limpios                 |
| Pruebas unitarias    | `npm test`                    | ✅ 7/7 pruebas aprobadas (2 suites)          |
| Build de producción  | `npm run build`               | ✅ Compilación SSR + cliente exitosa         |
| Smoke test SSR local | `curl http://127.0.0.1:4173/` | ✅ HTML renderizado con todas las secciones  |
| QA visual en Chrome  | Subagente `browser`           | ⚠️ Pendiente (ver bloqueos/pendientes abajo) |

---

## 3. Decisiones y supuestos documentados

Todas las decisiones visuales y técnicas están detalladas en [docs/DESIGN_SPEC.md](docs/DESIGN_SPEC.md). Decisiones menores tomadas de forma autónoma:

- **Enlaces externos de comunidad / GitHub**: Como todavía no se entregaron URLs definitivas de repositorio público, Discord o organización GitHub de ESSIA, los botones y enlaces navegan por anclas internas válidas (`#ecosistema`, `#filosofia`, `#open-source`, `#comunidad`) sin inventar enlaces rotos ni URLs ficticias.
- **Adaptador SvelteKit**: Se conservó `@sveltejs/adapter-auto` tal como venía en `vite.config.ts` porque no se autorizó configurar ni desplegar en Cloudflare Workers todavía.
- **Tipografía**: Se cargan `Plus Jakarta Sans`, `Cormorant Garamond` y `JetBrains Mono` desde Google Fonts con `display=swap` y pilas de respaldo del sistema; si en el futuro se desea cero peticiones externas por privacidad/offline, conviene autohospedar los `.woff2` en `static/fonts/`.

---

## 4. Pendiente para el siguiente agente / revisión

1. **Inspección visual en navegador real (escritorio y móvil 360/390 px)**: En este entorno Chrome no tenía depuración remota activa (`DevToolsActivePort` ausente), por lo que no se pudieron tomar capturas reales. Ejecutar `npm run dev` o `npm run preview` y revisar contraste, espaciados y microinteracciones en escritorio y móvil.
2. **Conectar enlaces reales de GitHub y Comunidad**: Cuando Ricardo/Arais confirmen las URLs oficiales (repositorio de `essia-site`, repositorio de `eidos`, enlace de comunidad), añadir los enlaces externos en `SiteHeader.svelte`, `CommunitySection.svelte` y `SiteFooter.svelte`.
3. **Evaluar asset raster vs. SVG del emblema**: Actualmente `EssiaEmblem.svelte` usa una reconstrucción vectorial SVG ligera. Si Ricardo prefiere exhibir el render luminoso PNG/WebP original en el Hero (o una versión vectorizada final refinada por diseñador), el cambio está aislado exclusivamente en `EssiaEmblem.svelte`.
4. **Adaptador de despliegue (cuando se autorice)**: Configurar `@sveltejs/adapter-cloudflare` y `wrangler.jsonc` únicamente cuando el orquestador/Ricardo autoricen despliegue.
5. **Commit inicial en Git**: El repositorio no tenía commits previos y no se realizó `git commit` ni `git push` para dejar la revisión limpia al orquestador.
