<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

import { assetUrl } from '@/utils/assets'

const text = ref('')
const full = 'Loading...'

let timer = null

onMounted(() => {
  let count = 1

  timer = setInterval(() => {
    if (count <= full.length) {
      text.value = full.slice(0, count)
      count += 1
    } else {
      text.value = ''
      count = 1
    }
  }, 100)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div id="loader" class="loader show">
    <img :src="assetUrl('ajax-loader.gif')" alt="Loader" loading="lazy" />
    <h4 class="loader__text">{{ text }}</h4>
  </div>
</template>
