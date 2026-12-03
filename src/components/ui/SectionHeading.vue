<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  eyebrow: { type: String, default: '' },
  align: { type: String, default: 'center' },
  tone: { type: String, default: 'light' },
})

const wrapperClass = computed(() =>
  props.align === 'left' ? 'mb-8 text-left' : 'mb-10 text-center',
)

const eyebrowClass = computed(() =>
  props.tone === 'dark' ? 'text-brown' : 'text-bordeaux',
)

const ruleClass = computed(() =>
  props.align === 'left' ? '' : 'mx-auto',
)
</script>

<template>
  <header :class="wrapperClass">
    <p v-if="eyebrow" :class="['mb-1 text-xs font-semibold uppercase tracking-[0.25em]', eyebrowClass]">
      {{ eyebrow }}
    </p>
    <h2 class="text-3xl font-bold md:text-4xl">{{ title }}</h2>
    <span :class="['mt-3 block h-px w-16 bg-brown/40', ruleClass]" aria-hidden="true" />
  </header>
</template>
