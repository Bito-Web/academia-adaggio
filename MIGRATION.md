# Migración de Vanilla a Vue + Vite

Rama `rebrand`. Objetivo actual: **migrar la tecnología sin cambiar el diseño ni
el contenido**. El rediseño queda para cuando el cliente entregue los datos
actualizados.

## Hecho

- [x] Proyecto Vite con Vue 3 y alias `@` → `src/`
- [x] Tailwind CSS v4 instalado sin preflight (para no alterar el CSS heredado)
- [x] CSS del sitio portado tal cual (`legacy/css/style.css` → `src/styles/legacy.css`)
- [x] Carrusel propio compatible con Slick (sin jQuery ni Slick):
      autoplay 5 s, flechas, dots, responsive 991/768 px
- [x] Componentes por sección con el mismo markup y clases que el original
      (header con menú mobile, banners, nosotros, galería, cátedras, experiencias,
      FAQs, ubicación, footer, modal de galería/docente y preloader)
- [x] Datos desde `public/json/data.json` (misma estructura)
- [x] Imágenes optimizadas (11,5 MB → 2,5 MB) y material sin uso fuera del build
- [x] Verificado contra el sitio actual: misma geometría de secciones en desktop
      (1440 px) y mobile (390 px), mismas imágenes y modales

## Fuera de alcance (a la espera del contenido nuevo)

- [ ] Rediseño visual (imágenes, textos y estructura nuevos)
- [ ] Formulario de contacto: **definir backend**. El original posteaba a
      `./php/contact_process.php` (OpenCDN no ejecuta PHP) y además el formulario
      no se renderizaba en la página
- [ ] Políticas de privacidad como página propia (hoy eran un modal que sólo se
      abría desde ese formulario inexistente)
- [ ] Aviso de cookies / consentimiento: el código original sólo guardaba
      cookies y pedía geolocalización, sin UI
- [ ] Optimizar imágenes nuevas con Filee cuando lleguen (WebP/AVIF, `srcset`)
- [ ] SEO: `description`/OG definitivos, `sitemap.xml`, `robots.txt`
- [ ] Accesibilidad: foco visible, navegación por teclado en carrusel y modal
- [ ] Analítica de eventos (clicks en WhatsApp, etc.)

## Decisiones

- **Sin jQuery/Slick**: `src/components/ui/SlickCarousel.vue` genera las mismas
  clases `.slick-*` que espera el CSS original.
- **Tailwind sin preflight**: queda disponible para el rediseño sin resetear el
  CSS heredado.
- **Font Awesome por CDN**: mismos iconos que el sitio actual; el rediseño puede
  reemplazarlo por SVG inline.
- **Analytics**: `gtag` sólo se inicializa cuando la página se sirve bajo
  `/adaggio/`, para no medir copias fuera de OpenCDN.
- **Se omitieron** del port las partes que no producían UI (cookies,
  geolocalización, formulario de contacto y modal de privacidad inalcanzable).
