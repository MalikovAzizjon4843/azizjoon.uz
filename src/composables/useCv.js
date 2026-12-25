import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { portfolioData } from '@/data/portfolio'

// The CV in the current interface language: `cvUrl` for href, `cvFileName`
// for the download attribute. Every CV link on the site reads from here.
export function useCv() {
  const { locale } = useI18n()
  const { resume } = portfolioData.personal
  const cvUrl = computed(() => resume[locale.value] || resume.en)
  const cvFileName = computed(() => cvUrl.value.split('/').pop())
  return { cvUrl, cvFileName }
}
