<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { education, experience, ui } from '../data/profile'
import SectionHeading from './SectionHeading.vue'

const { t } = useLocale()
</script>

<template>
  <section id="experience" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="04" :title="t(ui.nav.experience)" />

    <ol class="relative space-y-10 border-l border-ink-800 pl-8">
      <li v-for="job in experience" :key="job.company + job.period.en" v-reveal class="relative">
        <span class="absolute top-1.5 -left-[37px] size-2.5 rounded-full bg-accent ring-4 ring-ink-950" aria-hidden="true" />
        <p class="font-mono text-xs text-ink-500">{{ t(job.period) }}</p>
        <h3 class="mt-1 text-lg font-semibold text-ink-100">
          {{ t(job.role) }} <span class="text-accent">@ {{ job.company }}</span>
        </h3>
        <p class="mt-2 max-w-2xl leading-relaxed text-ink-400">{{ t(job.text) }}</p>
      </li>
    </ol>

    <h3 v-reveal class="mt-16 mb-6 font-mono text-sm text-ink-500">// {{ t(ui.education).toLowerCase() }}</h3>
    <div
      v-for="item in education"
      :key="item.course.en"
      v-reveal
      class="flex flex-col gap-1 rounded-xl border border-ink-800 bg-ink-900/60 p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p class="font-semibold text-ink-100">{{ t(item.course) }}</p>
        <p class="text-sm text-ink-400">{{ item.school }}</p>
      </div>
      <span class="font-mono text-xs text-accent">{{ t(item.status) }}</span>
    </div>
  </section>
</template>
