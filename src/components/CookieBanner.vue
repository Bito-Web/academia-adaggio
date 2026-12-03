<script setup>
import { onMounted, ref } from 'vue'

// Se mantiene la misma clave que usaba el sitio anterior para no volver a
// preguntar a los visitantes que ya habían aceptado.
const STORAGE_KEY = 'accepted_cookies'

const visible = ref(false)

onMounted(() => {
  visible.value = window.localStorage.getItem(STORAGE_KEY) === null
})

function accept() {
  window.localStorage.setItem(STORAGE_KEY, 'true')
  visible.value = false
}
</script>

<template>
  <div
    v-if="visible"
    class="fixed inset-x-0 bottom-0 z-50 border-t border-brown/30 bg-champagne/95 px-4 py-4 backdrop-blur"
    role="region"
    aria-label="Aviso de cookies"
  >
    <div class="mx-auto flex max-w-6xl flex-col gap-3 text-sm md:flex-row md:items-center md:justify-between">
      <p class="text-ink/80">Usamos cookies para mejorar tu experiencia en el sitio.</p>

      <button
        type="button"
        class="self-start rounded-full bg-bordeaux px-5 py-2 font-medium text-champagne transition-colors hover:bg-bordeaux-dark md:self-auto"
        @click="accept"
      >
        Aceptar
      </button>
    </div>
  </div>
</template>
