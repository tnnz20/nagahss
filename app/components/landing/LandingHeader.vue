<script setup lang="ts">
import { NAV_LINKS, SITE_IDENTITY } from '~/constants/landing'

const isMobileMenuOpen = ref(false)
const isStuck = ref(false)
const isHidden = ref(false)
const { openCollabModal } = useCollabModal()

let lastScrollY = 0

function handleScroll() {
  const y = window.scrollY
  isStuck.value = y > 8
  if (!isMobileMenuOpen.value && y > 120 && y > lastScrollY + 4) {
    isHidden.value = true
  } else if (y < lastScrollY - 4 || y <= 120) {
    isHidden.value = false
  }
  lastScrollY = y
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false
  }
}

watch(isMobileMenuOpen, (open) => {
  if (!import.meta.client) {
    return
  }
  document.documentElement.style.overflow = open ? 'hidden' : ''
  if (open) {
    isHidden.value = false
  }
})

onMounted(() => {
  lastScrollY = window.scrollY
  isStuck.value = lastScrollY > 8
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  document.documentElement.style.overflow = ''
})

function handleOpenCollab() {
  isMobileMenuOpen.value = false
  openCollabModal()
}
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-50 bg-canvas transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
      isStuck ? 'shadow-[inset_0_-1px_0_var(--color-surface)]' : '',
      isHidden ? '-translate-y-full' : 'translate-y-0'
    ]"
  >
    <div
      :class="[
        'manna-container flex items-center justify-between transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        isStuck ? 'h-[60px]' : 'h-[76px]'
      ]"
    >
      <a
        href="#beranda"
        class="inline-flex min-h-[44px] items-center gap-2.5 text-ink lg:gap-3"
        aria-label="Kembali ke beranda Nagahss"
      >
        <NuxtImg
          :src="SITE_IDENTITY.logoSrc"
          :alt="SITE_IDENTITY.logoAlt"
          width="36"
          height="34"
          class="h-7 w-[30px] object-contain lg:h-[34px] lg:w-[36px]"
          loading="eager"
        />
        <span class="text-[19px] leading-none font-semibold tracking-[-0.03em] lg:text-[22px]">
          {{ SITE_IDENTITY.wordmark }}
        </span>
      </a>

      <div class="hidden items-center gap-8 lg:flex xl:gap-10">
        <nav aria-label="Navigasi utama" class="flex items-center gap-7 xl:gap-9">
          <a
            v-for="item in NAV_LINKS"
            :key="item.href"
            :href="item.href"
            class="type-small flex min-h-[44px] items-center text-ink transition-colors duration-200 hover:text-accent"
          >
            {{ item.label }}
          </a>
        </nav>

        <UiActionButton variant="outline" @click="handleOpenCollab" />
      </div>

      <button
        type="button"
        class="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-ink lg:hidden"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-menu-overlay"
        :aria-label="isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <span class="relative flex h-[18px] w-[28px] flex-col justify-between" aria-hidden="true">
          <span class="block h-[2px] w-full bg-current transition-transform duration-200" />
          <span class="block h-[2px] w-full bg-current transition-transform duration-200" />
          <span class="block h-[2px] w-full bg-current transition-transform duration-200" />
        </span>
      </button>
    </div>

    <Teleport to="body">
      <div
        v-if="isMobileMenuOpen"
        id="mobile-menu-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Navigasi seluler"
        class="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 pt-5 pb-10 text-canvas"
      >
        <div class="flex h-[56px] items-center justify-between">
          <a
            href="#beranda"
            class="inline-flex items-center gap-2.5 text-canvas"
            @click="isMobileMenuOpen = false"
          >
            <NuxtImg
              :src="SITE_IDENTITY.logoSrc"
              :alt="SITE_IDENTITY.logoAlt"
              width="32"
              height="30"
              class="h-7 w-[30px] object-contain"
            />
            <span class="text-[19px] leading-none font-semibold tracking-[-0.03em]">
              {{ SITE_IDENTITY.wordmark }}
            </span>
          </a>

          <button
            type="button"
            class="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-canvas"
            aria-label="Tutup menu navigasi"
            @click="isMobileMenuOpen = false"
          >
            <UiArrowIcon direction="plus" size="md" :stroke-width="1.5" class="rotate-45" />
          </button>
        </div>

        <nav class="flex flex-col">
          <a
            v-for="(item, index) in NAV_LINKS"
            :key="item.href"
            :href="item.href"
            :style="{ '--menu-delay': `${100 + index * 65}ms` }"
            class="m-menu-link border-b border-ink-subtle/30 py-5 text-[32px] leading-none font-semibold tracking-[-0.02em] text-canvas transition-colors duration-200 hover:text-accent-soft"
            @click="isMobileMenuOpen = false"
          >
            {{ item.label }}
          </a>
        </nav>

        <div class="flex flex-col gap-5">
          <UiActionButton variant="light" class="w-full" @click="handleOpenCollab" />
          <p class="type-label text-ink-subtle">
            {{ SITE_IDENTITY.organizerShort }} · {{ SITE_IDENTITY.instagramHandle }}
          </p>
        </div>
      </div>
    </Teleport>
  </header>
</template>
