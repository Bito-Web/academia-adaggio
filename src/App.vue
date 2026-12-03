<script setup>
import { computed, ref } from 'vue'

import AboutSection from '@/components/AboutSection.vue'
import BannersSection from '@/components/BannersSection.vue'
import ChairsSection from '@/components/ChairsSection.vue'
import ExperiencesSection from '@/components/ExperiencesSection.vue'
import FaqSection from '@/components/FaqSection.vue'
import GallerySection from '@/components/GallerySection.vue'
import LocationSection from '@/components/LocationSection.vue'
import PreloaderOverlay from '@/components/PreloaderOverlay.vue'
import SiteModal from '@/components/SiteModal.vue'
import TheFooter from '@/components/TheFooter.vue'
import TheHeader from '@/components/TheHeader.vue'
import { useSiteData } from '@/composables/useSiteData'

const { data, pending, error } = useSiteData()

const modal = ref({ open: false })

const loading = computed(() => !data.value && !error.value)

function openAlbum(album) {
  modal.value = {
    open: true,
    kind: 'gallery',
    album,
    galleryTitle: data.value.sections.gallery.title,
    footer: data.value.sections.gallery.footer,
  }
}

function openTeacher({ teacher, course }) {
  modal.value = {
    open: true,
    kind: 'teacher',
    teacher,
    course,
    footer: data.value.sections.chairs.footer,
  }
}

function closeModal() {
  modal.value = { open: false }
}
</script>

<template>
  <PreloaderOverlay v-if="loading || pending" />

  <template v-if="data">
    <TheHeader :header="data.header" />

    <main>
      <BannersSection :banners="data.sections.banners" />
      <AboutSection :about="data.sections.about_us" />
      <GallerySection :gallery="data.sections.gallery" @open-album="openAlbum" />
      <ChairsSection :chairs="data.sections.chairs" @open-teacher="openTeacher" />
      <ExperiencesSection :experiences="data.sections.experiences" />
      <FaqSection :faqs="data.sections.faqs" />
      <LocationSection :ubication="data.sections.ubication" />

      <SiteModal :modal="modal" @close="closeModal" />
    </main>

    <TheFooter :footer="data.footer" />
  </template>
</template>
