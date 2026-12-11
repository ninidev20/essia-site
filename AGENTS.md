# Guía para agentes · essia-site

Web oficial de ESSIA, familia de herramientas creativas open source de NiniDev20.

## Reglas del proyecto

- **Publicar = fusionar a `main`.** Cloudflare Workers Builds despliega cada push a `main` en producción. Trabaja en ramas y PR; no fusiones sin el visto bueno de Ricardo.
- **Bun** es el gestor de paquetes (versión fijada en `packageManager`, decisión de Ricardo del 2026-12-11). No agregues `package-lock.json`, `pnpm-lock.yaml` ni `yarn.lock`.
- **Licencia:** el sitio es `AGPL-3.0-or-later` (decisión de Ricardo, 2026-12-11). Los paquetes NPM de ESSIA van con `MPL-2.0`. El pie debe seguir enlazando el código fuente.
- **NiniDev20 y R. Sanjur son mundos separados:** nada de RS ID, RS Pay, `rsanjur-dev` ni sus cuentas.
- **Honestidad editorial:** ningún producto se presenta como terminado; solo Eidos está «en desarrollo activo» y el resto «en horizonte». Lo protege `tests/essia.test.ts`.
- **CSS nativo** con los tokens de `src/lib/styles/tokens.css`; sin Tailwind ni librerías de componentes.

## Antes de pedir revisión

```bash
bun install --frozen-lockfile
bun run check
bun run lint
bun run test
bun run build
```

Y revisa en navegador real a 320, 360, 390 y 1280 px. Di qué verificaste y qué no.

## Dónde está cada cosa

- Diseño y decisiones visuales: `docs/DESIGN_SPEC.md`.
- Trabajo pendiente: `docs/tickets/` (un archivo por ticket, con sus bloqueos).
- Estado de la última sesión: `HANDOFF.md`.
