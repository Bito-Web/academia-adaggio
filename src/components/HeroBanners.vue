<script setup>
import { computed, ref } from 'vue'

import AppIcon from '@/components/ui/AppIcon.vue'
import { assetUrl } from '@/utils/assets'

const props = defineProps({
  banners: { type: Object, default: () => ({}) },
})

const images = computed(() => props.banners?.images ?? [])
const current = ref(0)
const track = ref(null)

function goTo(index) {
  const total = images.value.length
  if (!total) return

  const next = (index + total) % total
  track.value?.children?.[next]?.scrollIntoView({
    behavior: 'smooth',
    inline: 'center',
    block: 'nearest',
  })
  current.value = next
}

function onScroll() {
  const el = track.value
  if (!el || !el.clientWidth) return

  current.value = Math.round(el.scrollLeft / el.clientWidth)
}
</script>

<template>
  <section class="relative bg-ink" aria-label="Imágenes destacadas">
    <div
      ref="track"
      class="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      @scroll.passive="onScroll"
    >
      <div v-for="(image, index) in images" :key="image.src" class="w-full shrink-0 snap-center">
        <img
          :src="assetUrl(image.src)"
          :alt="image.alt || 'Academia Adaggio'"
          class="h-[42vh] w-full object-cover md:h-[68vh]"
          :loading="index === 0 ? 'eager' : 'lazy'"
          :fetchpriority="index === 0 ? 'high' : 'auto'"
        />
      </div>
    </div>

    <template v-if="images.length > 1">
      <button
        type="button"
        class="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-champagne/80 p-2 text-ink shadow transition hover:bg-champagne"
        aria-label="Imagen anterior"
        @click="goTo(current - 1)"
      >
        <AppIcon name="fa-arrow-left" :size="20" />
      </button>

      <button
        type="button"
        class="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-champagne/80 p-2 text-ink shadow transition hover:bg-champagne"
        aria-label="Imagen siguiente"
        @click="goTo(current + 1)"
      >
        <AppIcon name="fa-arrow-right" :size="20" />
      </button>

      <div class="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        <button
          v-for="(image, index) in images"
          :key="`dot-${image.src}`"
          type="button"
          :class="[
            'h-2 rounded-full transition-all',
            index === current ? 'w-6 bg-champagne' : 'w-2 bg-champagne/50 hover:bg-champagne/80',
          ]"
          :aria-label="`Ir a la imagen ${index + 1}`"
          :aria-current="index === current ? 'true' : undefined"
          @click="goTo(index)"
        />
      </div>
    </template>
  </section>
</template>
