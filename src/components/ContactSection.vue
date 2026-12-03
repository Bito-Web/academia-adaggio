<script setup>
import { computed, reactive, ref } from 'vue'

import SectionHeading from '@/components/ui/SectionHeading.vue'
import { notifySuccess, Swal } from '@/lib/alerts'
import { submitContact } from '@/lib/contact'

const props = defineProps({
  contact: { type: Object, required: true },
  privacy: { type: Object, default: null },
})

const inputs = computed(() => props.contact?.form?.inputs ?? [])
const values = reactive({})
const formRef = ref(null)
const sending = ref(false)

async function onSubmit() {
  if (sending.value) return

  sending.value = true
  try {
    await submitContact({ ...values })
    await notifySuccess('¡Mensaje enviado!', 'Gracias por escribirnos, te responderemos a la brevedad.')

    formRef.value?.reset()
    for (const key of Object.keys(values)) delete values[key]
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'No se pudo enviar',
      text: error.message,
      confirmButtonColor: '#ad0d27',
      background: '#fff0cf',
      color: '#2b1b1b',
    })
  } finally {
    sending.value = false
  }
}

function openPrivacy() {
  const articles = (props.privacy?.articles ?? [])
    .map(
      (article) => `
        <section style="margin-bottom:1rem">
          <h3 style="margin:0 0 .35rem;font-size:1rem">${article.title}</h3>
          ${(article.content ?? []).map((block) => `<p style="margin:0 0 .5rem">${block.content}</p>`).join('')}
        </section>`,
    )
    .join('')

  Swal.fire({
    title: props.privacy?.title ?? 'Políticas de Privacidad',
    html: `<div style="max-height:60vh;overflow:auto;text-align:left;font-size:.9rem">${articles}</div>`,
    width: 'min(760px, 92vw)',
    background: '#fff0cf',
    color: '#2b1b1b',
    confirmButtonColor: '#ad0d27',
    confirmButtonText: 'Entendido',
  })
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pb-16 md:pb-24">
    <SectionHeading :title="contact.title" eyebrow="Escribinos" />

    <form
      ref="formRef"
      class="grid gap-4 rounded-2xl border border-brown/25 bg-white/70 p-6 shadow-sm md:p-8"
      :action="contact.form?.action"
      :method="contact.form?.method"
      @submit.prevent="onSubmit"
    >
      <div v-for="input in inputs" :key="input.id">
        <label :for="input.id" class="mb-1 block text-sm font-medium">
          {{ input.title }}
        </label>

        <textarea
          v-if="input.type === 'textarea'"
          :id="input.id"
          v-model="values[input.name]"
          :name="input.name"
          :rows="input.rows ?? 4"
          :minlength="input.minlength"
          :placeholder="input.placeholder"
          :required="input.required"
          class="w-full rounded-xl border border-brown/40 bg-white/80 px-4 py-2 outline-none transition focus:border-bordeaux focus:ring-2 focus:ring-bordeaux/20"
        />

        <input
          v-else
          :id="input.id"
          v-model="values[input.name]"
          :name="input.name"
          :type="input.type"
          :minlength="input.minlength"
          :placeholder="input.placeholder"
          :required="input.required"
          class="w-full rounded-xl border border-brown/40 bg-white/80 px-4 py-2 outline-none transition focus:border-bordeaux focus:ring-2 focus:ring-bordeaux/20"
        />
      </div>

      <p class="text-xs text-ink/60">{{ contact.required }}</p>

      <div class="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          :disabled="sending"
          class="rounded-full bg-bordeaux px-7 py-2.5 font-medium text-champagne transition hover:bg-bordeaux-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {{ sending ? 'Enviando…' : 'Enviar' }}
        </button>

        <button
          type="button"
          class="text-sm text-ink/70 underline-offset-4 transition hover:text-bordeaux hover:underline"
          @click="openPrivacy"
        >
          Políticas de Privacidad
        </button>
      </div>
    </form>
  </section>
</template>
