<script setup>
import { ref } from 'vue'

defineProps({
  faqs: { type: Object, required: true },
})

const hovered = ref(null)
</script>

<template>
  <section id="faqs" class="faqs">
    <h3 class="faqs__title title">{{ faqs.title }}</h3>

    <article class="faqs__container">
      <div
        v-for="(item, index) in faqs.questions"
        :key="index"
        class="faqs__container__questions"
        :class="{ open: hovered === index }"
        @mouseenter="hovered = index"
        @mouseleave="hovered = null"
      >
        <h4>{{ item.question }}</h4>

        <div class="faqs__container__questions__answers">
          <div>
            <p v-for="(answer, answerIndex) in item.answers" :key="answerIndex" v-html="answer.text"></p>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>
