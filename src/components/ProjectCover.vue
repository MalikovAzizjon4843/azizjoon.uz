<template>
  <div class="cover glass">
    <img
      class="cover__img"
      :src="src"
      :alt="alt"
      :width="SHOT_SIZE.width"
      :height="SHOT_SIZE.height"
      fetchpriority="high"
      decoding="async"
    />
  </div>
</template>

<script setup>
import { SHOT_SIZE } from '@/data/projects'

// Rendered only for projects that have a cover; pages without one use the
// compact header in ProjectView instead of an empty frame.
defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' }
})
</script>

<style scoped lang="scss">
.cover {
  padding: 10px;
  border-radius: 34px;
}

.cover__img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  border-radius: 26px;
  object-fit: cover;
}
</style>
