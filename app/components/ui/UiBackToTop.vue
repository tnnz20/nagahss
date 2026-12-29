<script setup lang="ts">
const isVisible = ref(false)

function updateVisibility() {
  isVisible.value = window.scrollY > 480
}

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

onMounted(() => {
  updateVisibility()
  window.addEventListener('scroll', updateVisibility, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateVisibility)
})
</script>

<template>
  <button
    type="button"
    :class="[
      'm-back-to-top fixed right-5 bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-[1px] border border-ink-subtle/30 bg-ink text-canvas lg:right-8 lg:bottom-8',
      isVisible ? 'is-visible' : ''
    ]"
    aria-label="Kembali ke atas"
    title="Kembali ke atas"
    :aria-hidden="!isVisible"
    :tabindex="isVisible ? 0 : -1"
    @click="scrollToTop"
  >
    <UiArrowIcon
      direction="right"
      size="sm"
      :stroke-width="1.75"
      class="m-back-to-top-arrow -rotate-90 transition-transform duration-200"
    />
  </button>
</template>
