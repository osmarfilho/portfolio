<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { education, experience, profile, stats, ui } from '../data/profile'
import AppIcon from './AppIcon.vue'

const { t } = useLocale()
const current = experience[0]
const degree = education[0]
const focus = ['Laravel', 'Vue 3', 'TypeScript', 'Inertia', 'Tailwind CSS']

const labels = {
  current: { pt: 'Atualmente', en: 'Currently' },
  degree: { pt: 'Formação', en: 'Education' },
  focus: { pt: 'Foco', en: 'Focus' },
}
</script>

<template>
  <section id="top" class="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
    <div
      class="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
      aria-hidden="true"
    />

    <div class="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <p
          v-if="profile.available"
          v-reveal
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-800 bg-ink-900/70 px-3 py-1 text-xs text-ink-300"
        >
          <span class="relative flex size-2">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span class="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {{ t(ui.available) }}
        </p>

        <h1 v-reveal class="text-5xl font-semibold tracking-tight text-ink-100 sm:text-6xl lg:text-7xl">
          {{ profile.name }}
        </h1>
        <p v-reveal class="mt-3 text-lg font-medium text-accent">
          {{ t(profile.role) }}<span v-if="t(profile.location)" class="text-ink-500"> · {{ t(profile.location) }}</span>
        </p>
        <p v-reveal class="mt-7 max-w-xl text-xl leading-relaxed text-ink-100 sm:text-2xl">
          {{ t(profile.headline) }}
        </p>
        <p v-reveal class="mt-4 max-w-xl leading-relaxed text-ink-400">
          {{ t(profile.intro) }}
        </p>

        <div v-reveal class="mt-9 flex flex-wrap gap-3">
          <a
            href="#projects"
            class="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink-950 transition hover:brightness-110"
          >
            {{ t(ui.ctaProjects) }}
            <AppIcon name="arrow" :size="16" class="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            class="inline-flex items-center gap-2 rounded-lg border border-ink-700 px-5 py-3 text-sm font-semibold text-ink-100 transition-colors hover:border-ink-500"
          >
            {{ t(ui.ctaContact) }}
          </a>
        </div>
      </div>

      <aside v-reveal class="rounded-2xl border border-ink-800 bg-ink-900/70 p-7 shadow-2xl shadow-black/30 backdrop-blur">
        <div class="flex items-center gap-4">
          <div
            class="flex size-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-sky-400 text-xl font-semibold text-ink-950"
            aria-hidden="true"
          >
            {{ profile.name.split(' ').map((p) => p[0]).join('') }}
          </div>
          <div>
            <p class="font-semibold text-ink-100">{{ profile.name }}</p>
            <p class="text-sm text-ink-400">{{ t(profile.role) }}</p>
          </div>
        </div>

        <dl class="mt-7 space-y-5 border-t border-ink-800 pt-6 text-sm">
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-ink-500">{{ t(labels.current) }}</dt>
            <dd class="mt-1 text-ink-100">{{ t(current.role) }} · {{ current.company }}</dd>
          </div>
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-ink-500">{{ t(labels.degree) }}</dt>
            <dd class="mt-1 text-ink-100">{{ t(degree.course) }}</dd>
            <dd class="text-ink-400">{{ degree.school }}</dd>
          </div>
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-ink-500">{{ t(labels.focus) }}</dt>
            <dd class="mt-2 flex flex-wrap gap-1.5">
              <span
                v-for="item in focus"
                :key="item"
                class="rounded-full border border-ink-700 px-2.5 py-0.5 text-xs text-ink-300"
              >
                {{ item }}
              </span>
            </dd>
          </div>
        </dl>
      </aside>
    </div>

    <dl class="relative mx-auto mt-20 grid max-w-6xl grid-cols-3 gap-6 px-6">
      <div v-for="stat in stats" :key="stat.value" v-reveal class="flex flex-col-reverse border-l border-ink-800 pl-5">
        <dt class="mt-1 text-sm text-ink-400">{{ t(stat.label) }}</dt>
        <dd class="text-3xl font-semibold tracking-tight text-ink-100 sm:text-4xl">{{ stat.value }}</dd>
      </div>
    </dl>
  </section>
</template>
