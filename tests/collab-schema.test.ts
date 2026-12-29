import { collabInquirySchema, formatCollabBrief } from '#shared/utils/collab-schema'
import { describe, expect, it } from 'vitest'

describe('collabInquirySchema', () => {
  it('accepts a valid collaboration inquiry', () => {
    const result = collabInquirySchema.safeParse({
      organizationName: 'Disporapar Kab. HSS',
      contactName: 'Rizky Pratama',
      contactChannel: '081234567890',
      eventDate: '2026-07-18',
      programInterest: 'On Duty & Keprotokolan',
      message: 'Mengundang pendampingan tamu kehormatan pada Festival Bamboo Rafting Loksado.'
    })

    expect(result.success).toBe(true)
  })

  it('rejects empty fields with Indonesian validation messages', () => {
    const result = collabInquirySchema.safeParse({
      organizationName: '',
      contactName: '',
      contactChannel: '',
      eventDate: '',
      programInterest: '',
      message: 'pendek'
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      const messages = result.error.issues.map((issue) => issue.message)
      expect(messages).toContain('Nama instansi, sekolah, atau komunitas wajib diisi.')
      expect(messages).toContain('Nama narahubung wajib diisi.')
      expect(messages).toContain(
        'Tuliskan ringkasan acara atau kebutuhan kolaborasi minimal 10 karakter.'
      )
    }
  })

  it('formats a clean collaboration brief summary', () => {
    const brief = formatCollabBrief({
      organizationName: 'SMAN 1 Kandangan',
      contactName: 'Siti Aulia',
      contactChannel: 'siti@sman1kandangan.sch.id',
      eventDate: '2026-05-12',
      programInterest: 'Seminar Budaya Pemuda',
      message: 'Permohonan pemateri dialog adat Banjar untuk siswa kelas XI.'
    })

    expect(brief).toContain('SMAN 1 Kandangan')
    expect(brief).toContain('Seminar Budaya Pemuda')
    expect(brief).toContain('2026-05-12')
    expect(brief).toContain('@nagahss')
  })
})
