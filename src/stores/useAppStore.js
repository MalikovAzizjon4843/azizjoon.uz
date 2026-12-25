import { defineStore } from 'pinia'
import { ref } from 'vue'
import i18n, { LANGS } from '@/i18n'

export { LANGS }
const THEME_COLORS = { dark: '#051421', light: '#DCEBF2' }
// Keys written by the removed multi-version layout system.
const LEGACY_KEYS = ['version']

function read(key) {
  try { return localStorage.getItem(key) } catch { return null }
}

function write(key, value) {
  try { localStorage.setItem(key, value) } catch { /* storage unavailable */ }
}

export const useAppStore = defineStore('app', () => {
  const theme = ref('dark')
  const lang = ref('uz')

  function setTheme(t) {
    theme.value = t
    write('theme', t)
    document.documentElement.setAttribute('data-theme', t)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', THEME_COLORS[t])
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  function setLang(l) {
    lang.value = l
    write('lang', l)
    i18n.global.locale.value = l
    document.documentElement.setAttribute('lang', l)
  }

  function init() {
    try { LEGACY_KEYS.forEach((k) => localStorage.removeItem(k)) } catch { /* ignore */ }

    // Already resolved from ?lang or storage by the i18n setup; this saves it.
    setLang(i18n.global.locale.value)

    const savedTheme = read('theme')
    setTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark')
  }

  return { theme, lang, setTheme, toggleTheme, setLang, init }
})
