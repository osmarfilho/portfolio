<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { projects, ui } from '../data/profile'
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'

const { t, locale } = useLocale()
const fmt = (n: number) => n.toLocaleString(locale.value === 'pt' ? 'pt-BR' : 'en-US')
</script>

<template>
  <section id="projects" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="03" :title="t(ui.nav.projects)" />
    <p v-reveal class="-mt-6 mb-12 max-w-2xl text-ink-400">{{ t(ui.projectsIntro) }}</p>

    <div class="grid gap-5 md:grid-cols-2">
      <article
        v-for="project in projects"
        :key="project.name.en"
        v-reveal
        class="group relative flex flex-col rounded-xl border border-ink-800 bg-ink-900/60 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-700 hover:bg-ink-900"
      >
        <div class="mb-4 flex items-center justify-between gap-4 font-mono text-xs">
          <span class="text-accent">{{ t(project.sector) }}</span>
          <span class="flex items-center gap-3 text-ink-500">
            <span v-if="project.commits" class="inline-flex items-center gap-1.5">
              <AppIcon name="git" :size="13" />{{ fmt(project.commits) }} {{ t(ui.commits) }}
            </span>
            <span v-if="project.personal" class="rounded border border-ink-700 px-1.5 py-0.5">{{ t(ui.personal) }}</span>
          </span>
        </div>

        <h3 class="text-xl font-semibold tracking-tight text-ink-100">
          <a v-if="project.url" :href="project.url" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 hover:text-accent">
            {{ t(project.name) }} <AppIcon name="arrowUpRight" :size="16" />
            <span class="absolute inset-0" aria-hidden="true" />
          </a>
          <template v-else>{{ t(project.name) }}</template>
        </h3>
        <p class="mt-1 text-xs text-ink-500">{{ t(project.role) }}</p>
        <p class="mt-4 leading-relaxed text-ink-300">{{ t(project.summary) }}</p>

        <ul class="mt-5 space-y-2 text-sm text-ink-400">
          <li v-for="item in t(project.highlights)" :key="item" class="flex gap-2.5">
            <span class="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {{ item }}
          </li>
        </ul>

        <ul class="mt-auto flex flex-wrap gap-1.5 pt-6">
          <li
            v-for="tech in project.stack"
            :key="tech"
            class="rounded bg-ink-800 px-2 py-0.5 font-mono text-[11px] text-ink-300"
          >
            {{ tech }}
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>
