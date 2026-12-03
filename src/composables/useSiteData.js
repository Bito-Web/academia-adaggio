import { onMounted, ref } from 'vue'

const BASE_URL = import.meta.env.BASE_URL
const DATA_URL = `${BASE_URL}json/data.json`

/**
 * Carga el contenido del sitio desde `public/json/data.json`.
 * Devuelve estado reactivo para poder mostrar skeleton / error / reintentar.
 */
export function useSiteData() {
  const data = ref(null)
  const pending = ref(false)
  const error = ref(null)

  async function load() {
    if (pending.value) return

    pending.value = true
    error.value = null

    try {
      const response = await fetch(DATA_URL, { cache: 'no-cache' })
      if (!response.ok) throw new Error(`El servidor respondió ${response.status}`)
      data.value = await response.json()
    } catch (cause) {
      error.value = cause instanceof Error ? cause : new Error(String(cause))
    } finally {
      pending.value = false
    }
  }

  onMounted(load)

  return { data, pending, error, reload: load }
}
