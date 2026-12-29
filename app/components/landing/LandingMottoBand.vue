<script setup lang="ts">
import { SITE_IDENTITY } from '~/constants/landing'
</script>

<template>
  <section class="bg-surface text-ink">
    <div class="manna-container flex justify-center py-[var(--space-section-y)]">
      <figure class="flex max-w-[824px] flex-col gap-8" data-reveal="fade">
        <blockquote class="type-pullquote text-ink sm:indent-[-0.388em]">
          “Baadat, Babakat, Babarkat — hadir sebagai wajah muda yang santun menjaga adat Banjar,
          terampil berkarya di panggung budaya, dan memberi manfaat nyata bagi pariwisata Hulu
          Sungai Selatan.”
        </blockquote>

        <figcaption class="flex items-center gap-4">
          <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-canvas">
            <NuxtImg
              :src="SITE_IDENTITY.logoSrc"
              :alt="SITE_IDENTITY.logoAlt"
              width="40"
              height="38"
              class="h-[38px] w-10 object-contain"
            />
          </div>
          <div class="flex flex-col gap-1">
            <span class="type-small font-semibold text-ink">
              Semboyan Resmi {{ SITE_IDENTITY.officialName }}
            </span>
            <span class="type-small text-ink-light">
              {{ SITE_IDENTITY.organizer }}
            </span>
          </div>
        </figcaption>
      </figure>
    </div>
  </section>
</template>
