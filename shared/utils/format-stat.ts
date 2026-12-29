import type { StatItem } from '#shared/types/landing'

export function easeOutCubic(t: number): number {
  const clamped = Math.min(1, Math.max(0, t))
  return 1 - (1 - clamped) ** 3
}

export function formatStatCounter(
  current: number,
  item: Pick<StatItem, 'decimals' | 'suffix'>
): string {
  const decimals = item.decimals ?? 0
  if (decimals > 0) {
    return `${current.toFixed(decimals)}${item.suffix}`
  }

  return `${Math.round(current).toLocaleString('id-ID')}${item.suffix}`
}
