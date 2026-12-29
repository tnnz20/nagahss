<script setup lang="ts">
import { AGENDA_HIGHLIGHTS, AGENDA_PHASES } from '~/constants/landing'
</script>

<template>
  <section id="agenda" class="bg-ink text-canvas">
    <div class="manna-container flex flex-col gap-16 py-[var(--space-section-y)] lg:gap-20">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-[716fr_404fr] xl:gap-[120px]">
        <div class="flex flex-col gap-7">
          <UiSectionEyebrow label="AGENDA & KOLABORASI" tone="dark" bordered />

          <h2 class="type-h2 text-canvas" data-reveal="fade">
            Terbuka untuk acara resmi dan promosi.
          </h2>

          <p class="type-statement text-ink-subtle" data-reveal="fade" style="--reveal-delay: 80ms">
            Dari pendampingan tamu kehormatan hingga panggung festival nasional sepanjang Januari
            sampai Desember.
          </p>
        </div>

        <div class="flex flex-col gap-5">
          <UiSectionEyebrow label="SOROTAN MUSIM" tone="dark" progress-width-class="w-2/5" />

          <div
            v-for="(item, index) in AGENDA_HIGHLIGHTS"
            :key="item.kicker"
            :class="[
              'flex flex-col gap-1',
              index < AGENDA_HIGHLIGHTS.length - 1 ? 'border-b border-ink-subtle/30 pb-4' : ''
            ]"
            data-reveal="fade"
            :style="{ '--reveal-delay': `${index * 80}ms` }"
          >
            <p class="type-label text-canvas">{{ item.kicker }}</p>
            <p class="type-small text-ink-subtle">{{ item.description }}</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div
          v-for="(phase, index) in AGENDA_PHASES"
          :key="phase.number"
          :class="[
            'flex flex-col gap-4 pt-7',
            phase.isPeak ? 'border-t-2 border-accent-soft' : 'border-t border-ink-subtle/30'
          ]"
          data-reveal="fade"
          :style="{ '--reveal-delay': `${index * 80}ms` }"
        >
          <p :class="['type-h2 tabular-nums', phase.isPeak ? 'text-accent-soft' : 'text-canvas']">
            {{ phase.number }}
          </p>
          <h3 class="type-h3 text-canvas">{{ phase.title }}</h3>
          <p class="type-small max-w-[26em] text-ink-subtle">{{ phase.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
