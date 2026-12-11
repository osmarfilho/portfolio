<script setup lang="ts">
import { ref } from 'vue'
import { useLocale } from '../composables/useLocale'
import { profile, ui } from '../data/profile'
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'

const { t } = useLocale()
const { email, github, linkedin, cv } = profile.contact
const copied = ref(false)

async function copyEmail() {
  await navigator.clipboard.writeText(email)
  copied.value = true
  setTimeout(() => (copied.value = false), 1800)
}
</script>

<template>
  <section id="contact" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="05" :title="t(ui.nav.contact)" />

    <div
      v-reveal
      class="relative overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 px-8 py-14 sm:px-14"
    >
      <div class="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <h3 class="relative text-3xl font-semibold tracking-tight text-ink-100 sm:text-4xl">{{ t(ui.contactTitle) }}</h3>
      <p class="relative mt-4 max-w-xl leading-relaxed text-ink-400">{{ t(ui.contactText) }}</p>

      <div class="relative mt-9 flex flex-wrap items-center gap-3">
        <template v-if="email">
          <a
            :href="`mailto:${email}`"
            class="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink-950 transition hover:brightness-110"
          >
            <AppIcon name="mail" :size="16" /> {{ email }}
          </a>
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg border border-ink-700 px-4 py-3 text-sm text-ink-300 transition-colors hover:border-ink-500 hover:text-ink-100"
            @click="copyEmail"
          >
            <AppIcon :name="copied ? 'check' : 'copy'" :size="16" />
            <span aria-live="polite">{{ copied ? t(ui.copied) : t(ui.copy) }}</span>
          </button>
        </template>
        <a
          v-if="linkedin"
          :href="linkedin"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2 rounded-lg border border-ink-700 px-4 py-3 text-sm text-ink-300 transition-colors hover:border-ink-500 hover:text-ink-100"
        >
          <AppIcon name="linkedin" :size="16" /> LinkedIn
        </a>
        <a
          v-if="github"
          :href="github"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2 rounded-lg border border-ink-700 px-4 py-3 text-sm text-ink-300 transition-colors hover:border-ink-500 hover:text-ink-100"
        >
          <AppIcon name="github" :size="16" /> GitHub
        </a>
        <a
          v-if="cv"
          :href="cv"
          download
          class="inline-flex items-center gap-2 rounded-lg border border-ink-700 px-4 py-3 text-sm text-ink-300 transition-colors hover:border-ink-500 hover:text-ink-100"
        >
          <AppIcon name="download" :size="16" /> {{ t(ui.cv) }}
        </a>
      </div>
    </div>
  </section>
</template>
