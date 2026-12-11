<script setup lang="ts">
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import TheNav from './components/TheNav.vue'
import { useLocale } from './composables/useLocale'
import { profile, ui } from './data/profile'

const { t } = useLocale()
const year = new Date().getFullYear()
</script>

<template>
  <TheNav />
  <main>
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <ProjectsSection />
    <ExperienceSection />
    <ContactSection />
  </main>
  <footer class="border-t border-ink-800">
    <div class="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-ink-500 sm:flex-row sm:justify-between">
      <p>© {{ year }} {{ profile.name }}</p>
      <p class="font-mono text-xs">{{ t(ui.footer) }}</p>
    </div>
  </footer>
</template>
