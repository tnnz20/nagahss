<script setup lang="ts">
interface Props {
  label?: string
  variant?: 'outline' | 'dark' | 'light' | 'large'
  type?: 'button' | 'submit'
}

const props = withDefaults(defineProps<Props>(), {
  label: 'Undang Kolaborasi',
  variant: 'dark',
  type: 'button'
})

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  outline:
    'min-h-[44px] gap-4 rounded-[1px] border border-ink bg-transparent py-[5px] pr-[5px] pl-[11px] type-small text-ink hover:border-ink hover:bg-ink hover:text-canvas focus-visible:bg-ink focus-visible:text-canvas',
  dark: 'min-h-[44px] gap-4 rounded-[1px] bg-ink py-1.5 pr-1.5 pl-3 type-small text-canvas hover:bg-ink/90',
  light:
    'min-h-[44px] gap-4 rounded-[1px] bg-canvas py-1.5 pr-1.5 pl-3 type-small text-ink hover:bg-surface',
  large:
    'min-h-[72px] gap-8 rounded-[2px] bg-canvas py-2.5 pr-3 pb-3 pl-6 type-pullquote text-ink hover:bg-surface sm:min-h-[86px]'
}

const arrowBoxClasses: Record<NonNullable<Props['variant']>, string> = {
  outline: 'h-8 w-8 rounded-[1px] bg-accent text-canvas group-hover:bg-accent-hover',
  dark: 'h-8 w-8 rounded-[1px] bg-accent text-canvas group-hover:bg-accent-hover',
  light: 'h-8 w-8 rounded-[1px] bg-accent text-canvas group-hover:bg-accent-hover',
  large: 'h-12 w-12 rounded-[4px] bg-accent text-canvas group-hover:bg-accent-hover sm:h-16 sm:w-16'
}
</script>

<template>
  <button
    :type="props.type"
    :class="[
      'm-btn group inline-flex cursor-pointer items-center justify-between self-start whitespace-nowrap',
      variantClasses[props.variant]
    ]"
  >
    <span class="m-roll">
      <span class="m-roll-track">
        <span class="block">{{ props.label }}</span>
        <span class="m-roll-clone block" aria-hidden="true">{{ props.label }}</span>
      </span>
    </span>

    <span
      :class="[
        'm-arrow-box flex shrink-0 items-center justify-center',
        arrowBoxClasses[props.variant]
      ]"
      aria-hidden="true"
    >
      <UiArrowIcon
        direction="right"
        :size="props.variant === 'large' ? 'md' : 'sm'"
        :stroke-width="props.variant === 'large' ? 2 : 1.5"
        class="m-arrow-svg"
      />
    </span>
  </button>
</template>
