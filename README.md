# Academia Adaggio

Sitio de la Academia Adaggio (Valencia, Carabobo).

- **Producción:** https://opencdn.site/adaggio/
- **`main`:** sitio estático original (HTML + CSS + jQuery). Es lo que está publicado hoy.
- **`rebrand`:** migración a **Vue 3 + Vite + Tailwind CSS + SweetAlert2** con el
  **mismo diseño y contenido** que el sitio actual.

## Requisitos

- Node.js 20.19+ (probado con Node 26)
- npm 10+

## Scripts

```bash
npm install     # instalar dependencias
npm run dev     # http://localhost:5173/adaggio/
npm run build   # build de producción en dist/
npm run preview # previsualizar el build
```

> `base` está fijado en `/adaggio/` (`vite.config.js`), igual que en producción.

## Estructura

```text
index.html               # entry de Vite (meta, canonical, gtag, Font Awesome CDN)
src/
  main.js                # bootstrap de Vue
  App.vue                # composición de secciones + modal
  style.css              # Tailwind (sin preflight) + CSS del sitio
  styles/
    legacy.css           # legacy/css/style.css portado (rutas de fuentes ajustadas)
    slick.css            # CSS original de Slick (customizado por el sitio)
    slick-theme.css      # flechas y dots del carrusel
    slider.css           # base propia del carrusel + loader
  assets/fonts/          # Taviraj (Black y BlackItalic, como el sitio original)
  assets/slick/          # fuentes de flechas y ajax-loader.gif
  components/            # una sección por componente + SiteModal + Preloader
  composables/           # useSiteData (fetch del JSON)
  utils/                 # assetUrl
public/
  json/data.json         # contenido del sitio
  assets/                # imágenes optimizadas (WebP + logos reducidos)
  fav-icon.png, ajax-loader.gif
media/referencia/        # material viejo que no se publica (ver media/README.md)
legacy/                  # implementación anterior, sólo referencia
server.js                # cliente Node que usa OpenCDN (no se toca en el build)
```

## Diferencias con el sitio original

- **Sin jQuery ni Slick.** `src/components/ui/SlickCarousel.vue` reproduce el
  markup (`.slick-slider`, `.slick-track`, `.slick-slide`, dots y flechas) y el
  comportamiento (autoplay 5 s, responsive en 991/768 px), así que el CSS
  original sigue aplicando igual.
- **Mismo CSS.** `src/styles/legacy.css` es una copia del `style.css` anterior;
  sólo se ajustaron las rutas de las fuentes y una imagen de fondo.
- **Font Awesome por CDN**, igual que antes (los iconos vienen del `data.json`).
- **FAQs animadas**: el acordeón abre y cierra con una transición de 0,35 s
  (`src/styles/faqs.css`); el original cambiaba de `display` de golpe. Respeta
  `prefers-reduced-motion`.
- **No se portó** el código de cookies/geolocalización del original: no dibujaba
  ninguna UI y pedía permisos de ubicación.
- **El formulario de contacto** del original era código muerto (no se renderizaba
  en la página), así que queda pendiente para cuando llegue el contenido nuevo.
- **SweetAlert2** está instalado y `src/lib/alerts.js` queda listo, sin uso
  todavía: lo va a usar el rediseño.

## Deploy en OpenCDN

El sitio se sirve desde `/server/www/opencdn_site/adaggio/`; `server.js` es el
cliente Node que levanta OpenCDN y sirve los estáticos con fallback SPA.

```bash
npm run build
rsync -av --delete --exclude server.js dist/ ssh-remote:/server/www/opencdn_site/adaggio/
```

Importante: se copia **`dist/`**, no el código fuente, y **no borrar
`server.js`** (por eso el `--exclude`).

## Estado

Ver [MIGRATION.md](MIGRATION.md).
