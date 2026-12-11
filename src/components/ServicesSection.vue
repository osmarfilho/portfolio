<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { services, ui } from '../data/profile'
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'

const { t } = useLocale()
</script>

<template>
  <section id="services" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="02" :title="t(ui.nav.services)" />

    <div class="grid gap-px overflow-hidden rounded-xl border border-ink-800 bg-ink-800 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="service in services"
        :key="service.icon"
        v-reveal
        class="group bg-ink-950 p-7 transition-colors hover:bg-ink-900"
      >
        <div class="mb-5 inline-flex rounded-lg bg-accent-dim p-2.5 text-accent">
          <AppIcon :name="service.icon" :size="20" />
        </div>
        <h3 class="mb-2 font-semibold text-ink-100">{{ t(service.title) }}</h3>
        <p class="text-sm leading-relaxed text-ink-400">{{ t(service.text) }}</p>
      </article>
    </div>
  </section>
</template>
