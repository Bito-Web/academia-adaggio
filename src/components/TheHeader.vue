<script setup>
import { ref } from 'vue'

import { assetUrl } from '@/utils/assets'

defineProps({
  header: { type: Object, required: true },
})

const open = ref(false)
</script>

<template>
  <header id="header" class="header">
    <div class="header__logo">
      <a>
        <img :src="assetUrl(header.logo.src)" :alt="header.logo.alt" loading="lazy" />
      </a>
      <h1 v-if="header.title">{{ header.title }}</h1>
    </div>

    <template v-if="header.menu.length">
      <i class="fa-solid fa-bars" :class="{ show: open }" @click="open = !open"></i>

      <nav class="header__nav" :class="{ show: open }">
        <a v-for="item in header.menu" :key="item.href" :href="item.href" :target="item.target">
          {{ item.title }}
        </a>
      </nav>
    </template>
  </header>
</template>
