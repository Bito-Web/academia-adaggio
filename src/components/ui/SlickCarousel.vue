<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

/**
 * Carrusel compatible con el markup de Slick (sin jQuery).
 * Mantiene las clases .slick-* que usan slick-theme.css y legacy.css.
 */
const props = defineProps({
  items: { type: Array, default: () => [] },
  slidesToShow: { type: Number, default: 1 },
  autoplay: { type: Boolean, default: true },
  autoplaySpeed: { type: Number, default: 5000 },
  infinite: { type: Boolean, default: true },
  dots: { type: Boolean, default: false },
  arrows: { type: Boolean, default: false },
  responsive: { type: Array, default: () => [] },
})

const viewportWidth = ref(window.innerWidth)
const offset = ref(0)
const animate = ref(false)
const paused = ref(false)
const track = ref(null)

let autoplayTimer = null
let settleTimer = null

const settings = computed(() => {
  let perView = props.slidesToShow
  let dots = props.dots
  let arrows = props.arrows

  for (const entry of props.responsive) {
    if (viewportWidth.value <= entry.breakpoint) {
      const next = entry.settings ?? {}
      if (next.slidesToShow != null) perView = next.slidesToShow
      if (next.dots != null) dots = next.dots
      if (next.arrows != null) arrows = next.arrows
    }
  }

  return {
    perView: Math.max(1, Math.min(perView, props.items.length || 1)),
    dots,
    arrows,
  }
})

// Clonamos un slide a cada lado para que el loop se vea continuo, igual que Slick.
const clones = computed(() =>
  props.infinite && props.items.length > settings.value.perView ? 1 : 0,
)

const slides = computed(() => {
  const total = props.items.length
  const size = clones.value

  const head = size ? props.items.slice(total - size) : []
  const tail = size ? props.items.slice(0, size) : []

  return [
    ...head.map((item, index) => ({
      item,
      index: total - size + index,
      key: `head-${index}`,
    })),
    ...props.items.map((item, index) => ({ item, index, key: `real-${index}` })),
    ...tail.map((item, index) => ({ item, index, key: `tail-${index}` })),
  ]
})

const current = computed(() => {
  const total = props.items.length
  if (!total) return 0

  return ((offset.value - clones.value) % total + total) % total
})

const trackStyle = computed(() => ({
  transform: `translate3d(-${offset.value * (100 / settings.value.perView)}%, 0, 0)`,
}))

const slideStyle = computed(() => ({ width: `${100 / settings.value.perView}%` }))

function stopAutoplay() {
  if (autoplayTimer) clearInterval(autoplayTimer)
  autoplayTimer = null
}

function startAutoplay() {
  stopAutoplay()

  if (!props.autoplay || props.items.length <= settings.value.perView) return

  autoplayTimer = setInterval(() => {
    if (!paused.value) next()
  }, props.autoplaySpeed)
}

function settle() {
  if (settleTimer) clearTimeout(settleTimer)

  settleTimer = setTimeout(() => {
    const total = props.items.length
    const size = clones.value

    if (!size) return

    if (offset.value >= size + total) {
      animate.value = false
      offset.value = size
    } else if (offset.value < size) {
      animate.value = false
      offset.value = size + total - 1
    }
  }, 520)
}

function next() {
  animate.value = true
  offset.value += 1
  settle()
}

function prev() {
  animate.value = true
  offset.value -= 1
  settle()
}

function goTo(index) {
  animate.value = true
  offset.value = clones.value + index
  settle()
}

function reset(doAnimate = false) {
  animate.value = doAnimate
  offset.value = clones.value
}

function onResize() {
  viewportWidth.value = window.innerWidth
}

watch(
  () => [settings.value.perView, props.items.length],
  () => reset(false),
)

watch(
  () => [props.autoplay, props.autoplaySpeed, settings.value.perView],
  () => startAutoplay(),
)

onMounted(() => {
  reset(false)
  startAutoplay()
  window.addEventListener('resize', onResize, { passive: true })
})

onBeforeUnmount(() => {
  stopAutoplay()
  if (settleTimer) clearTimeout(settleTimer)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div
    v-if="items.length"
    class="slick-slider slick-initialized"
    :class="{ 'slick-dotted': settings.dots }"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
  >
    <button
      v-if="settings.arrows && items.length > settings.perView"
      class="slick-prev slick-arrow"
      type="button"
      aria-label="Previous"
      @click="prev"
    >
      Previous
    </button>

    <div class="slick-list">
      <div ref="track" class="slick-track" :class="{ 'slick-animating': animate }" :style="trackStyle">
        <div
          v-for="entry in slides"
          :key="entry.key"
          class="slick-slide"
          :class="{
            'slick-current slick-active': entry.index === current && entry.key.startsWith('real'),
          }"
          :data-slick-index="entry.index"
          :style="slideStyle"
        >
          <slot name="slide" :item="entry.item" :index="entry.index" />
        </div>
      </div>
    </div>

    <button
      v-if="settings.arrows && items.length > settings.perView"
      class="slick-next slick-arrow"
      type="button"
      aria-label="Next"
      @click="next"
    >
      Next
    </button>

    <ul v-if="settings.dots" class="slick-dots">
      <li
        v-for="(item, index) in items"
        :key="`dot-${index}`"
        :class="{ 'slick-active': index === current }"
        @click="goTo(index)"
      >
        <button type="button">{{ index + 1 }}</button>
      </li>
    </ul>
  </div>
</template>
