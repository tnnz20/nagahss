<script setup lang="ts">
import { SITE_IDENTITY } from '~/constants/landing'

useScrollReveal()

useSeoMeta({
  title: 'Pawadahan Utuh Aluh HSS (Nagahss) — Duta Wisata & Budaya Kab. HSS',
  ogTitle: 'Pawadahan Utuh Aluh HSS (Nagahss) — Duta Wisata & Budaya Kab. HSS',
  description:
    'Website resmi Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan di bawah Disporapar Kab. HSS. Baadat, Babakat, Babarkat — promosi wisata Loksado, wastra Sasirangan, kuliner Kandangan, dan budaya Banjar.',
  ogDescription:
    'Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan hadir memperkenalkan pesona Loksado, wastra Sasirangan, dan adat Banjar sepanjang tahun.',
  ogImage: '/images/pub-loksado.jpg',
  ogImageAlt: 'Lanting bambu menyusuri Sungai Amandit di Loksado, Kabupaten Hulu Sungai Selatan',
  ogType: 'website',
  ogLocale: 'id_ID',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Pawadahan Utuh Aluh HSS (Nagahss) — Duta Wisata & Budaya Kab. HSS',
  twitterDescription:
    'Baadat, Babakat, Babarkat — promosi wisata Loksado, wastra Kandangan Ethnic Sasirangan, dan budaya Banjar.',
  twitterImage: '/images/pub-loksado.jpg'
})

useSchemaOrg([
  defineWebSite({
    name: SITE_IDENTITY.officialName,
    description:
      'Website promosi resmi Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan di bawah Disporapar Kab. HSS.'
  }),
  defineOrganization({
    name: SITE_IDENTITY.fullName,
    alternateName: 'Nagahss',
    logo: SITE_IDENTITY.logoSrc,
    description: `${SITE_IDENTITY.motto} — ${SITE_IDENTITY.organizer}.`,
    sameAs: [SITE_IDENTITY.instagramUrl],
    address: {
      streetAddress: 'Kandangan',
      addressLocality: 'Kandangan',
      addressRegion: 'Kalimantan Selatan',
      addressCountry: 'ID'
    }
  }),
  defineEvent({
    name: 'Festival Bamboo Rafting Loksado (Karisma Event Nusantara)',
    startDate: '2026-07-01',
    endDate: '2026-09-30',
    location: {
      name: 'Sungai Amandit, Loksado, Geopark Meratus',
      address: {
        addressLocality: 'Loksado',
        addressRegion: 'Kalimantan Selatan',
        addressCountry: 'ID'
      }
    },
    description:
      'Agenda nasional Karisma Event Nusantara di Sungai Amandit bersama komunitas wisata Loksado dan Pawadahan Utuh Aluh HSS.',
    image: ['/images/pub-loksado.jpg']
  }),
  defineEvent({
    name: 'Kandangan Ethnic Sasirangan',
    startDate: '2026-10-01',
    endDate: '2026-10-31',
    location: {
      name: 'Kota Kandangan, Kabupaten Hulu Sungai Selatan',
      address: {
        addressLocality: 'Kandangan',
        addressRegion: 'Kalimantan Selatan',
        addressCountry: 'ID'
      }
    },
    description:
      'Peragaan busana wastra Banjar khas Hulu Sungai Selatan yang mengangkat karya pengrajin lokal.',
    image: ['/images/pub-sasirangan.jpg']
  })
])
</script>

<template>
  <div>
    <LandingHero />
    <LandingAboutBand />
    <LandingMottoBand />
    <LandingPillarsBand />
    <LandingAgendaBand />
    <LandingProgramsBand />
    <LandingFaqBand />
    <LandingCtaBand />
  </div>
</template>
