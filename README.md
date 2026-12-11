# Arte Abierto

Galería de arte para explorar obras del Art Institute of Chicago, con búsqueda, filtros por tipo de obra y período, ficha de cada obra y favoritos.

**Sitio publicado:** https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-3/

Programación IV · Frontend y Experiencia de Usuario · UNIAJC · 2026-2

![Catálogo de Arte Abierto en escritorio](docs/evidencias/capturas/catalogo-escritorio.png)

## El problema

Un amante del arte necesita explorar y descubrir obras del Art Institute porque quiere disfrutar y aprender de arte sin tener que visitar el museo físicamente, pero actualmente no existe una forma visual, ordenada y filtrable de hacerlo en línea. Arte Abierto presenta una selección de obras de dominio público en una galería clara, que se puede buscar, filtrar por tipo de obra y período, y guardar sin crear una cuenta.

El análisis completo esta en el briefing

## Integrantes

| Nombre                      | Usuario de GitHub | Qué hizo                                                                                                                                                                                                                                                                                          |
| --------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Jimmi Antonio Calvo Hoyos] | Jantoniocalvo     | [Estructura del proyecto en Astro, layout responsive y navegación, conexión con la API del Art Institute (api.js), página de detalle, descarga de imágenes en el build, traducción de categorías, ajustes de catálogo y favoritos, publicación en gh-pages, y evidencias (capturas y Lighthouse)] |
| [Victor Izquierdo]          | [Victor1686]      | [Buscador, filtros y paginación del catálogo]                                                                                                                                                                                                                                                     |

Debe coincidir con los commits del repositorio.

## Pantallas

| Pantalla  | Ruta             | Qué hace                                                                                                |
| --------- | ---------------- | ------------------------------------------------------------------------------------------------------- |
| Inicio    | `/`              | Presenta el sitio, muestra obras destacadas, ofrece una obra aleatoria y enlaces a filtros del catálogo |
| Catálogo  | `/catalogo`      | Búsqueda, filtros por tipo de obra y período, paginación y corazón para guardar                         |
| Detalle   | `/catalogo/[id]` | Imagen, artista, fecha, técnica y botón Guardar. Una página por obra                                    |
| Favoritos | `/favoritos`     | Las obras guardadas en este navegador                                                                   |
| Contacto  | `/contacto`      | Formulario validado con JavaScript                                                                      |
| Acerca de | `/acerca-de`     | Propósito del proyecto, decisiones de diseño y créditos                                                 |
| Estados   | `/estados`       | Referencia de interfaz: cargando, con datos, vacío y error                                              |

## Datos

Las obras vienen de la [API pública del Art Institute of Chicago](https://api.artic.edu/docs/).

- Se piden **al construir el sitio** (`npm run build`), no cada vez que alguien lo abre. Por eso el sitio es estático y carga rápido.
- Solo se piden obras de **dominio público**, que son las que el museo permite descargar.
- `src/services/api.js` traduce cada obra de la API a la forma que usa el proyecto: `id`, `nombre`, `artista`, `fecha`, `categoria`, `tecnica`, `imageId`, `imagen`. El número de obras lo define `LIMITE_OBRAS`.
- `src/utils/traducciones.js` traduce la clasificación de cada obra al español. Los valores sin dato se agrupan como "Otras".
- `src/utils/periodos.js` calcula el siglo de cada obra a partir de su fecha.
- Si la API no responde, el sitio se construye con `src/data/datos-de-prueba.js` y no se cae.
- Los títulos, artistas y técnicas se muestran como los entrega el museo, en inglés.

### Imágenes

El servidor de imágenes del museo responde con error 403 a las peticiones hechas desde otros sitios. Por eso cada imagen se descarga durante el build (`src/pages/imagen/[id].jpg.js`, enviando el encabezado `Referer` del museo) y se publica como un archivo propio del sitio.

## JavaScript en el navegador

Solo donde hay interacción. El resto es HTML y CSS.

| Dónde              | Qué hace                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| Inicio             | Botón "Obra aleatoria" y filtros que llevan al catálogo ya filtrado (`?categoria=` y `?periodo=`) |
| Catálogo           | Busca (sin tildes ni mayúsculas), filtra por tipo de obra y período, pagina y dice cuántas hay    |
| Tarjetas y detalle | Guardar y quitar de favoritos, con `aria-pressed`                                                 |
| Favoritos          | Muestra solo las guardadas, guardadas en `localStorage` con la clave `arteabierto:favoritos`      |
| Contacto           | Valida cada campo, escribe el error debajo y lleva el foco al primero que está mal                |

El código compartido de favoritos está en `src/scripts/favoritos.js`, y el del catálogo en `src/scripts/catalogo.js`.

## Cómo correrlo

Necesita [Node.js](https://nodejs.org/) 22 o superior.

```bash
git clone https://github.com/Frontend-programacion-IV-UNIAJC/frontend-programacion-iv-crear-repo-group-3.git
cd frontend-programacion-iv-crear-repo-group-3
npm install
npm run dev
```

Abrir la dirección que aparece en la terminal: `http://localhost:4321/frontend-programacion-iv-crear-repo-group-3/`

| Comando           | Qué hace                                        |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo, se actualiza al guardar |
| `npm run build`   | Construye el sitio en `dist/`                   |
| `npm run preview` | Sirve `dist/` para revisarlo antes de publicar  |
| `npm run deploy`  | Construye y publica en la rama `gh-pages`       |

## Cómo se publica

El sitio se publica en GitHub Pages desde la rama `gh-pages`, que solo tiene el sitio ya construido. El código fuente está en `main`. GitHub Actions no está disponible en el repositorio, así que la publicación se hace desde el computador:

```bash
git switch main
git pull
npm install
npm run deploy
```

`npm run deploy` ejecuta `astro build` y sube la carpeta `dist/` a la rama `gh-pages` con el paquete [gh-pages](https://www.npmjs.com/package/gh-pages).

En GitHub debe estar configurado una sola vez: **Settings → Pages → Source: Deploy from a branch → Branch: `gh-pages` / `(root)`**.

| Pieza                        | Para qué sirve                                                                |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `base` en `astro.config.mjs` | Debe ser `/nombre-del-repositorio/`. Sin eso los enlaces y los estilos fallan |
| `site` en `astro.config.mjs` | La dirección de GitHub Pages de la organización                               |
| `public/.nojekyll`           | Evita que GitHub procese el sitio con Jekyll, que ignora la carpeta `_astro/` |
| `--dotfiles` en el script    | Sube `.nojekyll`, que empieza con punto                                       |

## Estructura

```text
├── docs/                    Documentación y evidencias
├── public/                  Se copia tal cual: favicon, imágenes y .nojekyll
├── src/
│   ├── components/
│   │   ├── catalogo/        Card, CardGrid, BarraDeBusqueda, Filtros, Paginacion
│   │   ├── layout/          Header, Footer
│   │   └── ui/              Boton, Etiqueta, Estado, Esqueleto
│   ├── data/                Datos de prueba, por si la API no responde
│   ├── layouts/             Layout.astro: la estructura que comparten todas las páginas
│   ├── pages/               Una página por archivo. catalogo/[id].astro crea el detalle
│   │                        e imagen/[id].jpg.js descarga las imágenes en el build
│   ├── scripts/             favoritos.js y catalogo.js
│   ├── services/            api.js: pide y adapta los datos del museo
│   ├── styles/              variables.css (colores, tipos, espacios) y global.css
│   └── utils/               periodos.js y traducciones.js
├── astro.config.mjs
└── package.json
```

## Accesibilidad

- `lang="es"`, un solo `h1` por página y títulos en orden.
- Enlace "Saltar al contenido" como primer elemento enfocable.
- Todo se puede usar con teclado, y el foco se ve (`:focus-visible`).
- Cada campo del formulario tiene su `label`. Los errores se leen con `aria-describedby` y se marcan con `aria-invalid`.
- Los botones de guardar y los filtros dicen si están activos con `aria-pressed`.
- El conteo de resultados y el mensaje de éxito usan `role="status"`: el lector de pantalla los anuncia cuando cambian.
- Las áreas táctiles miden al menos 44 px.
- Cada imagen tiene texto alternativo y tamaño declarado (`width` y `height`).

## Rendimiento

| Página    | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --------- | ----------- | ------------- | ---------------- | --- |
| Inicio    | 100         | 100           | 96               | 100 |
| Catálogo  | 99          | 100           | 96               | 100 |
| Detalle   | 99          | 100           | 96               | 100 |
| Favoritos | 100         | 100           | 96               | 100 |
| Contacto  | 99          | 100           | 96               | 100 |
| Acerca de | 100         | 100           | 96               | 100 |

Lo que se hizo para cuidar el rendimiento:

- Sitio estático: el HTML llega listo, sin esperar a la API.
- Las imágenes se descargan en el build y se sirven desde el propio sitio, con `loading="lazy"`.
- Poco JavaScript, solo en las páginas que lo necesitan.

## Decisiones

| Decisión                                       | Por qué                                                                                                     |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Astro y sitio estático                         | Las obras no cambian cada minuto. Pedirlas al construir hace el sitio rápido y GitHub Pages lo sirve gratis |
| Solo obras de dominio público                  | Son las que el museo permite descargar y mostrar                                                            |
| Imágenes descargadas en el build               | El servidor del museo rechaza las peticiones desde un navegador ajeno                                       |
| CSS propio con variables                       | Colores, tipos y espacios viven en un solo archivo                                                          |
| Favoritos en `localStorage`                    | No hace falta cuenta ni servidor                                                                            |
| El formulario no envía a ningún servidor       | El sitio es estático. Se valida y se confirma en pantalla                                                   |
| Filtros del inicio como enlaces con parámetros | Es la forma más simple de llevar al catálogo ya filtrado en un sitio estático                               |

## Créditos

- Datos e imágenes: [Art Institute of Chicago](https://api.artic.edu/), bajo su política de [acceso abierto](https://www.artic.edu/open-access).
- Hecho con [Astro](https://astro.build/).
