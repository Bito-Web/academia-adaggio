<script setup>
import { computed } from 'vue'

import SectionHeading from '@/components/ui/SectionHeading.vue'
import { assetUrl } from '@/utils/assets'

const props = defineProps({
  experiences: { type: Object, required: true },
})

const comments = computed(() => props.experiences?.comments ?? [])
</script>

<template>
  <section class="bg-ink py-16 text-champagne md:py-24">
    <div class="mx-auto max-w-6xl px-4">
      <SectionHeading :title="experiences.title" eyebrow="Testimonios" tone="dark" />

      <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <figure
          v-for="(item, index) in comments"
          :key="index"
          class="rounded-2xl bg-champagne/5 p-6 ring-1 ring-champagne/10"
        >
          <blockquote class="text-lg leading-relaxed">“{{ item.comment }}”</blockquote>

          <figcaption class="mt-4 flex items-center gap-3">
            <img
              :src="assetUrl(item.img?.src)"
              alt=""
              class="h-10 w-10 rounded-full object-cover ring-2 ring-champagne/20"
              loading="lazy"
            />
            <span class="text-sm text-champagne/80">{{ item.author }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
