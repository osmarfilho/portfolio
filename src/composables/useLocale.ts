import { ref, watchEffect } from 'vue'

export type Locale = 'pt' | 'en'
export type Localized<T = string> = Record<Locale, T>

const STORAGE_KEY = 'locale'

function initialLocale(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'pt' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

const locale = ref<Locale>(initialLocale())

watchEffect(() => {
  localStorage.setItem(STORAGE_KEY, locale.value)
  document.documentElement.lang = locale.value === 'pt' ? 'pt-BR' : 'en'
})

export function useLocale() {
  const t = <T>(value: Localized<T>): T => value[locale.value]
  const toggle = () => (locale.value = locale.value === 'pt' ? 'en' : 'pt')
  return { locale, t, toggle }
}
