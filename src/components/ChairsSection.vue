<script setup>
import { computed } from 'vue'

import SectionHeading from '@/components/ui/SectionHeading.vue'
import { assetUrl } from '@/utils/assets'
import { decodeHtml } from '@/utils/html'

const props = defineProps({
  chairs: { type: Object, required: true },
})

const teachersById = computed(
  () => new Map((props.chairs?.teachers ?? []).map((teacher) => [teacher.id, teacher])),
)

const courses = computed(() => props.chairs?.courses ?? [])
const teachers = computed(() => (props.chairs?.teachers ?? []).filter((teacher) => teacher.active !== false))

function teacherNames(course) {
  return (course.teachers ?? [])
    .map((id) => teachersById.value.get(id)?.name)
    .filter(Boolean)
    .join(' · ')
}
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-16 md:py-24">
    <SectionHeading :title="chairs.title" eyebrow="Programa" />

    <p class="mx-auto mb-10 max-w-3xl text-center leading-relaxed text-ink/75">
      {{ decodeHtml(chairs.description) }}
    </p>

    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <article
        v-for="course in courses"
        :key="course.title"
        class="flex flex-col rounded-2xl border border-brown/25 bg-white/60 p-5 shadow-sm"
      >
        <h3 class="text-xl font-semibold">{{ course.title }}</h3>
        <p class="mb-3 text-xs uppercase tracking-wide text-bordeaux">{{ course.levels }} niveles</p>

        <ul class="mb-4 space-y-1 text-sm text-ink/75">
          <li v-for="(item, index) in course.description" :key="index" class="flex gap-2">
            <span class="text-brown" aria-hidden="true">·</span>
            <span>{{ decodeHtml(item.text) }}</span>
          </li>
        </ul>

        <p class="mt-auto text-sm text-ink/60">{{ teacherNames(course) }}</p>
      </article>
    </div>

    <h3 class="mb-6 mt-14 text-center text-2xl font-semibold md:text-3xl">Profesores</h3>

    <div class="grid gap-6 md:grid-cols-2">
      <article
        v-for="teacher in teachers"
        :key="teacher.id"
        class="rounded-2xl border border-brown/25 bg-white/60 p-6 shadow-sm"
      >
        <div class="flex items-center gap-4">
          <img
            :src="assetUrl(teacher.img?.src)"
            :alt="teacher.img?.alt || teacher.name"
            class="h-16 w-16 rounded-full object-cover ring-2 ring-brown/30"
            loading="lazy"
          />
          <div>
            <h4 class="text-xl font-semibold">{{ teacher.name }}</h4>
            <p class="text-sm text-bordeaux">{{ teacher.instruments }}</p>
          </div>
        </div>

        <p class="mt-4 text-sm leading-relaxed text-ink/75">{{ teacher.biography }}</p>

        <dl v-if="teacher.schedules?.length" class="mt-4 space-y-1 text-sm">
          <div v-for="(schedule, index) in teacher.schedules" :key="index" class="flex flex-wrap gap-x-2">
            <dt class="font-medium">{{ schedule.course }}</dt>
            <dd class="text-ink/70">
              {{ schedule.place }} · {{ schedule.day }} · {{ decodeHtml(schedule.hours) }}
            </dd>
          </div>
        </dl>
      </article>
    </div>
  </section>
</template>
