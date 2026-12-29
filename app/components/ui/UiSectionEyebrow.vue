<script setup lang="ts">
interface Props {
  label: string
  tone?: 'light' | 'subtle' | 'dark' | 'stone'
  bordered?: boolean
  progressWidthClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  tone: 'light',
  bordered: false,
  progressWidthClass: undefined
})

const borderToneClasses: Record<NonNullable<Props['tone']>, string> = {
  light: 'border-surface',
  subtle: 'border-ink/20',
  dark: 'border-ink-subtle/30',
  stone: 'border-ink'
}
</script>

<template>
  <div
    :class="[
      props.progressWidthClass ? 'flex flex-col gap-5' : 'flex items-center gap-2',
      props.bordered && !props.progressWidthClass
        ? `border-b pb-6 ${borderToneClasses[props.tone]}`
        : ''
    ]"
  >
    <div :class="['flex items-center gap-2', props.tone === 'dark' ? 'text-canvas' : 'text-ink']">
      <span class="h-3 w-3 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      <span class="type-label">{{ props.label }}</span>
    </div>

    <div v-if="props.progressWidthClass" class="h-0.5 w-full bg-ink-subtle/30">
      <div :class="['h-0.5 bg-accent', props.progressWidthClass]" />
    </div>
  </div>
</template>
