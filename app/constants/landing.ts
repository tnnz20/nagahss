import type {
  AgendaHighlight,
  AgendaPhase,
  FaqItem,
  NavLink,
  PillarItem,
  ProgramItem,
  StatItem
} from '#shared/types/landing'

export const SITE_IDENTITY = {
  wordmark: 'NAGAHSS',
  officialName: 'Pawadahan Utuh Aluh HSS',
  fullName: 'Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan',
  organizer: 'Dinas Pemuda, Olahraga, dan Pariwisata Kabupaten Hulu Sungai Selatan',
  organizerShort: 'Disporapar Kab. HSS',
  motto: 'Baadat, Babakat, Babarkat',
  instagramHandle: '@nagahss',
  instagramUrl: 'https://www.instagram.com/nagahss/',
  logoSrc: '/images/logo.png',
  logoAlt: 'Lambang resmi Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan'
} as const

export const NAV_LINKS: NavLink[] = [
  { label: 'Profil', href: '#profil' },
  { label: 'Pesona', href: '#pesona' },
  { label: 'Agenda', href: '#agenda' },
  { label: 'Program', href: '#program' },
  { label: 'Tanya', href: '#tanya' }
]

export const MARQUEE_ITEMS: string[] = [
  'DISPORAPAR HSS',
  'LOKSADO KEN',
  'GEOPARK MERATUS',
  'SASIRANGAN',
  'BUBUNGAN TINGGI',
  'NAGA KALSEL'
]

export const HERO_STRIP_PHOTOS = [
  {
    src: '/images/pub-loksado.jpg',
    alt: 'Lanting bambu menyusuri Sungai Amandit di Loksado, Geopark Meratus',
    eager: true
  },
  {
    src: '/images/pub-sasirangan.jpg',
    alt: 'Peragaan busana wastra Kandangan Ethnic Sasirangan khas Hulu Sungai Selatan',
    eager: false
  },
  {
    src: '/images/pub-grandfinal.jpg',
    alt: 'Suasana panggung resmi budaya Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan',
    eager: false
  }
] as const

export const ABOUT_STATS: StatItem[] = [
  {
    value: '13.7K+',
    countTo: 13.7,
    decimals: 1,
    suffix: 'K+',
    title: 'Pengikut aktif @nagahss',
    description: 'Publikasi rutin wisata, adat, dan agenda resmi daerah.'
  },
  {
    value: '1.688+',
    countTo: 1688,
    decimals: 0,
    suffix: '+',
    title: 'Arsip publikasi budaya',
    description: 'Dokumentasi #OnDuty26, #KONTENBUDAYA, dan #SeminarBudaya.'
  }
]

export const PILLARS: PillarItem[] = [
  {
    id: 'loksado-meratus',
    tag: 'PILAR 01/04',
    title: 'Loksado & Geopark Meratus',
    categories: 'WISATA ALAM / KARISMA EVENT NUSANTARA',
    context:
      'Kawasan pegunungan Meratus menjadi gerbang ekowisata unggulan Kabupaten Hulu Sungai Selatan yang dikenal hingga tingkat nasional.',
    focusBody:
      'Aktivasi Festival Bamboo Rafting Sungai Amandit, Air Terjun Haratai, dan Pemandian Air Panas Tanuhi bersama komunitas lokal.',
    linkLabel: 'Jelajahi Loksado',
    linkHref: '#agenda',
    visual: {
      kind: 'photo',
      src: '/images/pub-loksado.jpg',
      alt: 'Festival Bamboo Rafting Loksado di Sungai Amandit, Geopark Meratus'
    }
  },
  {
    id: 'wastra-adat-banjar',
    tag: 'PILAR 02/04',
    title: 'Wastra & Adat Banjar',
    categories: 'ETHNIC SASIRANGAN / TRADISI BANJAR',
    context:
      'Motif Sasirangan khas Kandangan membawa cerita sejarah dan identitas visual Hulu Sungai Selatan dalam setiap helai kain.',
    focusBody:
      'Kandangan Ethnic Sasirangan, peragaan busana adat, dan penguatan pengrajin lokal pada panggung daerah hingga nasional.',
    linkLabel: 'Lihat Wastra HSS',
    linkHref: '#program',
    visual: {
      kind: 'photo',
      src: '/images/pub-sasirangan.jpg',
      alt: 'Wastra Kandangan Ethnic Sasirangan dengan motif adat Banjar'
    }
  },
  {
    id: 'kuliner-warisan-kota',
    tag: 'PILAR 03/04',
    title: 'Kuliner & Warisan Kota',
    categories: 'KULINER IKONIK / CAGAR BUDAYA',
    context:
      'Cita rasa autentik dan bangunan bersejarah Kota Kandangan membentuk daya tarik wisata budaya yang akrab bagi pengunjung.',
    focusBody:
      'Pengenalan kuliner legendaris Ketupat Kandangan, sejarah Pendopo Bupati HSS, dan Rumah Adat Bubungan Tinggi.',
    linkLabel: 'Kenali Warisan Kota',
    linkHref: '#program',
    visual: {
      kind: 'plate',
      kicker: 'KOTA KANDANGAN · KABUPATEN HULU SUNGAI SELATAN',
      title: 'Ketupat Kandangan & Rumah Adat Bubungan Tinggi',
      footer: 'Ikon kuliner autentik dan warisan arsitektur pusaka Bumi Antaludin.'
    }
  },
  {
    id: 'pemuda-ekonomi-kreatif',
    tag: 'PILAR 04/04',
    title: 'Pemuda & Ekonomi Kreatif',
    categories: 'SEMINAR BUDAYA / #KONTENBUDAYA',
    context:
      'Generasi muda menjadi penggerak utama pelestarian seni pertunjukan, narasi digital, dan kolaborasi kreatif di HSS.',
    focusBody:
      'Dialog budaya pelajar dan kampus, produksi cerita digital @nagahss, serta pembinaan delegasi Road to NAGA Kalsel.',
    linkLabel: 'Ikuti @nagahss',
    linkHref: 'https://www.instagram.com/nagahss/',
    isExternal: true,
    visual: {
      kind: 'photo',
      src: '/images/pub-grandfinal.jpg',
      alt: 'Generasi muda dan delegasi budaya pada panggung Pawadahan Utuh Aluh HSS'
    }
  }
]

export const AGENDA_HIGHLIGHTS: AgendaHighlight[] = [
  {
    kicker: 'JULI · FESTIVAL BAMBOO RAFTING LOKSADO',
    description: 'Agenda nasional Karisma Event Nusantara di Sungai Amandit.'
  },
  {
    kicker: 'OKTOBER · KANDANGAN ETHNIC SASIRANGAN',
    description: 'Peragaan busana wastra Banjar khas Hulu Sungai Selatan.'
  },
  {
    kicker: 'NOV–DES · ROAD TO NAGA KALSEL',
    description: 'Malam Budaya dan pembinaan delegasi tingkat Provinsi Kalsel.'
  }
]

export const AGENDA_PHASES: AgendaPhase[] = [
  {
    number: '01.',
    title: 'Januari hingga Juni',
    description:
      'Audiensi lintas instansi, produksi seri #KONTENBUDAYA, dan rangkaian Seminar Budaya bagi pelajar serta mahasiswa.'
  },
  {
    number: '02.',
    title: 'Juli hingga September',
    description:
      'Puncak agenda nasional Festival Bamboo Rafting Loksado dalam Karisma Event Nusantara dan Tour de Loksado.',
    isPeak: true
  },
  {
    number: '03.',
    title: 'Oktober hingga Desember',
    description:
      'Peragaan Kandangan Ethnic Sasirangan, Malam Budaya, serta pembinaan delegasi menuju Nanang Galuh Kalimantan Selatan.'
  }
]

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'on-duty',
    title: 'On Duty & Keprotokolan',
    description:
      'Pendampingan acara resmi Pemerintah Kabupaten Hulu Sungai Selatan, penyambutan tamu kehormatan, serta keprotokolan panggung budaya daerah dan nasional.',
    imageSrc: '/images/pub-grandfinal.jpg',
    imageAlt: 'Utuh Aluh HSS bertugas pada panggung resmi dan keprotokolan daerah'
  },
  {
    id: 'promosi-loksado',
    title: 'Promosi Wisata Loksado',
    description:
      'Kampanye visual dan aktivasi langsung destinasi Geopark Meratus, mulai dari Festival Bamboo Rafting Sungai Amandit hingga Air Terjun Haratai dan Air Panas Tanuhi.',
    imageSrc: '/images/pub-loksado.jpg',
    imageAlt: 'Wisata lanting bambu Sungai Amandit di kawasan Loksado'
  },
  {
    id: 'sasirangan',
    title: 'Kandangan Ethnic Sasirangan',
    description:
      'Apresiasi dan promosi wastra Sasirangan khas Kandangan bersama perajin lokal melalui peragaan busana adat dan pameran tingkat regional maupun nasional.',
    imageSrc: '/images/pub-sasirangan.jpg',
    imageAlt: 'Peragaan busana wastra Kandangan Ethnic Sasirangan'
  },
  {
    id: 'konten-budaya',
    title: 'Produksi #KONTENBUDAYA',
    description:
      'Pembuatan serial video, infografis, dan narasi digital di @nagahss untuk memperkenalkan sejarah Banjar, kuliner Ketupat Kandangan, serta destinasi Bumi Antaludin.',
    imageSrc: '/images/pub-loksado.jpg',
    imageAlt: 'Dokumentasi visual produksi konten budaya di Hulu Sungai Selatan'
  },
  {
    id: 'seminar-budaya',
    title: 'Seminar Budaya Pemuda',
    description:
      'Ruang dialog interaktif bersama sekolah, kampus, dan komunitas pemuda seputar pelestarian adat Banjar, etika duta daerah, dan potensi pariwisata HSS.',
    imageSrc: '/images/pub-grandfinal.jpg',
    imageAlt: 'Sesi edukasi dan dialog budaya bersama generasi muda HSS'
  },
  {
    id: 'pengabdian',
    title: 'Pengabdian Masyarakat',
    description:
      'Kolaborasi kegiatan sosial, bakti lingkungan kawasan wisata, dan kampanye literasi budaya yang berdampak langsung bagi masyarakat Hulu Sungai Selatan.',
    imageSrc: '/images/pub-loksado.jpg',
    imageAlt: 'Aksi pengabdian dan kepedulian lingkungan di kawasan wisata HSS'
  },
  {
    id: 'road-to-naga',
    title: 'Road to NAGA Kalsel',
    description:
      'Pendampingan dan pembinaan berkelanjutan bagi perwakilan Utuh Aluh HSS dalam membawa nama daerah ke panggung Nanang Galuh Kalimantan Selatan.',
    imageSrc: '/images/pub-sasirangan.jpg',
    imageAlt: 'Delegasi Utuh Aluh HSS bersiap menuju ajang Nanang Galuh Kalsel'
  }
]

export const FAQS: FaqItem[] = [
  {
    id: 'jenis-acara',
    question: 'Acara apa saja yang dapat mengundang Pawadahan Utuh Aluh HSS?',
    answer:
      'Acara resmi pemerintah daerah, festival pariwisata, pameran wastra, seminar budaya di sekolah atau kampus, hingga liputan media dan promosi destinasi.'
  },
  {
    id: 'prosedur-on-duty',
    question: 'Bagaimana prosedur resmi mengajukan undangan On Duty?',
    answer:
      'Sampaikan ringkasan acara, jadwal, lokasi, dan kebutuhan pendampingan melalui tombol Undang Kolaborasi atau pesan resmi ke Instagram @nagahss agar dapat dikoordinasikan bersama Disporapar Kab. HSS.'
  },
  {
    id: 'kolaborasi-digital',
    question: 'Apakah Nagahss melayani kolaborasi konten digital #KONTENBUDAYA?',
    answer:
      'Ya. Kami terbuka berkolaborasi dengan media, kreator, komunitas, dan instansi dalam memproduksi dokumentasi wisata, wastra Sasirangan, kuliner Kandangan, serta edukasi adat Banjar.'
  },
  {
    id: 'lembaga-pembina',
    question: 'Siapa lembaga pembina resmi Pawadahan Utuh Aluh HSS?',
    answer:
      'Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan bernaung resmi di bawah Dinas Pemuda, Olahraga, dan Pariwisata (Disporapar) Kabupaten Hulu Sungai Selatan.'
  },
  {
    id: 'jadwal-loksado',
    question: 'Kapan jadwal Festival Bamboo Rafting Loksado berlangsung?',
    answer:
      'Festival Bamboo Rafting Loksado sebagai bagian dari Karisma Event Nusantara umumnya digelar pada periode Juli hingga September. Jadwal resmi terbaru selalu diumumkan melalui @nagahss.'
  },
  {
    id: 'seminar-sekolah',
    question: 'Apakah sekolah dan komunitas dapat mengundang Seminar Budaya?',
    answer:
      'Tentu. Sekolah, perguruan tinggi, maupun komunitas kepemudaan di HSS dan sekitarnya dapat mengajukan jadwal sesi Seminar Budaya dan diskusi pelestarian adat Banjar.'
  }
]

export const CTA_CAPABILITIES: string[] = ['ON DUTY RESMI', 'PROMOSI WISATA', 'SEMINAR BUDAYA']

export const FOOTER_COLUMNS: NavLink[][] = [
  [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Profil', href: '#profil' }
  ],
  [
    { label: 'Pesona HSS', href: '#pesona' },
    { label: 'Agenda', href: '#agenda' }
  ],
  [
    { label: 'Program', href: '#program' },
    { label: 'Tanya Jawab', href: '#tanya' }
  ]
]
