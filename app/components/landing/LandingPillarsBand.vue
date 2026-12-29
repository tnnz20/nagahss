<script setup lang="ts">
import { PILLARS } from '~/constants/landing'
</script>

<template>
  <section id="pesona" class="bg-canvas text-ink">
    <div class="manna-container flex flex-col gap-12 py-[var(--space-section-y)]">
      <div class="flex flex-col gap-8">
        <UiSectionEyebrow label="PESONA BUMI ANTALUDIN" tone="light" bordered />

        <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <h2 class="type-h2 max-w-[12em] text-ink" data-reveal="fade">
            Empat pilar budaya yang kami bawa ke panggung.
          </h2>
          <p class="type-body max-w-[404px] text-ink-light" data-reveal="fade">
            Setiap program promosi mengangkat kekayaan alam Meratus, wastra Sasirangan, kuliner
            kota, dan kreativitas generasi muda.
          </p>
        </div>
      </div>

      <article
        v-for="pillar in PILLARS"
        :key="pillar.id"
        class="grid grid-cols-1 gap-6 border-t border-surface pt-10 lg:grid-cols-[796fr_412fr] lg:gap-8 lg:pt-12"
      >
        <div
          v-if="pillar.visual.kind === 'photo'"
          class="h-[220px] overflow-hidden bg-surface sm:h-[360px] lg:h-[480px]"
          data-reveal="image"
        >
          <NuxtImg
            :src="pillar.visual.src"
            :alt="pillar.visual.alt"
            width="796"
            height="480"
            sizes="(max-width: 1023px) 100vw, 60vw"
            loading="lazy"
            class="h-full w-full object-cover"
          />
        </div>

        <div
          v-else
          class="flex min-h-[260px] flex-col justify-between bg-accent p-7 text-canvas sm:p-10 lg:h-[440px] lg:p-12"
          data-reveal="image"
        >
          <p class="type-label text-surface">{{ pillar.visual.kicker }}</p>
          <h3 class="type-h2 text-canvas">{{ pillar.visual.title }}</h3>
          <p class="type-small text-surface">{{ pillar.visual.footer }}</p>
        </div>

        <div class="flex flex-col gap-5" data-reveal="fade" style="--reveal-delay: 80ms">
          <span
            class="w-fit bg-surface px-2 py-1.5 font-mono text-xs leading-none font-medium tracking-[0.12em] text-accent uppercase"
          >
            {{ pillar.tag }}
          </span>

          <div class="flex flex-col gap-2">
            <h3 class="type-h3 text-ink">{{ pillar.title }}</h3>
            <p class="type-label text-ink-muted">{{ pillar.categories }}</p>
          </div>

          <div class="border-t border-surface pt-5">
            <p class="type-small text-ink-light">{{ pillar.context }}</p>
          </div>

          <div class="flex flex-col gap-2 border-t border-surface pt-5">
            <p class="type-label text-accent">FOKUS PROMOSI:</p>
            <p class="type-body text-ink">{{ pillar.focusBody }}</p>
          </div>

          <a
            :href="pillar.linkHref"
            :target="pillar.isExternal ? '_blank' : undefined"
            :rel="pillar.isExternal ? 'noopener noreferrer' : undefined"
            class="m-case-link type-small inline-flex w-fit items-center gap-1.5 text-ink transition-colors duration-200 hover:text-accent"
          >
            <span class="m-case-link-text">{{ pillar.linkLabel }}</span>
            <UiArrowIcon direction="up-right" size="sm" :stroke-width="1.5" />
          </a>
        </div>
      </article>
    </div>
  </section>
</template>
