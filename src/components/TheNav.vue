<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useLocale } from '../composables/useLocale'
import { profile, ui } from '../data/profile'

const { t, locale, toggle } = useLocale()
const scrolled = ref(false)
const open = ref(false)

const links = ['about', 'services', 'projects', 'experience', 'contact'] as const

const onScroll = () => (scrolled.value = window.scrollY > 12)
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
    :class="scrolled || open ? 'border-b border-ink-800 bg-ink-950/85 backdrop-blur' : 'border-b border-transparent'"
  >
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <a href="#top" class="font-mono text-sm font-semibold text-ink-100">
        <span class="text-accent">~/</span>{{ profile.name.toLowerCase().replace(' ', '-') }}
      </a>

      <div class="hidden items-center gap-8 md:flex">
        <a
          v-for="link in links"
          :key="link"
          :href="`#${link}`"
          class="text-sm text-ink-400 transition-colors hover:text-ink-100"
        >
          {{ t(ui.nav[link]) }}
        </a>
        <button
          type="button"
          class="rounded-md border border-ink-700 px-2.5 py-1 font-mono text-xs text-ink-300 transition-colors hover:border-accent hover:text-accent"
          :aria-label="locale === 'pt' ? 'Switch to English' : 'Mudar para português'"
          @click="toggle"
        >
          {{ locale === 'pt' ? 'EN' : 'PT' }}
        </button>
      </div>

      <div class="flex items-center gap-3 md:hidden">
        <button
          type="button"
          class="rounded-md border border-ink-700 px-2.5 py-1 font-mono text-xs text-ink-300"
          @click="toggle"
        >
          {{ locale === 'pt' ? 'EN' : 'PT' }}
        </button>
        <button
          type="button"
          class="p-2 text-ink-300"
          :aria-expanded="open"
          aria-label="Menu"
          @click="open = !open"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round">
            <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </nav>

    <div v-if="open" class="border-t border-ink-800 px-6 py-4 md:hidden">
      <a
        v-for="link in links"
        :key="link"
        :href="`#${link}`"
        class="block py-2.5 text-ink-300 hover:text-accent"
        @click="open = false"
      >
        {{ t(ui.nav[link]) }}
      </a>
    </div>
  </header>
</template>
