<script setup>
defineProps({
  ubication: { type: Object, required: true },
})

function schedulesHtml(place) {
  return (
    '<b>Horarios:</b>' +
    place.schedules
      .map((schedule) => `<span style="word-break: keep-all;">"${schedule.day} - ${schedule.hours}"</span>`)
      .join('')
  )
}
</script>

<template>
  <section id="ubication" class="ubication">
    <h3 class="ubication__title title">{{ ubication.title }}</h3>

    <article class="ubication__container">
      <div v-for="(place, index) in ubication.ubication" :key="index">
        <p><b>Escuela:</b> {{ place.title }}</p>
        <p><b>Lugar:</b> {{ place.address }}</p>
        <p v-html="schedulesHtml(place)"></p>
        <iframe
          :src="`https://www.google.com/maps/embed?pb=${place.map.src}`"
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
    </article>
  </section>
</template>
