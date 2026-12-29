<script setup lang="ts">
import {
  collabInquirySchema,
  formatCollabBrief,
  type CollabInquiryInput
} from '#shared/utils/collab-schema'

import { PROGRAMS, SITE_IDENTITY } from '~/constants/landing'

const { isOpen, closeCollabModal } = useCollabModal()

const programOptions = PROGRAMS.map((item) => item.title)

const fieldClass =
  'rounded-[1px] border border-ink/25 bg-canvas px-3 type-small text-ink outline-none placeholder:text-ink-muted focus:border-accent'

const createEmptyForm = (): CollabInquiryInput => ({
  organizationName: '',
  contactName: '',
  contactChannel: '',
  eventDate: '',
  programInterest: programOptions[0] ?? '',
  message: ''
})

const form = reactive<CollabInquiryInput>(createEmptyForm())
const fieldErrors = ref<Partial<Record<keyof CollabInquiryInput, string>>>({})
const submittedBrief = ref<string | null>(null)
const copied = ref(false)
const copyError = ref(false)

watch(isOpen, (open) => {
  if (!open) {
    fieldErrors.value = {}
    copied.value = false
    copyError.value = false
  }
})

function resetForm() {
  submittedBrief.value = null
  copied.value = false
  copyError.value = false
  fieldErrors.value = {}
  Object.assign(form, createEmptyForm())
}

function handleSubmit() {
  fieldErrors.value = {}
  const result = collabInquirySchema.safeParse(form)

  if (!result.success) {
    for (const issue of result.error.issues) {
      const key = issue.path[0] as keyof CollabInquiryInput | undefined
      if (key && !fieldErrors.value[key]) {
        fieldErrors.value[key] = issue.message
      }
    }
    return
  }

  submittedBrief.value = formatCollabBrief(result.data)
}

async function handleCopyBrief() {
  if (!submittedBrief.value || !import.meta.client || !navigator.clipboard) {
    copyError.value = true
    return
  }

  try {
    await navigator.clipboard.writeText(submittedBrief.value)
    copyError.value = false
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copyError.value = true
  }
}
</script>

<template>
  <UModal
    v-model:open="isOpen"
    title="Undang Kolaborasi Nagahss"
    description="Sampaikan kebutuhan acara resmi, promosi wisata, seminar budaya, atau konten digital bersama Pawadahan Utuh Aluh Kab. HSS."
    :ui="{
      content: 'bg-canvas text-ink rounded-[2px] border border-surface sm:max-w-xl',
      header: 'border-b border-surface px-6 py-5',
      body: 'px-6 py-6'
    }"
  >
    <template #body>
      <div v-if="submittedBrief" class="flex flex-col gap-5">
        <div class="border-l-2 border-accent bg-surface p-4">
          <p class="type-label text-accent">Ringkasan siap dikirim</p>
          <p class="type-small mt-1 text-ink">
            Pengiriman otomatis ke server akan diaktifkan pada tahap berikutnya. Sementara ini,
            salin ringkasan di bawah dan kirimkan melalui DM Instagram resmi
            {{ SITE_IDENTITY.instagramHandle }}.
          </p>
        </div>

        <pre
          class="overflow-x-auto bg-surface p-4 font-mono text-xs leading-5 whitespace-pre-wrap text-ink"
          >{{ submittedBrief }}</pre>

        <p v-if="copyError" class="type-small text-accent underline">
          Gagal menyalin otomatis. Silakan blok dan salin teks ringkasan secara manual.
        </p>

        <div class="flex flex-col gap-3 sm:flex-row">
          <UiActionButton
            :label="copied ? 'Ringkasan Tersalin' : 'Salin Ringkasan'"
            variant="dark"
            @click="handleCopyBrief"
          />

          <a
            :href="SITE_IDENTITY.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="type-small inline-flex min-h-[44px] items-center justify-center rounded-[1px] border border-ink px-4 text-ink transition-colors duration-200 hover:bg-ink hover:text-canvas"
          >
            Buka {{ SITE_IDENTITY.instagramHandle }}
          </a>
        </div>

        <button
          type="button"
          class="type-small w-fit cursor-pointer text-ink-muted underline underline-offset-4 hover:text-ink"
          @click="resetForm"
        >
          Ubah atau buat undangan baru
        </button>
      </div>

      <form v-else class="flex flex-col gap-4" novalidate @submit.prevent="handleSubmit">
        <div class="flex flex-col gap-1.5">
          <label for="collab-org" class="type-small text-ink">
            Instansi / Sekolah / Komunitas
          </label>
          <input
            id="collab-org"
            v-model="form.organizationName"
            type="text"
            placeholder="Contoh: Disporapar / SMAN / Komunitas Kreatif"
            :class="['h-11', fieldClass]"
          />
          <p
            v-if="fieldErrors.organizationName"
            role="alert"
            class="text-xs font-medium text-accent"
          >
            ! {{ fieldErrors.organizationName }}
          </p>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="flex flex-col gap-1.5">
            <label for="collab-contact" class="type-small text-ink">Nama Narahubung</label>
            <input
              id="collab-contact"
              v-model="form.contactName"
              type="text"
              placeholder="Nama lengkap"
              :class="['h-11', fieldClass]"
            />
            <p v-if="fieldErrors.contactName" role="alert" class="text-xs font-medium text-accent">
              ! {{ fieldErrors.contactName }}
            </p>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="collab-channel" class="type-small text-ink">WhatsApp / Email Aktif</label>
            <input
              id="collab-channel"
              v-model="form.contactChannel"
              type="text"
              placeholder="08xx / nama@instansi.id"
              :class="['h-11', fieldClass]"
            />
            <p
              v-if="fieldErrors.contactChannel"
              role="alert"
              class="text-xs font-medium text-accent"
            >
              ! {{ fieldErrors.contactChannel }}
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="flex flex-col gap-1.5">
            <label for="collab-date" class="type-small text-ink">Perkiraan Tanggal</label>
            <input
              id="collab-date"
              v-model="form.eventDate"
              type="date"
              :class="['h-11', fieldClass]"
            />
            <p v-if="fieldErrors.eventDate" role="alert" class="text-xs font-medium text-accent">
              ! {{ fieldErrors.eventDate }}
            </p>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="collab-program" class="type-small text-ink">Program Kolaborasi</label>
            <select
              id="collab-program"
              v-model="form.programInterest"
              :class="['h-11', fieldClass]"
            >
              <option v-for="option in programOptions" :key="option" :value="option">
                {{ option }}
              </option>
            </select>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="collab-message" class="type-small text-ink"
            >Ringkasan Acara / Kebutuhan</label
          >
          <textarea
            id="collab-message"
            v-model="form.message"
            rows="4"
            placeholder="Jelaskan lokasi, tujuan kegiatan, dan bentuk dukungan yang diharapkan dari Utuh Aluh HSS."
            :class="['py-2.5', fieldClass]"
          />
          <p v-if="fieldErrors.message" role="alert" class="text-xs font-medium text-accent">
            ! {{ fieldErrors.message }}
          </p>
        </div>

        <div class="flex items-center justify-between pt-2">
          <button
            type="button"
            class="type-small cursor-pointer text-ink-muted hover:text-ink"
            @click="closeCollabModal"
          >
            Batal
          </button>

          <UiActionButton type="submit" label="Siapkan Ringkasan" variant="dark" />
        </div>
      </form>
    </template>
  </UModal>
</template>
