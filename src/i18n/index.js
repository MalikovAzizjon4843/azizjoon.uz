import { createI18n } from 'vue-i18n'
import uz from './uz.json'
import ru from './ru.json'
import en from './en.json'

export const LANGS = ['uz', 'ru', 'en']

// A ?lang=uz|ru|en link (from the CV, LinkedIn, …) wins over the saved
// language; the router then drops the parameter from the URL.
function initialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (LANGS.includes(fromUrl)) return fromUrl
    const saved = localStorage.getItem('lang')
    if (LANGS.includes(saved)) return saved
  } catch { /* no window or storage */ }
  return 'uz'
}

const i18n = createI18n({
  legacy: false,
  locale: initialLang(),
  fallbackLocale: 'uz',
  messages: { uz, ru, en }
})

export default i18n
