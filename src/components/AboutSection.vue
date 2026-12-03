<script setup>
import { assetUrl } from '@/utils/assets'

defineProps({
  about: { type: Object, required: true },
})
</script>

<template>
  <section id="about-us" class="about-us">
    <article class="about-us__container">
      <div class="about-us__container__left">
        <img :src="assetUrl(about.image.src)" loading="lazy" alt="" />
      </div>

      <div class="about-us__container__right">
        <h3 class="title">{{ about.content.title }}</h3>

        <template v-for="(item, index) in about.content.description" :key="index">
          <h4>{{ item.subtitle }}</h4>
          <p v-html="item.text"></p>
        </template>
      </div>
    </article>
  </section>
</template>
