<script setup>
import SlickCarousel from '@/components/ui/SlickCarousel.vue'

defineProps({
  experiences: { type: Object, required: true },
})
</script>

<template>
  <section id="experiences" class="experiences">
    <h2 class="experiences__title title">{{ experiences.title }}</h2>

    <SlickCarousel
      class="experiences__container"
      :items="experiences.comments"
      :slides-to-show="1"
      :autoplay-speed="5000"
      :dots="true"
      :arrows="false"
    >
      <template #slide="{ item }">
        <div class="experiences__container__item">
          <div>
            <i class="fa-solid fa-user"></i>
            <p>&ldquo;{{ item.comment }}...&rdquo;</p>
            <p>...{{ item.author }}</p>
          </div>
        </div>
      </template>
    </SlickCarousel>
  </section>
</template>
