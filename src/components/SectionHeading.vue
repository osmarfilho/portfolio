<script setup lang="ts">
defineProps<{ index: string; title: string }>()
</script>

<template>
  <div v-reveal class="mb-12 flex items-baseline gap-4">
    <span class="font-mono text-sm text-accent">{{ index }}</span>
    <h2 class="text-3xl font-semibold tracking-tight text-ink-100 sm:text-4xl">{{ title }}</h2>
    <span class="ml-2 h-px flex-1 bg-ink-800" aria-hidden="true" />
  </div>
</template>
