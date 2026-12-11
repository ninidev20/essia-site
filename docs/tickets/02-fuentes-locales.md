# 02 · Fuentes autohospedadas

**Estado:** listo (propuesta de Klarihel, no decidida) · **Bloqueado por:** nada

Hoy `src/app.html` carga Plus Jakarta Sans, Cormorant Garamond y JetBrains Mono desde Google Fonts. Eso manda la IP de cada visitante a Google y rompe la idea de «todo en tu navegador, sin terceros».

## Qué hacer

- Descargar los `.woff2` (las tres familias tienen licencia OFL) a `static/fonts/` con solo los pesos que se usan.
- Declarar `@font-face` en `base.css` con `font-display: swap` y quitar los `<link>` a Google.
- Incluir los archivos de licencia OFL junto a las fuentes.

## Hecho cuando

El sitio no hace ninguna petición a dominios de terceros (se comprueba en la pestaña Red).
