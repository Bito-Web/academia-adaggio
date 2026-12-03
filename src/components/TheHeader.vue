<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

import AppIcon from '@/components/ui/AppIcon.vue'
import { assetUrl } from '@/utils/assets'

defineProps({
  header: { type: Object, required: true },
})

const open = ref(false)
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 8
}

function closeMenu() {
  open.value = false
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-40 border-b transition-colors duration-300',
      scrolled
        ? 'border-brown/20 bg-champagne/95 shadow-sm backdrop-blur'
        : 'border-transparent bg-champagne/80 backdrop-blur-sm',
    ]"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
      <a href="#banners" class="flex items-center" aria-label="Ir al inicio" @click="closeMenu">
        <img
          :src="assetUrl(header.logo?.src)"
          :alt="header.logo?.alt || 'Academia Adaggio'"
          class="h-10 w-auto md:h-12"
        />
      </a>

      <nav class="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
        <a
          v-for="item in header.menu"
          :key="item.href"
          :href="item.href"
          :target="item.target"
          class="text-sm font-medium uppercase tracking-wide text-ink/80 transition-colors hover:text-bordeaux"
        >
          {{ item.title }}
        </a>
      </nav>

      <button
        type="button"
        class="rounded-full p-2 text-ink/80 transition-colors hover:bg-brown/10 hover:text-bordeaux md:hidden"
        :aria-expanded="open"
        aria-controls="menu-movil"
        :aria-label="open ? 'Cerrar menú' : 'Abrir menú'"
        @click="open = !open"
      >
        <AppIcon :name="open ? 'fa-xmark' : 'fa-bars'" :size="24" />
      </button>
    </div>

    <nav
      v-if="open"
      id="menu-movil"
      class="border-t border-brown/20 bg-champagne md:hidden"
      aria-label="Navegación principal móvil"
    >
      <a
        v-for="item in header.menu"
        :key="`movil-${item.href}`"
        :href="item.href"
        :target="item.target"
        class="block px-5 py-3 text-sm font-medium uppercase tracking-wide text-ink/80 transition-colors hover:bg-brown/10 hover:text-bordeaux"
        @click="closeMenu"
      >
        {{ item.title }}
      </a>
    </nav>
  </header>
</template>
