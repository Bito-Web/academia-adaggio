const decoder = typeof document !== 'undefined' ? document.createElement('textarea') : null

/**
 * Decodifica entidades HTML (&nbsp;, &copy;, &aacute;...) de textos que vienen
 * en data.json, para poder mostrarlos con interpolación normal de Vue.
 */
export function decodeHtml(value) {
  if (value == null) return ''
  if (!decoder) return String(value)

  decoder.innerHTML = String(value)
  return decoder.value
}
