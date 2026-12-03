<script setup>
import { computed } from 'vue'

import SlickCarousel from '@/components/ui/SlickCarousel.vue'
import { assetUrl } from '@/utils/assets'

const props = defineProps({
  modal: { type: Object, required: true },
})

const emit = defineEmits(['close'])

const headerText = computed(() => {
  if (props.modal.kind === 'gallery') {
    return `${props.modal.galleryTitle} - ${props.modal.album.title}`
  }

  if (props.modal.kind === 'teacher') {
    return `Cátedra: ${props.modal.course.title}`
  }

  return '404 - Sin contenido'
})

const teacherUntil = computed(() => {
  const teacher = props.modal.teacher

  if (!teacher) return ''

  return teacher.active == true ? 'Actualidad' : `${teacher.end}`
})

function schedulesOf(teacher, course) {
  return (teacher.schedules ?? []).filter((schedule) => schedule.course === course.title)
}
</script>

<template>
  <div id="modal" class="modal" :class="{ open: modal.open }" @dblclick="emit('close')">
    <div v-if="modal.open" class="modal__container">
      <header class="modal__container__header" @click="emit('close')">{{ headerText }}</header>

      <SlickCarousel
        v-if="modal.kind === 'gallery'"
        class="modal__container__body"
        :items="modal.album.images"
        :slides-to-show="1"
        :autoplay-speed="5000"
        :dots="true"
        :arrows="true"
      >
        <template #slide="{ item }">
          <article>
            <img :src="assetUrl(item.src)" :alt="item.alt" />
          </article>
        </template>
      </SlickCarousel>

      <section v-else-if="modal.kind === 'teacher'" class="modal__container__body">
        <article class="__teacher">
          <i class="fa-solid fa-user"></i>
          <p class="__teacher__title"><b>{{ modal.teacher.name }}</b></p>
          <p class="__teacher__since">
            Desde <b>{{ modal.teacher.since }}</b> hasta <b>{{ teacherUntil }}</b>
          </p>

          <div class="__teacher__biography">
            <div class="biography">
              <b>Biografía:</b>
              <p>{{ modal.teacher.biography }}</p>
            </div>
            <div class="instruments">
              <b>Instrumentos y especialidades:</b>
              <p>{{ modal.teacher.instruments }}</p>
            </div>

            <div
              v-for="(schedule, index) in schedulesOf(modal.teacher, modal.course)"
              :key="index"
              class="schedules"
            >
              <p><b>Cátedra:</b> {{ schedule.course }}</p>
              <p><b>Sede:</b> {{ schedule.place }}</p>
              <p><b>Día:</b> {{ schedule.day }}</p>
              <p v-html="`<b>Horario:</b> ${schedule.hours}`"></p>
            </div>
          </div>
        </article>
      </section>

      <section v-else class="modal__container__body">
        <h2>404 - Sin contenido</h2>
      </section>

      <footer class="modal__container__footer" v-html="modal.footer"></footer>
    </div>
  </div>
</template>
