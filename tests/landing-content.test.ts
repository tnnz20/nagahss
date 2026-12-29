import { describe, expect, it } from 'vitest'

import {
  AGENDA_HIGHLIGHTS,
  AGENDA_PHASES,
  FAQS,
  PILLARS,
  PROGRAMS,
  SITE_IDENTITY
} from '~/constants/landing'

describe('landing promotional content', () => {
  it('defines the expected counts matching Design 06 Manna Editorial', () => {
    expect(PILLARS).toHaveLength(4)
    expect(AGENDA_HIGHLIGHTS).toHaveLength(3)
    expect(AGENDA_PHASES).toHaveLength(3)
    expect(PROGRAMS).toHaveLength(7)
    expect(FAQS).toHaveLength(6)
  })

  it('renders Pilar 03 as a burgundy typographic plate and highlights phase 02 as peak', () => {
    const thirdPillar = PILLARS[2]
    expect(thirdPillar?.visual.kind).toBe('plate')

    const peakPhases = AGENDA_PHASES.filter((phase) => phase.isPeak)
    expect(peakPhases).toHaveLength(1)
    expect(peakPhases[0]?.number).toBe('02.')
  })

  it('provides non-empty FAQ answers and keeps promotional copy free of enrollment wording', () => {
    for (const faq of FAQS) {
      expect(faq.answer.trim().length).toBeGreaterThan(20)
    }

    const serialized = JSON.stringify({
      SITE_IDENTITY,
      PILLARS,
      AGENDA_HIGHLIGHTS,
      AGENDA_PHASES,
      PROGRAMS,
      FAQS
    }).toLowerCase()

    expect(serialized).not.toContain('daftar sekarang')
    expect(serialized).not.toContain('pendaftaran dibuka')
    expect(serialized).not.toContain('formulir pendaftaran')
  })
})
