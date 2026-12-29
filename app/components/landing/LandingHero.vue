<script setup lang="ts">
import { HERO_STRIP_PHOTOS, MARQUEE_ITEMS, SITE_IDENTITY } from '~/constants/landing'

const { openCollabModal } = useCollabModal()
const isMarqueePaused = ref(false)
const isMarqueePlaying = ref(false)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    isMarqueePaused.value = true
  }
})

function toggleMarquee() {
  isMarqueePaused.value = !isMarqueePaused.value
  isMarqueePlaying.value = !isMarqueePaused.value
}
</script>

<template>
  <section class="bg-canvas">
    <div
      class="manna-container flex flex-col justify-between gap-8 pt-[var(--space-hero-y)] pb-[max(16px,calc(var(--space-hero-y)-32px))] lg:flex-row lg:items-end lg:gap-12"
    >
      <h1 class="type-display max-w-[6.9em] text-ink">
        <span class="block">
          <span class="m-word-mask">
            <span class="m-word-inner" style="--word-delay: 0ms">Wajah&nbsp;</span>
          </span>
          <span class="m-word-mask">
            <span class="m-word-inner" style="--word-delay: 45ms">budaya</span>
          </span>
        </span>
        <span class="block">
          <span class="m-word-mask">
            <span class="m-word-inner" style="--word-delay: 90ms">Hulu&nbsp;</span>
          </span>
          <span class="m-word-mask">
            <span class="m-word-inner" style="--word-delay: 135ms">Sungai</span>
          </span>
        </span>
        <span class="block">
          <span class="m-word-mask">
            <span class="m-word-inner" style="--word-delay: 180ms">Selatan&nbsp;</span>
          </span>
          <span class="m-word-mask">
            <span class="m-word-inner text-accent" style="--word-delay: 225ms">berkarya.</span>
          </span>
        </span>
      </h1>

      <div class="flex max-w-[404px] flex-col gap-6 lg:gap-7">
        <p class="type-body text-ink">
          Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan hadir memperkenalkan pesona Loksado,
          wastra Sasirangan, dan adat Banjar sepanjang tahun.
        </p>

        <UiActionButton variant="dark" @click="openCollabModal()" />
      </div>
    </div>

    <div class="relative overflow-hidden border-t border-surface">
      <div
        :class="[
          'm-marquee-track py-7',
          isMarqueePaused ? 'is-paused' : '',
          isMarqueePlaying ? 'is-playing' : ''
        ]"
      >
        <div
          v-for="copy in 2"
          :key="copy"
          class="flex shrink-0 items-center"
          :aria-hidden="copy === 2 ? 'true' : undefined"
        >
          <template v-for="item in MARQUEE_ITEMS" :key="`${copy}-${item}`">
            <span class="type-label px-10 whitespace-nowrap text-ink-muted">{{ item }}</span>
            <span class="h-12 w-px shrink-0 bg-surface" aria-hidden="true" />
          </template>
        </div>
      </div>

      <div
        class="pointer-events-none absolute inset-y-0 right-0 z-[5] w-24 bg-gradient-to-l from-canvas via-canvas/90 to-transparent"
        aria-hidden="true"
      />

      <button
        type="button"
        class="absolute top-1/2 right-4 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
        :aria-pressed="isMarqueePaused"
        :aria-label="
          isMarqueePaused ? 'Lanjutkan animasi teks berjalan' : 'Jeda animasi teks berjalan'
        "
        @click="toggleMarquee"
      >
        <span
          class="flex h-9 w-9 items-center justify-center rounded-full border border-surface bg-surface-light text-ink transition-colors duration-200 hover:bg-surface"
          aria-hidden="true"
        >
          <svg v-if="!isMarqueePaused" class="h-3.5 w-3.5" viewBox="0 0 14 14" fill="currentColor">
            <rect x="3" y="2" width="2.5" height="10" />
            <rect x="8.5" y="2" width="2.5" height="10" />
          </svg>
          <svg v-else class="h-3.5 w-3.5" viewBox="0 0 14 14" fill="currentColor">
            <path d="M4 2.5L11.5 7L4 11.5V2.5Z" />
          </svg>
        </span>
      </button>
    </div>

    <div class="grid grid-cols-2 lg:flex lg:h-[360px]">
      <div
        v-for="photo in HERO_STRIP_PHOTOS"
        :key="photo.src"
        class="hero-strip-card h-[180px] bg-surface sm:h-[240px] lg:h-full"
      >
        <NuxtImg
          :src="photo.src"
          :alt="photo.alt"
          width="480"
          height="360"
          sizes="(max-width: 1023px) 50vw, 33vw"
          :loading="photo.eager ? 'eager' : 'lazy'"
          :fetchpriority="photo.eager ? 'high' : undefined"
          class="h-full w-full object-cover"
        />
      </div>

      <div
        class="hero-strip-card hero-strip-card-crest flex h-[180px] flex-col justify-between bg-accent p-5 text-canvas sm:h-[240px] lg:h-full lg:p-9"
      >
        <NuxtImg
          :src="SITE_IDENTITY.logoSrc"
          :alt="SITE_IDENTITY.logoAlt"
          width="56"
          height="54"
          class="h-10 w-[42px] object-contain lg:h-[54px] lg:w-[56px]"
        />

        <div class="flex flex-col gap-1.5 lg:gap-2">
          <p class="type-label hidden text-surface lg:block">BAADAT · BABAKAT · BABARKAT</p>
          <p class="type-small text-canvas lg:hidden">{{ SITE_IDENTITY.motto }}</p>
          <p class="type-h3 hidden text-canvas lg:block">Duta Wisata &amp; Budaya Kab. HSS</p>
        </div>
      </div>
    </div>
  </section>
</template>
