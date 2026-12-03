<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 20 },
  label: { type: String, default: '' },
})

// Los datos traen clases de Font Awesome ("fa-solid fa-envelope"): nos quedamos
// con el nombre del icono y lo mapeamos a un SVG inline, sin CDN externo.
const ICONS = {
  'fa-envelope': '<rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />',
  'fa-whatsapp':
    '<path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4l-4.4 1.5 1.5-4.3a8.5 8.5 0 1 1 15.5-4.6Z" /><path d="M9 8.6c.4-.6 1.5-.5 1.8.2l.4 1c.1.3 0 .6-.3.8l-.4.3c.4 1 1.2 1.8 2.2 2.2l.3-.4c.2-.3.5-.4.8-.3l1 .4c.7.3.8 1.4.2 1.8-1 .7-2.5.4-3.9-.8-1.2-1-2-2.4-2.2-3.4-.1-.6 0-1.2.3-1.8Z" />',
  'fa-instagram':
    '<rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />',
  'fa-youtube':
    '<rect x="2.5" y="6" width="19" height="12" rx="4" /><path d="m10.5 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none" />',
  'fa-bars': '<path d="M4 7h16M4 12h16M4 17h16" />',
  'fa-xmark': '<path d="m6 6 12 12M18 6 6 18" />',
  'fa-arrow-left': '<path d="M19 12H5m6-6-6 6 6 6" />',
  'fa-arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6" />',
  'fa-link': '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1" />',
}

const markup = computed(() => {
  const key = String(props.name || '').split(' ').pop()
  return ICONS[key] ?? ICONS['fa-link']
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
    v-html="markup"
  />
</template>
