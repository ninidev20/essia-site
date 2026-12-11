# 03 · Emblema: SVG o render original

**Estado:** decisión de Ricardo

`EssiaEmblem.svelte` usa una reconstrucción SVG ligera del emblema luminoso. El render original (`essia-emblem-reference.png` en RS Brain) se ve más rico pero pesa 1,5 MB.

## Pregunta para Ricardo

¿Se queda el SVG, se usa el render original optimizado (WebP/AVIF, unos 100 KB) en el Hero, o se encarga una vectorización final?

El cambio está aislado en `EssiaEmblem.svelte`.
