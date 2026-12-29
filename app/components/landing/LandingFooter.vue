<script setup lang="ts">
import { FOOTER_COLUMNS, SITE_IDENTITY } from '~/constants/landing'

const { openCollabModal } = useCollabModal()
</script>

<template>
  <footer class="bg-canvas text-ink">
    <div class="manna-container flex flex-col gap-10 pt-8 pb-12 lg:gap-14 lg:pt-6">
      <div class="flex items-center justify-center">
        <p
          class="w-full text-center text-[clamp(4rem,16.4vw,14.5rem)] leading-[0.86] font-semibold tracking-[-0.04em] text-ink select-none"
          aria-hidden="true"
        >
          {{ SITE_IDENTITY.wordmark }}
        </p>
      </div>

      <div class="grid grid-cols-2 gap-8 lg:grid-cols-4">
        <div v-for="(links, colIndex) in FOOTER_COLUMNS" :key="colIndex" class="flex flex-col">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            class="type-h3 border-b border-surface py-4 text-ink transition-colors duration-200 hover:text-accent"
          >
            {{ link.label }}
          </a>
        </div>

        <div class="col-span-2 flex flex-col gap-5 lg:col-span-1">
          <UiActionButton variant="dark" @click="openCollabModal()" />

          <a
            :href="SITE_IDENTITY.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="type-h3 w-fit text-accent transition-colors duration-200 hover:text-accent-hover"
          >
            {{ SITE_IDENTITY.instagramHandle }}
          </a>

          <div class="flex items-center gap-3">
            <NuxtImg
              :src="SITE_IDENTITY.logoSrc"
              :alt="SITE_IDENTITY.logoAlt"
              width="32"
              height="30"
              class="h-[30px] w-8 object-contain"
            />
            <span class="type-small text-ink-light">
              {{ SITE_IDENTITY.organizerShort }}
            </span>
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-4">
        <p class="type-label text-ink">
          Berbasis di Kandangan, Kabupaten Hulu Sungai Selatan, Kalimantan Selatan.
        </p>

        <div
          class="flex flex-col gap-3 border-t border-surface pt-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p class="type-label text-ink">© PAWADAHAN UTUH ALUH HSS 2026.</p>
          <p class="type-label text-ink">BAADAT | BABAKAT | BABARKAT | @NAGAHSS</p>
        </div>
      </div>
    </div>
  </footer>
</template>
