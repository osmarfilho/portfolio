<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { about, stack, ui } from '../data/profile'
import SectionHeading from './SectionHeading.vue'

const { t } = useLocale()
</script>

<template>
  <section id="about" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="01" :title="t(ui.nav.about)" />

    <div class="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
      <div class="space-y-5 text-lg leading-relaxed text-ink-300">
        <p v-for="(paragraph, i) in t(about)" :key="i" v-reveal>{{ paragraph }}</p>
      </div>

      <div v-reveal>
        <h3 class="mb-5 text-xs font-medium uppercase tracking-wider text-ink-500">{{ t(ui.stackTitle) }}</h3>
        <div class="space-y-6">
          <div v-for="group in stack" :key="group.group.en">
            <p class="mb-2.5 text-sm font-medium text-ink-100">{{ t(group.group) }}</p>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="item in group.items"
                :key="item"
                class="rounded-md border border-ink-800 bg-ink-900 px-2.5 py-1 text-xs text-ink-300"
              >
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
