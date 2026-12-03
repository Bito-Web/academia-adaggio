<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import { assetUrl } from '@/utils/assets'

defineProps({
  footer: { type: Object, required: true },
})

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-ink text-champagne">
    <div class="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
      <div>
        <img
          :src="assetUrl(footer.logo?.src)"
          :alt="footer.logo?.alt || 'Academia Adaggio'"
          class="h-12 w-auto"
          loading="lazy"
        />
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-champagne/70">
          Academia de formación musical en Valencia, Carabobo.
        </p>
      </div>

      <div>
        <h2 class="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brown">Contacto</h2>
        <ul class="space-y-2 text-sm">
          <li v-for="item in footer.contact" :key="item.href">
            <a
              :href="item.href"
              :target="item.target"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-champagne/80 transition-colors hover:text-champagne"
            >
              <AppIcon :name="item.icon" :size="16" />
              {{ item.title }}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brown">Redes</h2>
        <ul class="flex flex-wrap gap-3">
          <li v-for="item in footer.social" :key="item.href">
            <a
              :href="item.href"
              :target="item.target"
              rel="noopener noreferrer"
              :aria-label="item.title"
              class="flex h-10 w-10 items-center justify-center rounded-full bg-champagne/10 transition-colors hover:bg-bordeaux"
            >
              <AppIcon :name="item.icon" :size="18" />
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-champagne/10 py-4 text-center text-xs text-champagne/50">
      © {{ year }} Academia Adaggio. Todos los derechos reservados.
    </div>
  </footer>
</template>
