<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { profile, stats, ui } from '../data/profile'
import AppIcon from './AppIcon.vue'

const { t } = useLocale()
</script>

<template>
  <section id="top" class="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
    <div class="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div
      class="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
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
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
            <span class="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {{ t(ui.available) }}
        </p>

        <h1 v-reveal class="text-5xl font-semibold tracking-tight text-ink-100 sm:text-6xl lg:text-7xl">
          {{ profile.name }}
        </h1>
        <p v-reveal class="mt-3 font-mono text-lg text-accent">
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

      <div v-reveal class="rounded-xl border border-ink-800 bg-ink-900/80 shadow-2xl shadow-black/40 backdrop-blur">
        <div class="flex items-center gap-1.5 border-b border-ink-800 px-4 py-3">
          <span class="size-2.5 rounded-full bg-ink-700" />
          <span class="size-2.5 rounded-full bg-ink-700" />
          <span class="size-2.5 rounded-full bg-ink-700" />
          <span class="ml-3 font-mono text-xs text-ink-500">zsh</span>
        </div>
        <pre class="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-ink-300"><span class="text-accent">$</span> whoami
<span class="text-ink-100">{{ profile.name.toLowerCase().replace(' ', '.') }}</span>
<span class="text-accent">$</span> cat stack.txt
<span class="text-ink-100">laravel · vue · typescript</span>
<span class="text-ink-100">inertia · tailwind · pest</span>
<span class="text-accent">$</span> git log --author=osmar --oneline | wc -l
<span class="text-ink-100">7392</span>
<span class="text-accent">$</span> <span class="caret inline-block h-4 w-2 translate-y-0.5 bg-accent" /></pre>
      </div>
    </div>

    <dl class="relative mx-auto mt-20 grid max-w-6xl grid-cols-3 gap-6 px-6">
      <div v-for="stat in stats" :key="stat.value" v-reveal class="flex flex-col-reverse border-l border-ink-800 pl-5">
        <dt class="mt-1 text-sm text-ink-400">{{ t(stat.label) }}</dt>
        <dd class="text-3xl font-semibold tracking-tight text-ink-100 sm:text-4xl">{{ stat.value }}</dd>
      </div>
    </dl>
  </section>
</template>
