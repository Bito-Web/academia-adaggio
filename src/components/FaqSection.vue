<script setup>
import { computed } from 'vue'

import SectionHeading from '@/components/ui/SectionHeading.vue'
import { decodeHtml } from '@/utils/html'

const props = defineProps({
  faqs: { type: Object, required: true },
})

const questions = computed(() => props.faqs?.questions ?? [])
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 py-16 md:py-24">
    <SectionHeading :title="faqs.title" eyebrow="Dudas" />

    <div class="space-y-3">
      <details
        v-for="(item, index) in questions"
        :key="index"
        class="group rounded-2xl border border-brown/25 bg-white/60 p-5 transition-shadow open:shadow-sm"
      >
        <summary
          class="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden"
        >
          {{ item.question }}
          <span class="text-2xl leading-none text-bordeaux transition-transform group-open:rotate-45" aria-hidden="true">
            +
          </span>
        </summary>

        <div class="mt-3 space-y-2 text-ink/75">
          <p v-for="(answer, answerIndex) in item.answers" :key="answerIndex" class="leading-relaxed">
            {{ decodeHtml(answer.text) }}
          </p>
        </div>
      </details>
    </div>
  </section>
</template>
