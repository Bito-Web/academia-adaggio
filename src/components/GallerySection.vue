<script setup>
import SlickCarousel from '@/components/ui/SlickCarousel.vue'
import { assetUrl } from '@/utils/assets'

defineProps({
  gallery: { type: Object, required: true },
})

const emit = defineEmits(['open-album'])

const responsive = [
  { breakpoint: 991, settings: { arrows: false, dots: true } },
  { breakpoint: 768, settings: { arrows: false, dots: true, slidesToShow: 1 } },
]
</script>

<template>
  <section id="gallery" class="gallery">
    <h3 class="gallery__title title">{{ gallery.title }}</h3>

    <SlickCarousel
      class="gallery__container"
      :items="gallery.albums"
      :slides-to-show="3"
      :autoplay-speed="5000"
      :arrows="true"
      :dots="false"
      :responsive="responsive"
    >
      <template #slide="{ item }">
        <div
          class="gallery__container__album"
          :data-id="item.title"
          :style="{ backgroundImage: `url(${assetUrl(item.cover)})` }"
          @click="emit('open-album', item)"
        >
          <h4>{{ item.title }}</h4>
        </div>
      </template>
    </SlickCarousel>
  </section>
</template>
