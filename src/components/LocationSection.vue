<script setup>
import { computed } from 'vue'

import SectionHeading from '@/components/ui/SectionHeading.vue'
import { decodeHtml } from '@/utils/html'

const props = defineProps({
  ubication: { type: Object, required: true },
})

const places = computed(() => props.ubication?.ubication ?? [])
</script>

<template>
  <section class="bg-champagne-soft py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-4">
      <SectionHeading :title="ubication.title" eyebrow="Dónde estamos" />

      <div class="grid gap-6 lg:grid-cols-2">
        <article
          v-for="(place, index) in places"
          :key="index"
          class="overflow-hidden rounded-2xl border border-brown/25 bg-white/70 shadow-sm"
        >
          <iframe
            :src="`https://www.google.com/maps/embed?pb=${place.map?.src ?? ''}`"
            :title="`Mapa de ${place.title}`"
            class="h-64 w-full border-0"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          />

          <div class="p-6">
            <h3 class="text-xl font-semibold">{{ place.title }}</h3>
            <p class="mt-1 text-sm text-ink/70">{{ place.address }}</p>

            <ul class="mt-3 space-y-1 text-sm text-ink/75">
              <li v-for="(schedule, scheduleIndex) in place.schedules" :key="scheduleIndex">
                {{ schedule.day }}: {{ decodeHtml(schedule.hours) }}
              </li>
            </ul>

            <p class="mt-3 text-sm font-medium text-bordeaux">
              {{ (place.courses ?? []).map((course) => course.instrument).join(' · ') }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
