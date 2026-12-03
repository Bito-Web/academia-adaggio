<script setup>
import { computed } from 'vue'

import SectionHeading from '@/components/ui/SectionHeading.vue'
import { Swal } from '@/lib/alerts'
import { assetUrl } from '@/utils/assets'

const props = defineProps({
  gallery: { type: Object, required: true },
})

const albums = computed(() => props.gallery?.albums ?? [])

/**
 * Lightbox con SweetAlert2: se arma el HTML de las fotos del álbum y se muestra
 * en un popup con scroll. TODO(rebrand): pasar a un visor con navegación
 * anterior/siguiente y teclado si el diseño final lo pide.
 */
function openAlbum(album) {
  const photos = (album.images ?? [])
    .map(
      (image) =>
        `<img src="${assetUrl(image.src)}" alt="${image.alt ?? ''}" loading="lazy" style="width:100%;border-radius:.5rem;display:block" />`,
    )
    .join('')

  Swal.fire({
    title: album.title,
    html: `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:.5rem;max-height:60vh;overflow:auto;padding-right:.25rem">${photos}</div>`,
    width: 'min(900px, 92vw)',
    background: '#fff0cf',
    color: '#2b1b1b',
    showConfirmButton: false,
    showCloseButton: true,
  })
}
</script>

<template>
  <section class="bg-champagne-soft py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-4">
      <SectionHeading :title="gallery.title" eyebrow="Eventos" />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <button
          v-for="album in albums"
          :key="album.title"
          type="button"
          class="group relative overflow-hidden rounded-2xl text-left shadow-sm transition-shadow hover:shadow-lg"
          @click="openAlbum(album)"
        >
          <img
            :src="assetUrl(album.cover)"
            :alt="album.title"
            class="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <span class="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" aria-hidden="true" />
          <span class="absolute inset-x-4 bottom-4 flex items-center justify-between text-champagne">
            <span class="text-lg font-semibold">{{ album.title }}</span>
            <span class="text-xs uppercase tracking-wide">{{ album.images?.length ?? 0 }} fotos</span>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>
