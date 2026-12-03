<script setup>
import { watch } from 'vue'

import AboutSection from '@/components/AboutSection.vue'
import ChairsSection from '@/components/ChairsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import CookieBanner from '@/components/CookieBanner.vue'
import ExperiencesSection from '@/components/ExperiencesSection.vue'
import FaqSection from '@/components/FaqSection.vue'
import GallerySection from '@/components/GallerySection.vue'
import HeroBanners from '@/components/HeroBanners.vue'
import LocationSection from '@/components/LocationSection.vue'
import TheFooter from '@/components/TheFooter.vue'
import TheHeader from '@/components/TheHeader.vue'
import { useSiteData } from '@/composables/useSiteData'
import { notifyError } from '@/lib/alerts'

const { data, pending, error, reload } = useSiteData()

watch(error, (value) => {
  if (value) notifyError('No pudimos cargar el contenido', value.message)
})
</script>

<template>
  <a
    href="#contenido"
    class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-bordeaux focus:px-4 focus:py-2 focus:text-champagne"
  >
    Saltar al contenido
  </a>

  <TheHeader v-if="data" :header="data.header" />

  <main id="contenido">
    <template v-if="data">
      <HeroBanners id="banners" class="scroll-mt-24" :banners="data.sections.banners" />
      <AboutSection id="about-us" class="scroll-mt-24" :about="data.sections.about_us" />
      <GallerySection id="gallery" class="scroll-mt-24" :gallery="data.sections.gallery" />
      <ChairsSection id="chairs" class="scroll-mt-24" :chairs="data.sections.chairs" />
      <ExperiencesSection id="experiences" class="scroll-mt-24" :experiences="data.sections.experiences" />
      <FaqSection id="faqs" class="scroll-mt-24" :faqs="data.sections.faqs" />
      <LocationSection id="ubication" class="scroll-mt-24" :ubication="data.sections.ubication" />
      <ContactSection
        id="contacto"
        class="scroll-mt-24"
        :contact="data.sections.contact"
        :privacy="data.sections.privacy_policy"
      />
    </template>

    <div v-else-if="pending" class="mx-auto max-w-6xl px-4 py-24 text-center text-ink/60">
      Cargando…
    </div>

    <div v-else-if="error" class="mx-auto max-w-6xl px-4 py-24 text-center">
      <p class="mb-4 text-lg">No pudimos cargar el contenido.</p>
      <button
        type="button"
        class="rounded-full bg-bordeaux px-6 py-2 font-medium text-champagne transition hover:bg-bordeaux-dark"
        @click="reload"
      >
        Reintentar
      </button>
    </div>
  </main>

  <TheFooter v-if="data" id="footer" :footer="data.footer" />

  <CookieBanner />
</template>
