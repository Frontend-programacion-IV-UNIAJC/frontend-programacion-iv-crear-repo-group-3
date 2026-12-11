## Evidencias

Capturas del sitio construido (npm run build y npm run preview) y los informes de Lighthouse sobre la página publicada.

## Capturas

Escritorio a 1280 px. Móvil a 375 px. El catálogo también a 320 px, el teléfono más angosto que se usa hoy.

| Pantalla | Escritorio | Móvil |
| --- | --- | --- |
| Inicio | [ver](./capturas/inicio-escritorio.png) | [ver](./capturas/inicio-movil.png) |
| Catálogo | [ver](./capturas/catalogo-escritorio.png) | [ver](./capturas/catalogo-movil.png) · [320 px](./capturas/catalogo-320.png) |
| Favoritos | [ver](./capturas/favoritos-escritorio.png) | [ver](./capturas/favoritos-movil.png) |
| Detalle | [ver](./capturas/detalle-escritorio.png) | [ver](./capturas/detalle-movil.png) |
| Contacto | [ver](./capturas/contacto-escritorio.png) | [ver](./capturas/contacto-movil.png) |
| Acerca de | [ver](./capturas/acerca-de-escritorio.png) | [ver](./capturas/acerca-de-movil.png) |
| Página no encontrada | [ver](./capturas/404-escritorio.png) | [ver](./capturas/404-movil.png) |
## Lighthouse

Modo móvil, que es el más exigente, sobre la página publicada el 4 de diciembre de 2026. Para ver un informe, descargue el archivo .html y ábralo en el navegador.
| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | INFORME|
| --------- | ----------- | ------------- | ---------------- | --- |--------|
| Inicio | 100 | 100 | 96 | 100 |[inicio.html](./lighthouse/inicio.html)|
| Catálogo | 99 | 100 | 96 | 100 |[catalogo.html](./lighthouse/catalogo.html)|
| Detalle | 99 | 100 | 96 | 100 |[detalle.html](./lighthouse/contacto.html)|
| Favoritos | 100 | 100 | 96 | 100 |[favoritos.html](./lighthouse/favoritos.html)|
| Contacto | 99 | 100 | 96 | 100 |[contacto.html](./lighthouse/contacto.html)|
| Acerca de | 100 | 100 | 96 | 100 |[acerca-de.html](./lighthouse/acerca-de.html)|

## Cómo se sacan

En Chrome, con el sitio publicado abierto: F12 → Lighthouse → Mobile → Analyze page load. Después, el menú de los tres puntos → Save as HTML.
