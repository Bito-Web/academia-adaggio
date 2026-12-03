<script setup>
import { assetUrl } from '@/utils/assets'

defineProps({
  footer: { type: Object, required: true },
})

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
  history.replaceState(null, null, '/')
}
</script>

<template>
  <footer id="footer" class="footer">
    <div class="footer__container">
      <div class="footer__container__contact">
        <a v-for="item in footer.contact" :key="item.href" :href="item.href" :target="item.target">
          <i :class="item.icon"></i>
          <span>{{ item.title }}</span>
        </a>
      </div>

      <div class="footer__container__logo" @click="scrollToTop">
        <a>
          <img :src="assetUrl(footer.logo.src)" :alt="footer.logo.alt" loading="lazy" />
        </a>
      </div>

      <div class="footer__container__social">
        <a v-for="item in footer.social" :key="item.href" :href="item.href" :target="item.target">
          <i :class="item.icon"></i>
          <span>{{ item.title }}</span>
        </a>
      </div>
    </div>
  </footer>
</template>
