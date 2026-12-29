<template>
  <div id="beranda" class="min-h-screen bg-canvas text-ink">
    <LandingHeader />
    <main>
      <slot />
    </main>
    <LandingFooter />
    <LandingCollabModal />
    <UiBackToTop />
  </div>
</template>
