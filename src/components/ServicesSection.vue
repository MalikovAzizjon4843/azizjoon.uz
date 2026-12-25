<template>
  <section id="services" class="section wrap" aria-labelledby="services-title">
    <div class="section-head">
      <h2 id="services-title" class="section-title">{{ t('services.title') }}</h2>
    </div>
    <ul class="services">
      <li v-for="s in SERVICES" :key="s.key" class="service glass glass--regular">
        <GemMark class="service__gem" />
        <h3 class="service__title">{{ t(`services.items.${s.key}.title`) }}</h3>
        <p class="service__text">{{ t(`services.items.${s.key}.text`) }}</p>
        <RouterLink
          class="service__link"
          :to="{ path: '/projects', query: { category: s.category } }"
          :aria-label="`${t('services.link')}: ${t(`category.${s.category}`)}`"
        >
          {{ t('services.link') }} <span aria-hidden="true">→</span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import GemMark from './GemMark.vue'

// Texts live in i18n under services.items.<key>; `category` is the /projects
// filter each card links to.
const SERVICES = [
  { key: 'government', category: 'government' },
  { key: 'business', category: 'client' },
  { key: 'web', category: 'client' }
]

const { t } = useI18n()
</script>

<style scoped lang="scss">
.services {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.service {
  border-radius: 30px;
  padding: 30px;
  display: flex;
  flex-direction: column;

  &:has(.service__link:focus-visible) {
    outline: 2px solid var(--accent-deep);
    outline-offset: 3px;
  }
}

.service__gem {
  width: 40px;
  height: 40px;
}

.service__title {
  margin: 20px 0 0;
  font-weight: 800;
  font-stretch: 125%;
  font-size: 24px;
  letter-spacing: -.03em;
  line-height: 1.12;
}

.service__text {
  margin: 12px 0 0;
  color: var(--muted);
}

// Like the project cards, the link covers the whole card.
.service__link {
  margin-top: auto;
  padding-top: 14px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  font-size: 14px;
  font-weight: 700;
  color: var(--accent-text);
  text-underline-offset: 4px;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }

  &:focus-visible {
    outline: none;
  }
}

@media (max-width: 960px) {
  .services {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .service {
    padding: 24px;
  }
}
</style>
