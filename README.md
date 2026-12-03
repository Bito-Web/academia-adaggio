# Academia Adaggio

Sitio de la Academia Adaggio (Valencia, Carabobo).

- **Producción:** https://opencdn.site/adaggio/
- **Rama `main`:** sitio estático original (HTML + CSS + jQuery), es lo que está publicado hoy.
- **Rama `rebrand`:** migración a **Vue 3 + Vite + Tailwind CSS + SweetAlert2**.

## Requisitos

- Node.js 20.19+ (probado con Node 26)
- npm 10+

## Scripts

```bash
npm install     # instalar dependencias
npm run dev     # servidor de desarrollo en http://localhost:5173/adaggio/
npm run build   # build de producción en dist/
npm run preview # previsualizar el build
```

> El `base` está fijado en `/adaggio/` (`vite.config.js`), así que en desarrollo
> el sitio vive en `http://localhost:5173/adaggio/`, igual que en producción.

## Estructura

```text
index.html               # entry de Vite (canonical, OG, gtag)
src/
  main.js                # bootstrap de Vue
  App.vue                # composición de secciones
  style.css              # Tailwind + @font-face + tema de marca
  assets/fonts/          # Taviraj (self-hosted, la hashea Vite)
  components/            # una sección = un componente
  composables/           # useSiteData (fetch del JSON)
  lib/                   # alerts (SweetAlert2) y contacto
  utils/                 # assetUrl, decodeHtml
public/
  json/data.json         # contenido del sitio
  assets/                # imágenes optimizadas (WebP + logos reducidos)
  fav-icon.png
media/referencia/        # material viejo que no se publica (ver media/README.md)
legacy/                  # implementación anterior, sólo referencia
server.js                # cliente Node que usa OpenCDN (no se toca en el build)
```

## Contenido

El contenido sigue viviendo en `public/json/data.json` con la misma estructura
que antes (`header`, `sections`, `footer`). `useSiteData()` lo carga con
`fetch(import.meta.env.BASE_URL + 'json/data.json')`.

Las rutas de imágenes dentro del JSON son relativas (`./assets/images/...`) y se
resuelven con `assetUrl()`, que les agrega el `base` del sitio.

## Deploy en OpenCDN

El sitio se sirve desde `/server/www/opencdn_site/adaggio/`; `server.js` es el
cliente Node que OpenCDN levanta y que sirve los estáticos con fallback SPA.

```bash
npm run build
rsync -av --delete --exclude server.js dist/ usuario@servidor:/server/www/opencdn_site/adaggio/
```

Importante: **no borrar `server.js`** de esa carpeta (por eso el `--exclude`).
OpenCDN detecta el cliente en segundos, sin reiniciar el contenedor.

## Estado

Ver [MIGRATION.md](MIGRATION.md) para el checklist de la renovación.
