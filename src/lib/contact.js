const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || ''

/**
 * Envía el formulario de contacto.
 *
 * El sitio anterior hacía POST a un PHP (`./php/contact_process.php`), que no
 * existe en OpenCDN (sólo Node). Mientras no haya backend, en desarrollo se
 * simula el envío; en producción falla con un mensaje claro.
 *
 * TODO(rebrand): definir el backend real (endpoint en server.js del cliente,
 * Cloudflare Worker o servicio tipo Formspree) y setear VITE_CONTACT_ENDPOINT.
 */
export async function submitContact(payload) {
  if (!ENDPOINT) {
    if (import.meta.env.DEV) {
      console.warn('[contact] VITE_CONTACT_ENDPOINT no configurado: simulo el envío', payload)
      return { ok: true, simulated: true }
    }

    throw new Error('El formulario todavía no está conectado. Escribinos por WhatsApp o correo.')
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) throw new Error(`El servidor respondió ${response.status}`)

  return response.json().catch(() => ({ ok: true }))
}
