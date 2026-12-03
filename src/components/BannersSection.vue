<script setup>
import SlickCarousel from '@/components/ui/SlickCarousel.vue'
import { assetUrl } from '@/utils/assets'

defineProps({
  banners: { type: Object, required: true },
})

const responsive = [
  { breakpoint: 991, settings: { arrows: false, dots: true } },
  { breakpoint: 768, settings: { arrows: false, dots: true, slidesToShow: 1 } },
]
</script>

<template>
  <section id="banners" class="banners">
    <SlickCarousel
      class="banners__container"
      :items="banners.images"
      :slides-to-show="1"
      :autoplay-speed="5000"
      :arrows="true"
      :dots="false"
      :responsive="responsive"
    >
      <template #slide="{ item }">
        <img :src="assetUrl(item.src)" :alt="item.alt" />
      </template>
    </SlickCarousel>
  </section>
</template>
