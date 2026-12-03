<script setup>
import { computed } from 'vue'

import SectionHeading from '@/components/ui/SectionHeading.vue'
import { assetUrl } from '@/utils/assets'
import { decodeHtml } from '@/utils/html'

const props = defineProps({
  about: { type: Object, required: true },
})

const paragraphs = computed(() => props.about?.content?.description ?? [])
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-16 md:py-24">
    <div class="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <div class="relative">
        <img
          :src="assetUrl(about.image?.src)"
          :alt="about.image?.alt || 'Academia Adaggio'"
          class="w-full rounded-3xl object-cover shadow-xl"
          loading="lazy"
        />
      </div>

      <div>
        <SectionHeading :title="about.content?.title ?? about.title" :eyebrow="about.title" align="left" />

        <div v-for="(item, index) in paragraphs" :key="index" class="mb-4">
          <h3 v-if="item.subtitle" class="mb-1 text-lg font-semibold">{{ item.subtitle }}</h3>
          <p class="leading-relaxed text-ink/75">{{ decodeHtml(item.text) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
