<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  chairs: { type: Object, required: true },
})

const emit = defineEmits(['open-teacher'])

const hovered = ref(null)

const teachersById = computed(
  () => new Map((props.chairs?.teachers ?? []).map((teacher) => [teacher.id, teacher])),
)

function teachersOf(course) {
  return (course.teachers ?? [])
    .map((id) => teachersById.value.get(id))
    .filter(Boolean)
}

function teacherTitle(teacher) {
  return teacher.man_or_woman == 2 ? 'Profesora' : 'Profesor'
}
</script>

<template>
  <section id="chairs" class="chairs">
    <h3 class="chairs__title title">{{ chairs.title }}</h3>
    <p class="chairs__description">{{ chairs.description }}</p>

    <article class="chairs__container">
      <div
        v-for="(course, index) in chairs.courses"
        :key="course.title"
        class="chairs__container__chair"
        :class="{ open: hovered === index }"
        @mouseenter="hovered = index"
        @mouseleave="hovered = null"
      >
        <h4 class="chairs__container__chair__title">{{ course.title }}</h4>

        <p class="chairs__container__chair__description">
          <b>Descripción:</b>
          <p
            v-for="(item, itemIndex) in course.description"
            :key="itemIndex"
            class="chairs__container__chair__description__items"
          >
            <b style="width: 1rem;">&bull;</b>&nbsp;{{ item.text }}
          </p>
        </p>

        <p class="chairs__container__chair__levels"><b>Niveles:</b> {{ course.levels }}</p>

        <template v-for="teacher in teachersOf(course)" :key="teacher.id">
          <p class="chairs__container__chair__teachers">
            <b>{{ teacherTitle(teacher) }}:</b> {{ teacher.name }}
          </p>
          <p
            class="__teachers__see-more"
            :data-id="`${teacher.id}_${course.title}`"
            @click="emit('open-teacher', { teacher, course })"
          >
            + Info...
          </p>
        </template>
      </div>
    </article>
  </section>
</template>
