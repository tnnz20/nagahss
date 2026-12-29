<script setup lang="ts">
import { FAQS, SITE_IDENTITY } from '~/constants/landing'
</script>

<template>
  <section id="tanya" class="bg-canvas text-ink">
    <div class="manna-container flex flex-col gap-12 py-[var(--space-section-y)]">
      <div class="flex flex-col gap-7">
        <UiSectionEyebrow label="INFORMASI KOLABORASI" tone="light" bordered />

        <h2 class="type-h2 max-w-[14em] text-ink" data-reveal="fade">
          Hal penting sebelum mengundang Utuh Aluh HSS.
        </h2>
      </div>

      <div class="grid grid-cols-1 gap-12 lg:grid-cols-[716fr_404fr] xl:gap-[120px]">
        <div class="flex flex-col">
          <details
            v-for="(faq, index) in FAQS"
            :key="faq.id"
            name="nagahss-faq"
            :open="index === 0"
            class="m-faq-item group border-b border-ink/20 py-6"
          >
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-4 text-left [&::-webkit-details-marker]:hidden"
            >
              <span
                class="type-h3 text-ink-muted transition-colors duration-200 group-open:text-ink hover:text-ink"
              >
                {{ faq.question }}
              </span>

              <UiArrowIcon
                direction="plus"
                size="sm"
                :stroke-width="1.75"
                class="h-[22px] w-[22px] shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-45 group-open:text-accent"
              />
            </summary>

            <p class="type-body pt-4 pr-8 text-ink">{{ faq.answer }}</p>
          </details>
        </div>

        <aside class="flex flex-col gap-5">
          <UiSectionEyebrow label="KOORDINASI RESMI" tone="subtle" bordered />

          <p class="type-body text-ink">
            Seluruh undangan keprotokolan, kolaborasi wisata, dan liputan budaya dikoordinasikan
            langsung bersama Disporapar Kabupaten Hulu Sungai Selatan.
          </p>

          <p class="type-small text-ink-light">
            Komunikasi cepat dapat diarahkan melalui kanal resmi Instagram
            <a
              :href="SITE_IDENTITY.instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold text-accent underline underline-offset-4 transition-colors duration-200 hover:text-accent-hover"
            >
              {{ SITE_IDENTITY.instagramHandle }}
            </a>
            maupun sekretariat di Kota Kandangan.
          </p>

          <div
            class="flex h-[72px] w-[72px] items-center justify-center rounded-full border border-accent bg-surface"
          >
            <NuxtImg
              :src="SITE_IDENTITY.logoSrc"
              :alt="SITE_IDENTITY.logoAlt"
              width="52"
              height="50"
              class="h-[50px] w-[52px] object-contain"
            />
          </div>

          <div class="flex flex-col gap-1">
            <p class="type-h3 text-ink">{{ SITE_IDENTITY.organizerShort }}</p>
            <p class="type-label text-ink-light">SEKRETARIAT KANDANGAN, KALIMANTAN SELATAN</p>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
