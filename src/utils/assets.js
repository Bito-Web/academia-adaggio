const BASE_URL = import.meta.env.BASE_URL

/**
 * Resuelve rutas de `public/json/data.json` (ej. "./assets/images/x.png")
 * contra la base del sitio, para que funcionen en dev y en el build.
 */
export function assetUrl(path) {
  if (!path) return ''
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path

  return `${BASE_URL}${String(path).replace(/^\.?\//, '')}`
}

/**
 * URL de un archivo servido desde `public/` (alias semántico de assetUrl).
 */
export function publicUrl(path) {
  return assetUrl(path)
}
