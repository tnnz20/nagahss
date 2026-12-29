<script setup lang="ts">
type Direction = 'right' | 'down' | 'up-right' | 'plus'

interface Props {
  direction?: Direction
  size?: 'sm' | 'md' | 'lg' | 'xl'
  strokeWidth?: number
}

const props = withDefaults(defineProps<Props>(), {
  direction: 'right',
  size: 'sm',
  strokeWidth: 1.5
})

const icons: Record<Direction, { viewBox: string; d: string }> = {
  right: { viewBox: '0 0 15 13', d: 'M0.5 6.5H13.5M13.5 6.5L8 1M13.5 6.5L8 12' },
  down: { viewBox: '0 0 48 64', d: 'M24 2V60M24 60L6 42M24 60L42 42' },
  'up-right': { viewBox: '0 0 15 13', d: 'M2.5 11.5L12 2M12 2H5M12 2V9' },
  plus: { viewBox: '0 0 22 22', d: 'M11 2V20M2 11H20' }
}

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-[13px] w-[15px]',
  md: 'h-[26px] w-[30px]',
  lg: 'h-[26px] w-[32px]',
  xl: 'h-16 w-12'
}
</script>

<template>
  <svg
    :class="sizeClasses[props.size]"
    :viewBox="icons[props.direction].viewBox"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      :d="icons[props.direction].d"
      stroke="currentColor"
      :stroke-width="props.strokeWidth"
      stroke-linecap="square"
    />
  </svg>
</template>
