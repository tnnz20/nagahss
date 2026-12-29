<script setup lang="ts">
import { CTA_CAPABILITIES } from '~/constants/landing'

const { openCollabModal } = useCollabModal()
</script>

<template>
  <section class="bg-ink text-canvas">
    <div
      class="manna-container flex flex-col gap-8 py-[var(--space-section-y)] lg:gap-12"
      data-reveal="fade"
    >
      <h2 class="type-h2 max-w-[12em] text-canvas">
        Siap menghadirkan wajah budaya Hulu Sungai Selatan?
      </h2>

      <div class="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-12">
        <UiActionButton variant="large" class="w-full lg:w-fit" @click="openCollabModal()" />

        <ul class="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li
            v-for="item in CTA_CAPABILITIES"
            :key="item"
            class="type-label flex items-center gap-2 text-ink-subtle"
          >
            <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
