import { z } from 'zod'

export const collabInquirySchema = z.object({
  organizationName: z.string().trim().min(2, 'Nama instansi, sekolah, atau komunitas wajib diisi.'),
  contactName: z.string().trim().min(2, 'Nama narahubung wajib diisi.'),
  contactChannel: z.string().trim().min(5, 'Nomor WhatsApp atau alamat email aktif wajib diisi.'),
  eventDate: z.string().trim().min(1, 'Perkiraan tanggal kegiatan wajib diisi.'),
  programInterest: z.string().trim().min(1, 'Pilih salah satu program kolaborasi.'),
  message: z
    .string()
    .trim()
    .min(10, 'Tuliskan ringkasan acara atau kebutuhan kolaborasi minimal 10 karakter.')
})

export type CollabInquiryInput = z.infer<typeof collabInquirySchema>

export function formatCollabBrief(data: CollabInquiryInput): string {
  return [
    'Undangan Kolaborasi — Pawadahan Utuh Aluh HSS (@nagahss)',
    `Instansi/Komunitas : ${data.organizationName}`,
    `Narahubung         : ${data.contactName}`,
    `Kontak (WA/Email)  : ${data.contactChannel}`,
    `Tanggal Kegiatan   : ${data.eventDate}`,
    `Program Kolaborasi : ${data.programInterest}`,
    `Ringkasan Acara    : ${data.message}`
  ].join('\n')
}
