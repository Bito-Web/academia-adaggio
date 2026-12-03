# Migración a Vue + Vite + Tailwind + SweetAlert2

Rama `rebrand`. El objetivo es renovar el sitio sin tocar `main` (que es lo que
está publicado en https://opencdn.site/adaggio/).

## Hecho

- [x] Proyecto Vite con Vue 3 y alias `@` → `src/`
- [x] Tailwind CSS v4 (`@tailwindcss/vite`) con la paleta de la marca y Taviraj self-hosted
- [x] SweetAlert2 integrado (`src/lib/alerts.js`) y usado en galería y contacto
- [x] Carga de contenido desde `public/json/data.json` con estados de carga/error
- [x] Un componente por sección: hero, nosotros, galería, cátedras, experiencias, FAQ, ubicación, contacto, footer, cookies
- [x] Estructura preparada para `base: '/adaggio/'` y deploy en OpenCDN
- [x] `legacy/` conserva la implementación anterior como referencia

## Pendiente (renovación visual y funcional)

- [ ] Rediseño visual: layout, tipografías, animaciones, imágenes nuevas
- [ ] Reemplazar Slick (jQuery) por un carrusel propio; hoy el hero es scroll-snap
- [ ] Galería: visor con navegación y teclado (hoy es un popup de SweetAlert2 con scroll)
- [ ] Formulario de contacto: **definir backend**. El sitio anterior hacía POST a
      `./php/contact_process.php` y OpenCDN no ejecuta PHP. Opciones: endpoint en
      `server.js` del cliente, Cloudflare Worker o servicio externo; se configura
      con `VITE_CONTACT_ENDPOINT`
- [ ] Analítica de eventos (clicks en WhatsApp, envíos de formulario)
- [x] Optimizar imágenes: 11,5 MB → 2,2 MB usando Filee CLI (banners/ilustración a
      WebP, logos PNG reducidos a 1/4) y lo no usado se movió a `media/referencia/`
      (55,8 MB fuera del build). Pendiente: nuevas imágenes del rediseño, `srcset`
      y AVIF si hace falta más ahorro
- [ ] SEO: `description`/OG por sección, `sitemap.xml`, `robots.txt`
- [ ] Accesibilidad: foco visible, contraste, navegación por teclado en galería/menú
- [ ] Sanitizar HTML si el contenido deja de ser estático (`v-html` en galería y privacidad)
- [ ] Revisar entidades HTML en `data.json` (`&nbsp;`, `&copy;`): hoy se decodifican con `decodeHtml()`
- [ ] Copyright repetido en `sections.gallery.footer` y `sections.chairs.footer`: unificar en el footer
- [ ] Tests (Vitest + Playwright) si el proyecto lo amerita
- [ ] Definir si `server.js` sigue siendo el cliente de OpenCDN o si el build se
      sirve con el modo estático del host

## Decisiones tomadas

- **Sin router:** el sitio es una sola página con anclas (`#about-us`, `#gallery`, ...).
  Si aparecen páginas nuevas (ej. políticas como página propia), agregar `vue-router`
  con `createWebHistory(import.meta.env.BASE_URL)`.
- **Sin Font Awesome:** los iconos del JSON (`fa-solid fa-envelope`, ...) se mapean
  a SVG inline en `src/components/ui/AppIcon.vue`.
- **Sin jQuery/Slick:** se descartaron; el hero usa scroll-snap nativo.
- **Analytics:** `gtag` sólo se inicializa cuando la página se sirve bajo `/adaggio/`,
  para no medir las copias fuera de OpenCDN.
