export type CaseCategory = 'all' | 'rd' | 'ld' | 'teaching' | 'leadership';

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface CaseStudy {
  id: string;
  evidenceSlotId: string;
  category: Exclude<CaseCategory, 'all'>;
  categoryLabel: string;
  year: string;
  institution: string;
  title: string;
  subtitle: string;
  summary: string;
  challenge: string;
  approach: string[];
  outcome: string;
  methods: string;
  hrTakeaway: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  evidenceSlotId: string;
  type: 'work' | 'organization';
  role: string;
  organization: string;
  location: string;
  period: string;
  scaleMetric: string;
  highlights: string[];
  proofLabel: string;
}

export interface CertificationItem {
  id: string;
  evidenceSlotId: string;
  title: string;
  issuer: string;
  year: string;
  score?: string;
  relevance: string;
}

export interface TrainingItem {
  id: string;
  evidenceSlotId: string;
  title: string;
  provider: string;
  year: string;
  domain: 'L&D & Manajemen' | 'AI & Media Digital' | 'Data & Produktivitas';
  detail: string;
}

export interface CompetencyGroup {
  index: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    application: string;
  }[];
}

export interface EvidenceSlotMeta {
  id: string;
  title: string;
  section: 'Profil' | 'Karya & Riset' | 'Pengalaman' | 'Sertifikasi & Pelatihan';
  cvReference: string;
  suggestion: string;
}

export const PROFILE = {
  name: 'Winna Sakinatul Mutamimah',
  shortName: 'Winna Sakinatul M.',
  degree: 'S1 Pendidikan Guru Sekolah Dasar · Universitas Pendidikan Indonesia',
  gpa: '3.70 / 4.00',
  honors: 'Predikat Pujian (Cum Laude)',
  studyPeriod: 'Sep 2022 – Agu 2026',
  location: 'Margahayu Selatan, Kab. Bandung, Jawa Barat',
  email: 'winnasakinatul0707@gmail.com',
  phoneDisplay: '+62 831-2100-7229',
  whatsappUrl: 'https://wa.me/6283121007229',
  linkedinUrl: 'https://www.linkedin.com/in/winna-sakinatul-mutamimah-19b88a260',
  cvPdfUrl: '/assets/aistudio/CV_WINNA_SAKINATUL_MUTAMIMAH_MAGANGHUB_FIX_043dc474.pdf',
  siapKerjaProofUrl:
    '/assets/aistudio/screencapture-siapkerja-kemnaker-go-id-app-prohub-profile-2026-12-01-07_04_50_e8b0422f.png',
  targetRoles: 'Learning & Development (L&D) · Research & Development (R&D) · Instructional Design',
  headline: 'Merancang pengalaman belajar yang terukur, manusiawi, dan berbasis riset.',
  leadCopy:
    'Lulusan S1 PGSD Universitas Pendidikan Indonesia (IPK 3,70 · Predikat Pujian) dengan rekam jejak Design & Development (D&D) media pembelajaran digital, perancangan modul pelatihan kaderisasi, pendampingan 265+ peserta didik, serta sertifikasi resmi Microsoft Certified Educator (Skor 913) dan IC3 Digital Literacy (Skor 753).',
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '3.70',
    label: 'IPK Cum Laude (Skala 4.00)',
    context: 'S1 PGSD Kampus Cibiru, UPI · 2022–2026',
  },
  {
    value: '265+',
    label: 'Peserta & Siswa Terdampingi',
    context: '120 siswa SD · 105 siswi SMP · 40 anak binaan',
  },
  {
    value: '913',
    label: 'Skor Microsoft Certified Educator',
    context: 'Didukung IC3 Digital Literacy (753) & PTESOL (470)',
  },
  {
    value: '16 / 147',
    label: 'Peringkat Nasional Esai Edudaytrich',
    context: 'Finalis BEM SV IPB University · Inovasi SafeToon AI',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'media-jepara',
    evidenceSlotId: 'slot-jepara',
    category: 'rd',
    categoryLabel: 'Riset Tugas Akhir · D&D',
    year: '2026',
    institution: 'Universitas Pendidikan Indonesia',
    title: 'Media Interaktif “Jepara” Berbasis Articulate Storyline',
    subtitle: 'Tema Budaya Nusantara untuk Pembelajaran Menulis Pantun Kelas V SD',
    summary:
      'Produk riset tugas akhir menggunakan kerangka Design and Development (D&D) dari tahap analisis kebutuhan, perancangan storyboard, pengembangan e-learning interaktif, validasi ahli, hingga uji evaluasi di kelas.',
    challenge:
      'Siswa kelas V SD kerap kesulitan memahami struktur, rima, dan pesan moral pantun ketika disampaikan hanya lewat buku teks statis tanpa konteks budaya yang dekat.',
    approach: [
      'Melakukan analisis kebutuhan pembelajaran (needs assessment) dan pemetaan capaian kurikulum Bahasa Indonesia kelas V.',
      'Merancang alur interaktif, aset visual Budaya Nusantara, kuis formatif, dan panduan menulis terstruktur di Articulate Storyline.',
      'Menjalankan validasi ahli materi & media serta analisis data hasil uji coba produk untuk penyempurnaan instrumen.',
    ],
    outcome:
      'Menghasilkan prototipe media pembelajaran digital tervalidasi ahli yang siap dipakai sebagai modul belajar mandiri maupun klasikal.',
    methods: 'Design & Development (D&D) · Articulate Storyline · Validasi Ahli · Analisis Data',
    hrTakeaway:
      'Membuktikan kesiapan menjalankan siklus penuh Instructional Design / L&D: Training Needs Analysis, perancangan materi, produksi e-learning, hingga evaluasi efektivitas.',
    featured: true,
  },
  {
    id: 'safetoon-ai',
    evidenceSlotId: 'slot-safetoon',
    category: 'rd',
    categoryLabel: 'Kompetisi Nasional · Inovasi AI',
    year: '2026',
    institution: 'BEM SV IPB University · Edudaytrich',
    title: 'SafeToon AI — Komik Strip Interaktif Pencegahan Kekerasan Seksual',
    subtitle: 'Finalis & Peringkat ke-16 dari 147 Grup Nasional',
    summary:
      'Gagasan media edukatif berbasis Artificial Intelligence untuk edukasi perlindungan anak sekolah dasar dengan pendekatan visual komik strip interaktif.',
    challenge:
      'Materi edukasi pencegahan kekerasan seksual untuk anak SD sering terasa tabu atau sulit dipahami jika disampaikan dengan bahasa formal.',
    approach: [
      'Mengidentifikasi isu krusial pendidikan dan menyusun naskah esai ilmiah kolaboratif.',
      'Memanfaatkan Google AI Studio untuk perancangan konsep narasi dan skenario komik strip interaktif bertema aman untuk anak.',
      'Menyusun alur pedagogis agar pesan pencegahan tersampaikan secara empatik dan sesuai tahap perkembangan kognitif anak.',
    ],
    outcome:
      'Berhasil menembus babak finalis dan meraih peringkat ke-16 dari total 147 tim peserta tingkat nasional (Juni 2026).',
    methods: 'Google AI Studio · Desain Media Edukatif · Penulisan Ilmiah',
    hrTakeaway:
      'Menunjukkan kemampuan mengadopsi teknologi Generative AI secara etis dan kreatif untuk merancang konten pembelajaran modern.',
    featured: true,
  },
  {
    id: 'sdn-sukamenak',
    evidenceSlotId: 'slot-sukamenak',
    category: 'teaching',
    categoryLabel: 'Praktik Mengajar & Manajemen Sekolah',
    year: '2025',
    institution: 'SDN Sukamenak 03 · Program P3K UPI',
    title: 'Pengajaran 120 Siswa, Pembinaan OSN/FLS2N & Revitalisasi Perpustakaan',
    subtitle: 'Program Penguatan Profesional Kependidikan (Februari – Juni 2025)',
    summary:
      'Mengelola perencanaan dan eksekusi pembelajaran di 3 kelas penuh sekaligus memimpin pembinaan talenta lomba serta penataan ulang fasilitas literasi sekolah.',
    challenge:
      'Menjaga kualitas pembelajaran harian untuk ±120 siswa sambil mempersiapkan delegasi kompetisi akademik/seni dan mengaktifkan kembali perpustakaan yang terbengkalai.',
    approach: [
      'Menyusun perangkat pembelajaran lengkap (RPP/modul ajar dan materi adaptif) untuk 3 kelas dengan karakteristik belajar beragam.',
      'Membimbing peserta OSN secara intensif hingga melaju ke tingkat Kabupaten Bandung dan melatih kontingen FLS2N.',
      'Menginventarisasi, menata klasifikasi buku, dan mengembalikan fungsi perpustakaan sekolah agar aktif dimanfaatkan siswa.',
    ],
    outcome:
      'Siswa binaan lolos ke OSN tingkat kabupaten, meraih gelar juara pada beberapa cabang FLS2N, dan perpustakaan sekolah kembali aktif digunakan.',
    methods: 'Manajemen Kelas · Coaching & Mentoring · Pengelolaan Program',
    hrTakeaway:
      'Bukti kemampuan eksekusi operasional skala besar, pendampingan talenta (coaching), dan inisiatif pembenahan sistem kerja.',
  },
  {
    id: 'pkm-pm-nusa',
    evidenceSlotId: 'slot-pkm',
    category: 'rd',
    categoryLabel: 'Riset Pengabdian · Ketua Tim',
    year: '2024',
    institution: 'UPI Kampus Cibiru · Simbelmawa',
    title: 'PKM-PM “Petualangan Nusa”: Permainan Edukatif Budaya Nusantara',
    subtitle: 'Lolos Seleksi Tingkat Universitas & Pengajuan Simbelmawa',
    summary:
      'Memimpin tim pengabdian masyarakat merancang intervensi berbasis permainan edukatif untuk menumbuhkan rasa cinta tanah air siswa sekolah dasar mitra.',
    challenge:
      'Siswa sekolah dasar mitra membutuhkan pendekatan pembelajaran karakter kebangsaan yang partisipatif dan tidak monoton.',
    approach: [
      'Melakukan observasi lapangan dan identifikasi masalah pembelajaran bersama sekolah mitra.',
      'Merancang konsep permainan edukatif bertema eksplorasi budaya Nusantara serta menyusun proposal program terstruktur.',
      'Mengoordinasikan pembagian peran tim, pengumpulan data awal, dan penyelarasan linimasa hingga lolos seleksi universitas.',
    ],
    outcome:
      'Lolos seleksi tingkat Universitas Pendidikan Indonesia (Februari 2024) dan diajukan pada skema nasional Simbelmawa.',
    methods: 'Needs Analysis · Project Leadership · Gamifikasi Pembelajaran',
    hrTakeaway:
      'Terbiasa memimpin proyek lintas orang dari tahap riset masalah lapangan hingga penyusunan proposal strategis berstandar nasional.',
  },
  {
    id: 'jurnal-tashdiq',
    evidenceSlotId: 'slot-jurnal',
    category: 'rd',
    categoryLabel: 'Publikasi Ilmiah Terakreditasi',
    year: '2024',
    institution: 'Tashdiq: Jurnal Kajian Agama dan Dakwah',
    title: 'Artikel Ilmiah: Pengaruh Westernisasi terhadap Gaya Hidup Remaja',
    subtitle: 'Terbit pada Vol. 3 No. 2 (April 2024)',
    summary:
      'Penelitian kualitatif yang mengkaji fenomena sosial gaya hidup remaja perkotaan berdasarkan perspektif Islam melalui instrumen angket dan analisis tematik.',
    challenge:
      'Mengubah fenomena sosial yang kompleks menjadi analisis ilmiah yang terstruktur, objektif, dan layak terbit di jurnal akademik.',
    approach: [
      'Merancang instrumen angket pengumpulan data kualitatif dan menghimpun respons subjek penelitian.',
      'Menganalisis pola perubahan gaya hidup serta mensintesiskan temuan dengan literatur kajian Islam.',
      'Menyusun naskah publikasi sesuai kaidah penulisan ilmiah dan proses penyuntingan jurnal.',
    ],
    outcome:
      'Dipublikasikan secara resmi pada Tashdiq: Jurnal Kajian Agama dan Dakwah, Vol. 3 Nomor 2 (2024).',
    methods: 'Riset Kualitatif · Desain Instrumen Angket · Penulisan Ilmiah',
    hrTakeaway:
      'Membuktikan ketelitian riset, kemampuan pengolahan data sosial/survei, serta komunikasi tertulis berstandar publikasi.',
  },
  {
    id: 'kaderisasi-ldk-pai',
    evidenceSlotId: 'slot-kaderisasi',
    category: 'ld',
    categoryLabel: 'People Development & Kepemimpinan',
    year: '2024–2025',
    institution: 'Tutorial PAI & LDK UKDM UPI Cibiru',
    title: 'Perancangan Kurikulum Kaderisasi Berjenjang & Sekolah Mentor',
    subtitle: 'Ketua Dept. Kaderisasi (Tutorial PAI) · Staff Terbaik (LDK UKDM)',
    summary:
      'Merancang dan memimpin program pengembangan kompetensi, pelatihan kepemimpinan, serta sistem evaluasi calon mentor dan kader organisasi secara berjenjang.',
    challenge:
      'Menjaga konsistensi kualitas mentor dan kader baru agar memiliki standar kepemimpinan, karakter, dan kemampuan fasilitasi yang merata.',
    approach: [
      'Menyusun kurikulum & panduan pembinaan berjenjang: Sekolah Mentor, Training of Muslim Revolution (TMR), Upgrading, Lembar Amalan, dan Sharing Voice.',
      'Mengelola pendataan peserta, koordinasi lintas departemen dan pihak eksternal, serta administrasi program.',
      'Melakukan monitoring dan evaluasi berkala untuk memastikan ketercapaian target pengembangan anggota.',
    ],
    outcome:
      'Terpilih sebagai Staf Departemen Kaderisasi Terbaik LDK UKDM (Januari 2025) dan dipercaya menjabat Ketua Departemen Kaderisasi Tutorial PAI (2024–2025).',
    methods: 'Training Program Development · Curriculum Mapping · Monitoring & Evaluasi',
    hrTakeaway:
      'Pengalaman nyata di dunia mahasiswa yang identik dengan fungsi Corporate L&D: merancang silabus training, mengelola peserta, dan mengevaluasi performa.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bimba-kidava',
    evidenceSlotId: 'slot-bimba',
    type: 'work',
    role: 'Freelance Guru Les Private',
    organization: 'Bimba Kidava Indonesia',
    location: 'Bojongmalaka, Baleendah, Kab. Bandung',
    period: 'Agu 2026 – Nov 2026',
    scaleMetric: 'Prasekolah & SD · Pendekatan Montessori',
    highlights: [
      'Melaksanakan pembelajaran privat bagi anak usia prasekolah dan sekolah dasar dengan fokus Bahasa Inggris, calistung, mengaji, dan Matematika.',
      'Menerapkan pendekatan Montessori serta menyesuaikan metode pembelajaran berdasarkan gaya belajar, kebutuhan, dan perkembangan individu peserta didik.',
      'Berkontribusi langsung pada peningkatan keterampilan membaca, menulis, dan berhitung anak didik secara bertahap.',
    ],
    proofLabel: 'Bukti Riwayat Pekerjaan & Dokumentasi Mengajar',
  },
  {
    id: 'sdn-sukamenak-work',
    evidenceSlotId: 'slot-sukamenak',
    type: 'work',
    role: 'Guru Praktikkan Program Penguatan Profesional Kependidikan (P3K)',
    organization: 'SDN Sukamenak 03 · Universitas Pendidikan Indonesia',
    location: 'Margahayu Selatan, Kab. Bandung',
    period: 'Feb 2025 – Jun 2025',
    scaleMetric: '3 Kelas · ±120 Siswa · OSN & FLS2N',
    highlights: [
      'Merencanakan dan melaksanakan pembelajaran di 3 kelas (±120 siswa), termasuk menyusun perangkat pembelajaran dan materi ajar adaptif.',
      'Mendampingi persiapan siswa dalam kompetisi OSN hingga melaju ke tingkat Kabupaten Bandung serta FLS2N hingga meraih juara di beberapa cabang lomba.',
      'Menata dan mengelola kembali perpustakaan sekolah sehingga lebih terorganisasi dan kembali aktif dimanfaatkan sebagai sarana literasi.',
    ],
    proofLabel: 'Surat Tugas P3K, Foto Kelas & Piagam Pembinaan Lomba',
  },
  {
    id: 'smp-taruna-bakti',
    evidenceSlotId: 'slot-taruna-bakti',
    type: 'work',
    role: 'Mentor Pekan Ramadhan',
    organization: 'SMP Taruna Bakti · Dikara Creative',
    location: 'Bandung Wetan, Kota Bandung',
    period: 'Feb 2025 – Jun 2025 (Pelaksanaan Mar 2025)',
    scaleMetric: '3 Kelas Akhwat · ±105 Siswi SMP',
    highlights: [
      'Mendampingi sekitar 105 siswi SMP yang terbagi dalam 3 kelas akhwat dari jenjang kelas 1, 2, dan 3 SMP selama Pekan Ramadhan.',
      'Memberikan bimbingan membaca Al-Qur’an, makharijul huruf, ilmu tajwid, sejarah Islam, fikih, serta akidah akhlak.',
      'Meningkatkan kefasihan membaca Al-Qur’an dan pemahaman keislaman siswi melalui metode pendampingan dan pembelajaran interaktif.',
    ],
    proofLabel: 'Sertifikat Mentor & Dokumentasi Kelas Pekan Ramadhan',
  },
  {
    id: 'tutorial-pai-ketua',
    evidenceSlotId: 'slot-kaderisasi',
    type: 'organization',
    role: 'Ketua Departemen Kaderisasi',
    organization: 'Tutorial PAI UPI Kampus Cibiru',
    location: 'UPI Kampus Cibiru',
    period: '2024 – 2025',
    scaleMetric: 'Kepemimpinan Tim & Kurikulum Kader',
    highlights: [
      'Memimpin perencanaan dan pelaksanaan program kaderisasi sistematis, berjenjang, dan berkelanjutan untuk meningkatkan kompetensi anggota.',
      'Merancang program pelatihan kepemimpinan, penguatan karakter, dan pengembangan kapasitas bagi anggota baru maupun pengurus.',
      'Mengoordinasikan tim departemen dalam mengeksekusi agenda pembinaan sesuai target capaian organisasi.',
    ],
    proofLabel: 'SK Kepengurusan & Dokumentasi Program Kaderisasi',
  },
  {
    id: 'ldk-ukdm',
    evidenceSlotId: 'slot-ldk-ukdm',
    type: 'organization',
    role: 'Staff Departemen Kaderisasi (Staf Terbaik 2025)',
    organization: 'LDK UKDM UPI Kampus Cibiru',
    location: 'UPI Kampus Cibiru',
    period: '2024 – 2025',
    scaleMetric: 'Penghargaan Staf Departemen Kaderisasi Terbaik',
    highlights: [
      'Merencanakan dan mengeksekusi berbagai modul pengembangan anggota: Sekolah Mentor, Training of Muslim Revolution (TMR), Upgrading, Lembar Amalan, dan Sharing Voice.',
      'Mendukung penguatan kapasitas dan keberlanjutan kader melalui kurikulum pembinaan terstruktur.',
      'Meraih predikat Staf Departemen Kaderisasi Terbaik pada Januari 2025 atas dedikasi kinerja dan koordinasi program.',
    ],
    proofLabel: 'Piagam Staf Terbaik & Dokumentasi TMR / Sekolah Mentor',
  },
  {
    id: 'tutorial-pai-bina',
    evidenceSlotId: 'slot-bina-tutor',
    type: 'organization',
    role: 'Staff Departemen Bina Tutor Reguler',
    organization: 'Tutorial PAI UPI Kampus Cibiru',
    location: 'UPI Kampus Cibiru',
    period: '2023 – 2024',
    scaleMetric: 'SOP Kegiatan, Administrasi & Monev',
    highlights: [
      'Menyusun panduan kegiatan dan mendukung perencanaan program pembinaan calon mentor secara terstruktur.',
      'Mengelola pendataan peserta, koordinasi dengan pihak eksternal, serta kebutuhan administrasi pembinaan.',
      'Melaksanakan pemantauan dan evaluasi program (Monev) guna memastikan tujuan pembinaan tercapai.',
    ],
    proofLabel: 'Panduan Pembinaan & Laporan Evaluasi Program',
  },
  {
    id: 'gen-salima',
    evidenceSlotId: 'slot-gen-salima',
    type: 'organization',
    role: 'Divisi Lomba — Sukarelawan Semarak Kemerdekaan',
    organization: 'Komunitas Gen Salima',
    location: 'Panti Sosial Asuhan Anak Yatim Dhuafa Insan Kamil',
    period: '2024',
    scaleMetric: '±40 Anak Binaan Panti',
    highlights: [
      'Merancang konsep dan alur perlombaan kreatif bagi sekitar 40 anak Panti Sosial Asuhan Anak Yatim Dhuafa Insan Kamil.',
      'Mengoordinasikan persiapan teknis dan pelaksanaan acara agar berjalan interaktif, aman, dan menyenangkan.',
      'Menciptakan iklim kegiatan yang partisipatif sehingga seluruh anak merasakan kebersamaan.',
    ],
    proofLabel: 'Foto Kegiatan Semarak Kemerdekaan & Sertifikat Relawan',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-mce',
    evidenceSlotId: 'slot-cert-mce',
    title: 'Microsoft Certified Educator (MCE)',
    issuer: 'Microsoft',
    year: '2026',
    score: 'Skor 913',
    relevance: 'Sertifikasi global kompetensi desain pembelajaran abad ke-21 dan integrasi teknologi dalam kurikulum.',
  },
  {
    id: 'cert-ic3',
    evidenceSlotId: 'slot-cert-ic3',
    title: 'IC3 Digital Literacy Certification',
    issuer: 'Certiport',
    year: '2024',
    score: 'Skor 753',
    relevance: 'Validasi standar internasional literasi komputasi, aplikasi produktivitas, dan kolaborasi digital.',
  },
  {
    id: 'cert-ptesol',
    evidenceSlotId: 'slot-cert-ptesol',
    title: 'Sertifikasi PTESOL (Proficiency Test of English to Speakers of Other Languages)',
    issuer: 'Balai Bahasa UPI',
    year: '2026',
    score: 'Skor 470',
    relevance: 'Kemampuan bahasa Inggris akademik dan profesional untuk literatur riset serta materi pelatihan bilingual.',
  },
];

export const TRAININGS: TrainingItem[] = [
  {
    id: 'tr-epd',
    evidenceSlotId: 'slot-training-ld',
    title: 'Employee Performance and Development',
    provider: 'MySkill',
    year: '2026',
    domain: 'L&D & Manajemen',
    detail:
      'Penyusunan target, pemantauan & penilaian kinerja SDM, Skill Gap Analysis, People Development Plan, mentoring & coaching, serta evaluasi program pelatihan.',
  },
  {
    id: 'tr-leadership',
    evidenceSlotId: 'slot-training-ld',
    title: 'Pelatihan Kepemimpinan yang Efektif',
    provider: 'HP Foundation (HP LIFE)',
    year: '2026',
    domain: 'L&D & Manajemen',
    detail:
      'Strategi kepemimpinan tim, pengambilan keputusan etis, dan membangun akuntabilitas kerja dalam organisasi.',
  },
  {
    id: 'tr-canva',
    evidenceSlotId: 'slot-training-ai',
    title: 'Canva untuk Desain (Jalur Pembelajaran · 10 Kursus)',
    provider: 'Canva / Keahlian Saya',
    year: '2026',
    domain: 'AI & Media Digital',
    detail:
      'Menyelesaikan 10 kursus: logo, branding, feed & carousel, video, presentasi, dokumen, whiteboard, dan landing page untuk materi ajar & pelatihan.',
  },
  {
    id: 'tr-ai-elevate',
    evidenceSlotId: 'slot-training-ai',
    title: 'Pelatihan AI Microsoft Elevate “Desain Pembelajaran Abad ke-21”',
    provider: 'Microsoft',
    year: '2026',
    domain: 'AI & Media Digital',
    detail:
      'Perancangan pengalaman belajar modern dengan pemanfaatan kecerdasan buatan untuk efisiensi instruksional.',
  },
  {
    id: 'tr-ai-pendidik',
    evidenceSlotId: 'slot-training-ai',
    title: 'Artificial Intelligence untuk Tenaga Pendidik',
    provider: 'Microsoft',
    year: '2026',
    domain: 'AI & Media Digital',
    detail:
      'Implementasi AI untuk pembuatan silabus, asesmen formatif, dan personalisasi materi ajar.',
  },
  {
    id: 'tr-data',
    evidenceSlotId: 'slot-training-data',
    title: 'Data Analyst Fundamental',
    provider: 'MySkill',
    year: '2026',
    domain: 'Data & Produktivitas',
    detail:
      'Dasar pengolahan, pembersihan, dan interpretasi data untuk mendukung riset dan evaluasi program.',
  },
  {
    id: 'tr-excel',
    evidenceSlotId: 'slot-training-data',
    title: 'Microsoft Excel Basic',
    provider: 'MySkill',
    year: '2026',
    domain: 'Data & Produktivitas',
    detail:
      'Pengolahan tabel data peserta, rumus dasar evaluasi pelatihan, dan rekapitulasi administrasi.',
  },
  {
    id: 'tr-word',
    evidenceSlotId: 'slot-training-data',
    title: 'Microsoft Word Lanjutan',
    provider: 'MySkill',
    year: '2026',
    domain: 'Data & Produktivitas',
    detail:
      'Penyusunan dokumen terstruktur, tata letak modul/silabus, pengelolaan referensi, dan laporan profesional.',
  },
  {
    id: 'tr-web',
    evidenceSlotId: 'slot-training-data',
    title: 'Situs Web Bisnis yang Efektif',
    provider: 'HP Foundation (HP LIFE)',
    year: '2026',
    domain: 'Data & Produktivitas',
    detail:
      'Penyusunan struktur informasi, konten digital, dan pemanfaatan metrik efektivitas platform.',
  },
  {
    id: 'tr-toefl',
    evidenceSlotId: 'slot-cert-ptesol',
    title: 'Short Course TOEFL Preparation',
    provider: 'Balai Bahasa UPI',
    year: '2026',
    domain: 'L&D & Manajemen',
    detail: 'Penguatan pemahaman bahasa Inggris akademik (listening, structure, reading).',
  },
];

export const COMPETENCY_MATRIX: CompetencyGroup[] = [
  {
    index: '01',
    title: 'Learning & Development (L&D)',
    subtitle: 'Perancangan program belajar dari identifikasi kebutuhan hingga evaluasi dampak.',
    items: [
      {
        name: 'Training Needs & Skill Gap Analysis',
        application: 'Pemetaan kebutuhan belajar siswa, calon mentor, serta konsep People Development Plan.',
      },
      {
        name: 'Curriculum & Training Program Development',
        application: 'Penyusunan silabus P3K SDN Sukamenak 03 & kurikulum kaderisasi Sekolah Mentor / TMR.',
      },
      {
        name: 'Mentoring, Coaching & Facilitation',
        application: 'Pendampingan 120 siswa SD, 105 siswi SMP, serta bimbingan kompetisi OSN & FLS2N.',
      },
      {
        name: 'Learning Management System (LMS)',
        application: 'Pengelolaan alur e-learning terstruktur dan materi belajar mandiri.',
      },
    ],
  },
  {
    index: '02',
    title: 'Research & Instructional Design',
    subtitle: 'Metodologi ilmiah dan produksi media pembelajaran digital yang teruji.',
    items: [
      {
        name: 'Design and Development (D&D)',
        application: 'Riset penuh tugas akhir Media “Jepara” dari analisis kebutuhan hingga evaluasi produk.',
      },
      {
        name: 'Perancangan Media Pembelajaran Digital',
        application: 'Articulate Storyline, komik interaktif berbasis AI (SafeToon AI), serta desain visual.',
      },
      {
        name: 'Analytical Skill & Riset Kualitatif',
        application: 'Validasi ahli, pengolahan data angket, dan publikasi ilmiah Jurnal Tashdiq.',
      },
      {
        name: 'Penulisan Ilmiah & Modul Ajar',
        application: 'Proposal lolos seleksi PKM-PM UPI, esai nasional Edudaytrich, dan panduan program.',
      },
    ],
  },
  {
    index: '03',
    title: 'Leadership & Digital Stack',
    subtitle: 'Koordinasi tim lintas fungsi dan penguasaan perangkat kerja modern.',
    items: [
      {
        name: 'Strategic Thinking & Problem Solving',
        application: 'Revitalisasi perpustakaan sekolah dan penataan sistem kaderisasi berjenjang.',
      },
      {
        name: 'Leadership & Teamwork',
        application: 'Ketua Dept. Kaderisasi Tutorial PAI & Staf Terbaik Dept. Kaderisasi LDK UKDM.',
      },
      {
        name: 'Productivity & AI Tools',
        application: 'Microsoft Office (Word, Excel), Google AI Studio, GitHub.',
      },
      {
        name: 'Visual Communication & Video',
        application: 'Canva (10-Course Design Path), Desain Grafis, dan Editing Video edukasi.',
      },
    ],
  },
];

export const EVIDENCE_SLOTS: EvidenceSlotMeta[] = [
  {
    id: 'slot-portrait',
    title: 'Foto Profil Utama (Hero Portrait)',
    section: 'Profil',
    cvReference: 'Identitas Profesional · Winna Sakinatul Mutamimah',
    suggestion: 'Unggah foto potret formal/chic terbaik Anda (rasio vertikal 3:4 atau persegi).',
  },
  {
    id: 'slot-jepara',
    title: 'Media Pembelajaran “Jepara” (Articulate Storyline)',
    section: 'Karya & Riset',
    cvReference: 'Tugas Akhir S1 PGSD UPI (2026)',
    suggestion: 'Unggah tangkapan layar antarmuka Articulate Storyline, slide materi pantun, atau dokumentasi uji coba kelas.',
  },
  {
    id: 'slot-safetoon',
    title: 'Inovasi SafeToon AI & Sertifikat Edudaytrich IPB',
    section: 'Karya & Riset',
    cvReference: 'Finalis Peringkat 16/147 Nasional (Juni 2026)',
    suggestion: 'Unggah mockup komik strip SafeToon AI, sertifikat finalis BEM SV IPB, atau slide presentasi esai.',
  },
  {
    id: 'slot-pkm',
    title: 'PKM-PM “Petualangan Nusa” (Simbelmawa)',
    section: 'Karya & Riset',
    cvReference: 'Lolos Seleksi Tingkat Universitas UPI (Februari 2024)',
    suggestion: 'Unggah prototipe game edukasi budaya Nusantara, surat keterangan lolos, atau foto bersama tim PKM.',
  },
  {
    id: 'slot-jurnal',
    title: 'Publikasi Jurnal Tashdiq Vol. 3 No. 2',
    section: 'Karya & Riset',
    cvReference: 'Artikel Ilmiah Terbit (April 2024)',
    suggestion: 'Unggah tangkapan layar halaman depan artikel jurnal Tashdiq atau LoA / bukti terbit.',
  },
  {
    id: 'slot-sukamenak',
    title: 'Mengajar SDN Sukamenak 03, OSN/FLS2N & Perpustakaan',
    section: 'Pengalaman',
    cvReference: 'Guru Praktikkan P3K UPI (Feb – Jun 2025)',
    suggestion: 'Unggah foto kegiatan mengajar di kelas, piala/sertifikat juara FLS2N/OSN, dan foto perpustakaan sesudah ditata.',
  },
  {
    id: 'slot-bimba',
    title: 'Pembelajaran Privat Montessori — Bimba Kidava',
    section: 'Pengalaman',
    cvReference: 'Freelance Guru Les Private (Agu – Nov 2026)',
    suggestion: 'Unggah dokumentasi sesi belajar calistung/Montessori atau surat keterangan mengajar.',
  },
  {
    id: 'slot-taruna-bakti',
    title: 'Mentor Pekan Ramadhan — SMP Taruna Bakti',
    section: 'Pengalaman',
    cvReference: 'Dikara Creative · 105 Siswi (Mar 2025)',
    suggestion: 'Unggah foto pendampingan kelas akhwat atau sertifikat mentor Dikara Creative.',
  },
  {
    id: 'slot-kaderisasi',
    title: 'Ketua Dept. Kaderisasi Tutorial PAI',
    section: 'Pengalaman',
    cvReference: 'Tutorial PAI UPI Kampus Cibiru (2024 – 2025)',
    suggestion: 'Unggah dokumentasi acara kaderisasi, pelatihan kepemimpinan, atau SK pengurus.',
  },
  {
    id: 'slot-ldk-ukdm',
    title: 'Staf Kaderisasi Terbaik — LDK UKDM UPI',
    section: 'Pengalaman',
    cvReference: 'Penghargaan Staf Terbaik (Januari 2025)',
    suggestion: 'Unggah piagam penghargaan Staf Departemen Kaderisasi Terbaik atau foto kegiatan Sekolah Mentor / TMR.',
  },
  {
    id: 'slot-bina-tutor',
    title: 'Departemen Bina Tutor Reguler — Tutorial PAI',
    section: 'Pengalaman',
    cvReference: 'Tutorial PAI UPI Kampus Cibiru (2023 – 2024)',
    suggestion: 'Unggah dokumentasi pembinaan calon mentor atau buku panduan kegiatan.',
  },
  {
    id: 'slot-gen-salima',
    title: 'Sukarelawan Semarak Kemerdekaan — Komunitas Gen Salima',
    section: 'Pengalaman',
    cvReference: 'Panti Asuhan Insan Kamil · 40 Anak (2024)',
    suggestion: 'Unggah foto kebersamaan lomba bersama anak-anak Panti Sosial Asuhan Anak Insan Kamil.',
  },
  {
    id: 'slot-cert-mce',
    title: 'Sertifikat Microsoft Certified Educator (Skor 913)',
    section: 'Sertifikasi & Pelatihan',
    cvReference: 'Microsoft · November 2026',
    suggestion: 'Unggah gambar/scan sertifikat resmi Microsoft Certified Educator dan transkrip skor 913.',
  },
  {
    id: 'slot-cert-ic3',
    title: 'Sertifikat IC3 Digital Literacy (Skor 753)',
    section: 'Sertifikasi & Pelatihan',
    cvReference: 'Certiport · September 2024',
    suggestion: 'Unggah scan sertifikat IC3 Digital Literacy Certification dari Certiport.',
  },
  {
    id: 'slot-cert-ptesol',
    title: 'Sertifikat PTESOL (Skor 470) & TOEFL Prep',
    section: 'Sertifikasi & Pelatihan',
    cvReference: 'Balai Bahasa UPI · 2026',
    suggestion: 'Unggah scan sertifikat PTESOL Balai Bahasa UPI (Skor 470) dan sertifikat Short Course TOEFL.',
  },
  {
    id: 'slot-training-ld',
    title: 'Sertifikat Pelatihan L&D & Kepemimpinan (MySkill & HP LIFE)',
    section: 'Sertifikasi & Pelatihan',
    cvReference: 'Employee Performance & Development · Kepemimpinan Efektif (2026)',
    suggestion: 'Unggah sertifikat Employee Performance and Development (MySkill) & Kepemimpinan Efektif (HP Foundation).',
  },
  {
    id: 'slot-training-ai',
    title: 'Sertifikat Pelatihan Desain Canva & AI Microsoft Elevate',
    section: 'Sertifikasi & Pelatihan',
    cvReference: 'Canva 10 Kursus & AI untuk Tenaga Pendidik (2026)',
    suggestion: 'Unggah sertifikat Jalur Pembelajaran Canva serta sertifikat AI Microsoft Elevate.',
  },
  {
    id: 'slot-training-data',
    title: 'Sertifikat Data Analyst, Office & Web Bisnis',
    section: 'Sertifikasi & Pelatihan',
    cvReference: 'MySkill & HP Foundation (2026)',
    suggestion: 'Unggah sertifikat Data Analyst Fundamental, MS Excel, MS Word, atau Situs Web Bisnis Efektif.',
  },
];
