<script setup lang="ts">
import { PROGRAMS } from '~/constants/landing'

const activeIndex = ref(0)
const activeProgram = computed(() => PROGRAMS[activeIndex.value] ?? PROGRAMS[0])

function selectProgram(index: number) {
  activeIndex.value = index
}

function handlePointerEnter(event: PointerEvent, index: number) {
  if (event.pointerType === 'mouse') {
    selectProgram(index)
  }
}

function handleKeydown(event: KeyboardEvent, index: number) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    selectProgram((index + 1) % PROGRAMS.length)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    selectProgram((index - 1 + PROGRAMS.length) % PROGRAMS.length)
  } else if (event.key === 'Home') {
    event.preventDefault()
    selectProgram(0)
  } else if (event.key === 'End') {
    event.preventDefault()
    selectProgram(PROGRAMS.length - 1)
  }
}
</script>

<template>
  <section id="program" class="bg-surface text-ink">
    <div class="manna-container flex flex-col gap-10 py-[var(--space-section-y)] lg:gap-12">
      <UiSectionEyebrow label="PROGRAM & LAYANAN" tone="stone" bordered />

      <div class="grid grid-cols-1 gap-10 lg:grid-cols-[612fr_588fr]">
        <div role="tablist" aria-label="Program dan layanan Nagahss" class="flex flex-col">
          <button
            v-for="(program, index) in PROGRAMS"
            :id="`program-tab-${program.id}`"
            :key="program.id"
            type="button"
            role="tab"
            :aria-selected="activeIndex === index"
            :aria-controls="`program-panel-${program.id}`"
            :class="[
              'flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-200 lg:py-5',
              index < PROGRAMS.length - 1 ? 'border-b border-ink-subtle' : ''
            ]"
            @click="selectProgram(index)"
            @pointerenter="handlePointerEnter($event, index)"
            @focus="selectProgram(index)"
            @keydown="handleKeydown($event, index)"
          >
            <span
              :class="[
                'type-statement transition-colors duration-200',
                activeIndex === index ? 'text-accent' : 'text-ink-muted hover:text-ink'
              ]"
            >
              {{ program.title }}
            </span>

            <UiArrowIcon
              direction="right"
              size="lg"
              :stroke-width="2"
              :class="[
                'shrink-0 text-accent transition-opacity duration-200',
                activeIndex === index ? 'opacity-100' : 'opacity-0'
              ]"
            />
          </button>
        </div>

        <div
          v-if="activeProgram"
          :id="`program-panel-${activeProgram.id}`"
          :key="activeProgram.id"
          role="tabpanel"
          :aria-labelledby="`program-tab-${activeProgram.id}`"
          class="m-panel-enter flex flex-col gap-5 lg:gap-6"
        >
          <div class="h-[260px] w-full overflow-hidden bg-canvas sm:h-[360px] lg:h-[440px]">
            <NuxtImg
              :src="activeProgram.imageSrc"
              :alt="activeProgram.imageAlt"
              width="588"
              height="440"
              sizes="(max-width: 1023px) 100vw, 45vw"
              loading="eager"
              class="h-full w-full object-cover"
            />
          </div>

          <p class="type-body text-ink">{{ activeProgram.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
