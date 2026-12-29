import { easeOutCubic, formatStatCounter } from '#shared/utils/format-stat'
import { describe, expect, it } from 'vitest'

describe('formatStatCounter', () => {
  it('formats decimal suffix values like 13.7K+', () => {
    expect(formatStatCounter(0, { decimals: 1, suffix: 'K+' })).toBe('0.0K+')
    expect(formatStatCounter(13.7, { decimals: 1, suffix: 'K+' })).toBe('13.7K+')
  })

  it('formats integer values with Indonesian thousands separator', () => {
    expect(formatStatCounter(0, { decimals: 0, suffix: '+' })).toBe('0+')
    expect(formatStatCounter(1688, { decimals: 0, suffix: '+' })).toBe('1.688+')
  })
})

describe('easeOutCubic', () => {
  it('clamps endpoints and accelerates early', () => {
    expect(easeOutCubic(0)).toBe(0)
    expect(easeOutCubic(1)).toBe(1)
    expect(easeOutCubic(-0.5)).toBe(0)
    expect(easeOutCubic(1.5)).toBe(1)
    expect(easeOutCubic(0.5)).toBeGreaterThan(0.5)
  })
})
