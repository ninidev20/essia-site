# 01 · QA visual en navegador real

**Estado:** listo · **Bloqueado por:** nada

Nadie ha visto el sitio en un navegador real todavía (los agentes anteriores no tenían Chrome con depuración).

## Qué hacer

- Revisar a 320, 360, 390, 768 y 1280 px: sin desborde horizontal, textos legibles, menú móvil abre y cierra (también con Escape).
- Revisar las microinteracciones de las seis lentes con mouse, teclado y táctil.
- Probar con `prefers-reduced-motion: reduce`.
- Medir contraste del texto sobre el fondo índigo y sobre el pliego marfil (objetivo del spec: 7:1 en párrafos).

## Hecho cuando

Hay capturas de cada ancho en el PR y los problemas encontrados están corregidos o abiertos como tickets.
