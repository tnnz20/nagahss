<script setup lang="ts">
import { easeOutCubic, formatStatCounter } from '#shared/utils/format-stat'

import { ABOUT_STATS, SITE_IDENTITY } from '~/constants/landing'

const { openCollabModal } = useCollabModal()

const statsRef = ref<HTMLElement | null>(null)
const displayValues = ref<string[]>(ABOUT_STATS.map((stat) => stat.value))

let observer: IntersectionObserver | null = null
let rafId: number | null = null

function runCountUp(durationMs = 1200) {
  let start: number | null = null

  function tick(now: number) {
    if (start === null) {
      start = now
    }
    const progress = Math.min(1, (now - start) / durationMs)
    const eased = easeOutCubic(progress)

    displayValues.value = ABOUT_STATS.map((stat) =>
      progress >= 1 ? stat.value : formatStatCounter(stat.countTo * eased, stat)
    )

    if (progress < 1) {
      rafId = window.requestAnimationFrame(tick)
    } else {
      rafId = null
    }
  }

  rafId = window.requestAnimationFrame(tick)
}

onMounted(() => {
  if (!statsRef.value) {
    return
  }

  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 700 : 1200

  observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return
      }
      observer?.disconnect()
      observer = null
      runCountUp(duration)
    },
    { threshold: 0.15 }
  )

  observer.observe(statsRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
})
</script>

<template>
  <section id="profil" class="bg-ink text-canvas">
    <div
      class="manna-container grid grid-cols-1 gap-12 py-[var(--space-section-y)] lg:grid-cols-[716fr_404fr] xl:gap-[120px]"
    >
      <div class="flex flex-col gap-8 lg:gap-10">
        <UiSectionEyebrow label="PERAN & IDENTITAS" tone="dark" bordered data-reveal="rule" />

        <h2 class="type-statement text-canvas" data-reveal="fade">
          Warisan adat Banjar dan alam Meratus layak dikenal lebih luas, bukan sekadar menjadi
          cerita lokal.
        </h2>

        <p class="type-statement text-ink-subtle" data-reveal="fade" style="--reveal-delay: 120ms">
          Pawadahan Utuh Aluh menjadi jembatan resmi antara tradisi Bumi Antaludin dan audiens
          modern.
        </p>

        <a
          href="#pesona"
          class="hidden w-fit pt-6 text-ink-subtle transition-colors duration-200 hover:text-canvas lg:inline-flex"
          aria-label="Lanjut ke bagian Pesona Bumi Antaludin"
        >
          <UiArrowIcon direction="down" size="xl" :stroke-width="1.5" />
        </a>
      </div>

      <div class="flex flex-col gap-8">
        <UiSectionEyebrow label="TENTANG NAGAHSS" tone="dark" progress-width-class="w-1/3" />

        <div ref="statsRef" class="grid grid-cols-2 gap-6 lg:grid-cols-1 lg:gap-8">
          <div
            v-for="(stat, index) in ABOUT_STATS"
            :key="stat.value"
            class="flex flex-col gap-2"
            data-reveal="fade"
            :style="{ '--reveal-delay': `${index * 90}ms` }"
          >
            <p class="type-h2 text-canvas tabular-nums">
              <span class="sr-only">{{ stat.value }}</span>
              <span aria-hidden="true">{{ displayValues[index] }}</span>
            </p>
            <p class="type-h3 text-surface">{{ stat.title }}</p>
            <p class="type-small hidden text-ink-subtle sm:block">{{ stat.description }}</p>
          </div>
        </div>

        <div
          class="flex flex-col gap-4 border-t border-ink-subtle/30 pt-8"
          data-reveal="fade"
          style="--reveal-delay: 160ms"
        >
          <div class="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-canvas">
            <NuxtImg
              :src="SITE_IDENTITY.logoSrc"
              :alt="SITE_IDENTITY.logoAlt"
              width="52"
              height="50"
              class="h-[50px] w-[52px] object-contain"
            />
          </div>

          <div class="flex flex-col gap-1">
            <h3 class="type-h3 text-canvas">{{ SITE_IDENTITY.officialName }}</h3>
            <p class="type-label text-ink-subtle">DISPORAPAR KAB. HULU SUNGAI SELATAN</p>
          </div>

          <p class="type-small text-ink-subtle">
            Bernaung resmi di bawah Pemerintah Kabupaten Hulu Sungai Selatan untuk promosi
            pariwisata dan pelestarian budaya Banjar.
          </p>

          <UiActionButton variant="light" class="mt-2" @click="openCollabModal()" />
        </div>
      </div>
    </div>
  </section>
</template>
