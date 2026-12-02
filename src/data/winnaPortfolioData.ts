export interface ProofAsset {
  id: string;
  slotKey: string;
  title: string;
  subtitle: string;
  type: 'image' | 'pdf';
  defaultSrc?: string;
  aspectHint: string;
  recommendation: string;
}

export interface CaseStudy {
  id: string;
  slotKey: string;
  category: 'Media & L&D' | 'Riset & Publikasi' | 'Kepemimpinan & Inovasi';
  year: string;
  role: string;
  title: string;
  subtitle: string;
  summary: string;
  methodology: string;
  outcomes: string[];
  tools: string[];
  photos: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  slotKey: string;
  kind: 'work' | 'organization';
  organization: string;
  role: string;
  period: string;
  location: string;
  impactMetric: string;
  highlights: string[];
  photos: string[];
}

export interface CertificationItem {
  id: string;
  slotKey: string;
  name: string;
  issuer: string;
  year: string;
  score?: string;
  credentialDetail: string;
  certificatePhotos: string[];
}

export interface TrainingItem {
  id: string;
  slotKey: string;
  title: string;
  provider: string;
  year: string;
  category: string;
  detail: string;
  certificateSlots?: number;
  certificatePhotos: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  year: string;
}

export const PROFILE = {
  name: 'Winna Sakinatul Mutamimah',
  shortName: 'Winna Sakinatul Mutamimah',
  monogram: 'WSM',
  kicker: 'S1 Pendidikan Guru Sekolah Dasar (PGSD) UPI · IPK 3,70 (Predikat Pujian) · Bandung',
  lead:
    'Lulusan S1 PGSD Universitas Pendidikan Indonesia (IPK 3,70 – Predikat Pujian) yang berpengalaman dalam pengajaran, penulisan ilmiah, analisis data, serta pengembangan media pembelajaran digital berbasis metode Design & Development (D&D). Memiliki ketertarikan pada bidang Research & Development dan Learning & Development, meliputi analisis kebutuhan pelatihan, perancangan materi pelatihan, pengembangan kurikulum, modul/silabus, serta inovasi media pembelajaran. Kemampuan yang dimiliki meliputi kepemimpinan organisasi, koordinasi program, pemecahan masalah yang kuat dan mentoring peserta. Memiliki sertifikasi Microsoft Certified Educator dan IC3 Digital Literacy, sertifikat pelatihan Learning & Development (Employee Performance and Development) dan Microsoft Office. Berkomitmen untuk menghasilkan pekerjaan berkualitas tinggi, senantiasa belajar dan berkembang serta berkontribusi aktif terhadap kesuksesan organisasi.',
  phone: '+62 831-2100-7229',
  whatsappUrl: 'https://wa.me/6283121007229',
  email: 'winnasakinatul0707@gmail.com',
  location: 'Margahayu Selatan, Kab. Bandung, Jawa Barat',
  linkedinUrl: 'https://www.linkedin.com/in/winna-sakinatul-mutamimah-19b88a260',
  cvPdfPath: `${import.meta.env.BASE_URL}assets/aistudio/CV_WINNA_SAKINATUL_MUTAMIMAH_MAGANGHUB_FIX_043dc474.pdf`,
  siapKerjaImgPath: `${import.meta.env.BASE_URL}assets/aistudio/screencapture-siapkerja-kemnaker-go-id-app-prohub-profile-2026-12-01-07_04_50_e8b0422f.png`,
  portraitImgPath: `${import.meta.env.BASE_URL}images/profil-winna.jpg`,
  education: {
    degree: 'S1 Pendidikan Guru Sekolah Dasar (PGSD)',
    university: 'Universitas Pendidikan Indonesia — Kampus Cibiru',
    period: 'September 2022 – Agustus 2026',
    gpa: '3,70 / 4,00',
    honors: 'Predikat Pujian (Cum Laude)',
    thesis:
      'Pengembangan Media JEPARA Berbasis Articulate Storyline untuk Materi Pantun Kelas 5 SD.',
  },
};

export const KPI_METRICS = [
  {
    value: '3,70 / 4,00',
    label: 'IPK Predikat Pujian',
    context: 'S1 PGSD UPI · Lulus Agustus 2026',
  },
  {
    value: '225+ Siswa',
    label: 'Pengajaran & Mentoring Siswa',
    context: 'SDN Sukamenak 03 & SMP Taruna Bakti',
  },
  {
    value: '913 · 753',
    label: 'Skor Sertifikasi Global',
    context: 'Microsoft MCE (913) & Certiport IC3 (753)',
  },
  {
    value: '16 / 147 Tim',
    label: 'Finalis Nasional Edudaytrich',
    context: 'Lomba Esai BEM SV IPB University 2026',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'jepara-storyline',
    slotKey: 'project_jepara',
    category: 'Media & L&D',
    year: '2026',
    role: 'Instructional Designer & Design and Development (D&D) Researcher',
    title: 'Pengembangan Media JEPARA Berbasis Articulate Storyline untuk Materi Pantun Kelas 5 SD',
    subtitle: 'Tugas Akhir S1 PGSD UPI · Peran Instructional Designer & D&D Researcher',
    summary:
      'Berperan sebagai Instructional Designer dan Design and Development (D&D) Researcher dalam merancang serta mengembangkan media pembelajaran interaktif JEPARA berbasis Articulate Storyline untuk materi pantun kelas 5 SD.',
    methodology:
      'Siklus penuh Design and Development (D&D): analisis kebutuhan peserta didik & kurikulum, perancangan storyboard & alur instruksional, pengembangan modul interaktif di Articulate Storyline, validasi ahli materi & media, hingga uji coba dan evaluasi efektivitas produk.',
    outcomes: [
      'Menghasilkan produk media e-learning interaktif JEPARA untuk materi pantun kelas 5 SD.',
      'Melalui uji validasi ahli materi dan instructional design serta analisis data kelayakan produk.',
      'Membuktikan kapabilitas penuh sebagai Instructional Designer dan Design & Development Researcher.',
    ],
    tools: ['Articulate Storyline', 'Design & Development (D&D)', 'Instructional Design', 'Analisis Validasi Ahli'],
    photos: [
      `${import.meta.env.BASE_URL}images/karya/jepara-1.jpg`,
      `${import.meta.env.BASE_URL}images/karya/jepara-2.jpg`,
      `${import.meta.env.BASE_URL}images/karya/jepara-3.jpg`,
      `${import.meta.env.BASE_URL}images/karya/jepara-4.jpg`,
    ],
    featured: true,
  },
  {
    id: 'safetoon-ai',
    slotKey: 'project_safetoon',
    category: 'Riset & Publikasi',
    year: 'Juni 2026',
    role: 'Inisiator Konsep & Penulis Esai Kolaboratif',
    title: 'SafeToon AI: Komik Strip Interaktif Pencegahan Kekerasan Anak',
    subtitle: 'Finalis & Peringkat 16 dari 147 Tim · Edudaytrich 2026 BEM SV IPB',
    summary:
      'Gagasan inovasi media edukasi digital berbentuk komik strip interaktif berbasis Artificial Intelligence untuk edukasi pencegahan kekerasan seksual pada anak usia sekolah dasar.',
    methodology:
      'Identifikasi isu krusial perlindungan anak, perancangan konsep pedagogis ramah anak, serta pemanfaatan Google AI Studio sebagai teknologi pendukung perancangan narasi visual dan alur interaktif.',
    outcomes: [
      'Menembus babak finalis dan meraih Peringkat ke-16 dari total 147 grup peserta tingkat nasional.',
      'Mengintegrasikan teknologi AI generatif (Google AI Studio) ke dalam desain media pembelajaran preventif.',
    ],
    tools: ['Google AI Studio', 'Instructional Storytelling', 'Penulisan Esai Ilmiah', 'Desain Konsep AI'],
    photos: [
      `${import.meta.env.BASE_URL}images/karya/safetoon-1.jpg`,
      `${import.meta.env.BASE_URL}images/karya/safetoon-2.jpg`,
      `${import.meta.env.BASE_URL}images/karya/safetoon-3.jpg`,
      `${import.meta.env.BASE_URL}images/karya/safetoon-4.jpg`,
    ],
    featured: true,
  },
  {
    id: 'pkm-petualangan-nusa',
    slotKey: 'project_pkm',
    category: 'Kepemimpinan & Inovasi',
    year: 'Februari 2024',
    role: 'Ketua Tim PKM-PM',
    title: 'PKM-PM "Petualangan Nusa": Gim Edukatif Budaya Nusantara',
    subtitle: 'Lolos Seleksi Tingkat Universitas UPI · Pengajuan Simbelmawa',
    summary:
      'Memimpin tim pengabdian masyarakat dalam mengidentifikasi masalah pembelajaran di sekolah dasar mitra dan merancang intervensi berupa permainan edukatif bertema kebangsaan.',
    methodology:
      'Asesmen kebutuhan mitra sekolah dasar, perumusan kerangka permainan edukatif "Petualangan Nusa: Eksplorasi Budaya Nusantara dalam Dunia Game", serta penyusunan proposal terstruktur.',
    outcomes: [
      'Berhasil lolos seleksi tingkat Universitas Pendidikan Indonesia dan melaju ke pengajuan Simbelmawa.',
      'Mengasah kepemimpinan tim lintas peran, pengumpulan data lapangan, dan manajemen proyek sosial.',
    ],
    tools: ['Needs Assessment', 'Gamification Design', 'Project Leadership', 'Proposal Simbelmawa'],
    photos: [
      `${import.meta.env.BASE_URL}images/karya/pkm-1.jpg`,
      `${import.meta.env.BASE_URL}images/karya/pkm-2.jpg`,
      `${import.meta.env.BASE_URL}images/karya/pkm-3.jpg`,
      `${import.meta.env.BASE_URL}images/karya/pkm-4.jpg`,
    ],
  },
  {
    id: 'jurnal-tashdiq',
    slotKey: 'project_tashdiq',
    category: 'Riset & Publikasi',
    year: 'April 2024',
    role: 'Penulis & Peneliti Kualitatif',
    title: 'Publikasi Ilmiah: Pengaruh Westernisasi terhadap Gaya Hidup Remaja',
    subtitle: 'Tashdiq: Jurnal Kajian Agama dan Dakwah, Vol. 3 Nomor 2 (2024)',
    summary:
      'Penelitian kualitatif yang membedah fenomena sosial pengaruh westernisasi pada remaja perkotaan dalam perspektif Islam, mulai dari pengumpulan data hingga publikasi jurnal ilmiah.',
    methodology:
      'Metode penelitian kualitatif melalui pengumpulan data angket, kajian fenomena sosial, analisis temuan secara sistematis, dan penulisan naskah akademik standar jurnal.',
    outcomes: [
      'Terbit resmi di Tashdiq: Jurnal Kajian Agama dan Dakwah Vol. 3 No. 2 (2024).',
      'Membuktikan ketajaman riset, analisis data kualitatif, dan komunikasi tertulis profesional.',
    ],
    tools: ['Riset Kualitatif', 'Instrumen Angket', 'Analisis Sosial', 'Academic Writing'],
    photos: [
      `${import.meta.env.BASE_URL}images/karya/tashdiq-1.jpg`,
      `${import.meta.env.BASE_URL}images/karya/tashdiq-2.jpg`,
      `${import.meta.env.BASE_URL}images/karya/tashdiq-3.jpg`,
      `${import.meta.env.BASE_URL}images/karya/tashdiq-4.jpg`,
    ],
  },
];

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bimba-kidava',
    slotKey: 'exp_bimba',
    kind: 'work',
    organization: 'Bimba Kidava Indonesia',
    role: 'Freelance Guru Les Private',
    period: 'Agustus 2026 – November 2026',
    location: 'Kab. Bandung, Jawa Barat',
    impactMetric: 'Pendekatan Montessori Personal',
    highlights: [
      'Melaksanakan pembelajaran privat bagi anak usia prasekolah dan SD dengan fokus Bahasa Inggris, calistung, mengaji, dan Matematika.',
      'Menerapkan pendekatan Montessori serta menyesuaikan metode ajar dengan ritme, kebutuhan, dan profil perkembangan tiap peserta didik.',
      'Berkontribusi langsung pada peningkatan keterampilan membaca, menulis, dan berhitung (literasi & numerasi dasar).',
    ],
    photos: [
      `${import.meta.env.BASE_URL}images/pengalaman/bimba-1.jpg`,
      `${import.meta.env.BASE_URL}images/pengalaman/bimba-2.jpg`,
      `${import.meta.env.BASE_URL}images/pengalaman/bimba-3.jpg`,
      `${import.meta.env.BASE_URL}images/pengalaman/bimba-4.jpg`,
    ],
  },
  {
    id: 'sdn-sukamenak-03',
    slotKey: 'exp_sukamenak',
    kind: 'work',
    organization: 'SDN Sukamenak 03',
    role: 'Guru Praktikkan — Program Penguatan Profesional Kependidikan (P3K UPI)',
    period: 'Februari 2025 – Juni 2025',
    location: 'Kab. Bandung, Jawa Barat',
    impactMetric: '3 Kelas (~120 Siswa) · OSN & Juara FLS2N',
    highlights: [
      'Merencanakan dan mengeksekusi pembelajaran di 3 kelas (~120 siswa), mencakup penyusunan perangkat ajar, modul, dan media pembelajaran adaptif.',
      'Membina persiapan siswa hingga melaju ke kompetisi OSN tingkat Kabupaten serta meraih gelar juara pada beberapa cabang perlombaan FLS2N.',
      'Menata ulang dan merevitalisasi perpustakaan sekolah agar terstruktur dan kembali aktif digunakan sebagai pusat literasi siswa.',
    ],
    photos: [
      `${import.meta.env.BASE_URL}images/pengalaman/sukamenak-1.jpg`,
      `${import.meta.env.BASE_URL}images/pengalaman/sukamenak-2.jpg`,
      `${import.meta.env.BASE_URL}images/pengalaman/sukamenak-3.jpg`,
      `${import.meta.env.BASE_URL}images/pengalaman/sukamenak-4.jpg`,
    ],
  },
  {
    id: 'smp-taruna-bakti',
    slotKey: 'exp_taruna_bakti',
    kind: 'work',
    organization: 'SMP Taruna Bakti (Dikara Creative)',
    role: 'Mentor Pekan Ramadhan',
    period: 'Februari 2025 – Juni 2025',
    location: 'Kota Bandung, Jawa Barat',
    impactMetric: '3 Kelas Akhwat (~105 Siswi SMP)',
    highlights: [
      'Mendampingi sekitar 105 siswi SMP lintas jenjang kelas 7, 8, dan 9 yang terbagi dalam 3 kelas akhwat selama program intensif Pekan Ramadhan.',
      'Membimbing praktik membaca Al-Qur’an, makharijul huruf, ilmu tajwid, sejarah Islam, fikih, dan akidah akhlak secara interaktif.',
      'Meningkatkan kepercayaan diri dan pemahaman keislaman peserta melalui fasilitasi kelompok yang komunikatif.',
    ],
    photos: [
      `${import.meta.env.BASE_URL}images/pengalaman/taruna-bakti-1.jpg`,
      `${import.meta.env.BASE_URL}images/pengalaman/taruna-bakti-2.jpg`,
      `${import.meta.env.BASE_URL}images/pengalaman/taruna-bakti-3.jpg`,
      `${import.meta.env.BASE_URL}images/pengalaman/taruna-bakti-4.jpg`,
    ],
  },
];

export const ORGANIZATIONS: ExperienceItem[] = [
  {
    id: 'tutorial-pai-kadep',
    slotKey: 'org_tutorial_kadep',
    kind: 'organization',
    organization: 'Tutorial PAI UPI Kampus Cibiru',
    role: 'Ketua Departemen Kaderisasi',
    period: '2024 – 2025',
    location: 'UPI Kampus Cibiru',
    impactMetric: 'Manajemen Program Kaderisasi Berjenjang',
    highlights: [
      'Memimpin perencanaan dan pelaksanaan program kaderisasi yang sistematis, berjenjang, dan berkelanjutan.',
      'Merancang kurikulum pelatihan kepemimpinan, penguatan karakter, serta pengembangan kapasitas bagi anggota baru dan pengurus.',
      'Mengoordinasikan tim departemen untuk memastikan target pengembangan kompetensi anggota tercapai tepat sasaran.',
    ],
    photos: [
      `${import.meta.env.BASE_URL}images/organisasi/tutorial-kadep-1.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/tutorial-kadep-2.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/tutorial-kadep-3.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/tutorial-kadep-4.jpg`,
    ],
  },
  {
    id: 'ldk-ukdm',
    slotKey: 'org_ldk_ukdm',
    kind: 'organization',
    organization: 'LDK UKDM UPI Kampus Cibiru',
    role: 'Staff Departemen Kaderisasi — Penerima Penghargaan Staff Terbaik (Jan 2025)',
    period: '2024 – 2025',
    location: 'UPI Kampus Cibiru',
    impactMetric: 'Staff Departemen Kaderisasi Terbaik',
    highlights: [
      'Berkontribusi dalam perencanaan dan pelaksanaan program kaderisasi untuk pembinaan dan pengembangan kapasitas anggota organisasi.',
      'Merancang dan mengeksekusi rangkaian program pengembangan SDM organisasi: Sekolah Mentor, Training of Muslim Revolution (TMR), Upgrading, Lembar Amalan, dan Sharing Voice.',
      'Mendukung pengembangan kompetensi serta diakui sebagai Staff Departemen Kaderisasi Terbaik (Januari 2025).',
    ],
    photos: [
      `${import.meta.env.BASE_URL}images/organisasi/ldk-ukdm-1.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/ldk-ukdm-2.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/ldk-ukdm-3.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/ldk-ukdm-4.jpg`,
    ],
  },
  {
    id: 'tutorial-pai-bina',
    slotKey: 'org_tutorial_bina',
    kind: 'organization',
    organization: 'Tutorial PAI UPI Kampus Cibiru',
    role: 'Staff Departemen Bina Tutor Reguler',
    period: '2023 – 2024',
    location: 'UPI Kampus Cibiru',
    impactMetric: 'Panduan, Database & Evaluasi Program',
    highlights: [
      'Menyusun panduan kegiatan (handbook) dan mendukung perencanaan program pembinaan calon mentor secara terstruktur.',
      'Mengelola pendataan peserta, koordinasi dengan pihak eksternal, serta kebutuhan administrasi program pembinaan.',
      'Melaksanakan pemantauan dan evaluasi (M&E) program untuk memastikan kegiatan pembinaan berjalan sesuai tujuan.',
    ],
    photos: [
      `${import.meta.env.BASE_URL}images/organisasi/tutorial-bina-1.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/tutorial-bina-2.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/tutorial-bina-3.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/tutorial-bina-4.jpg`,
    ],
  },
  {
    id: 'gen-salima',
    slotKey: 'org_gen_salima',
    kind: 'organization',
    organization: 'Komunitas Gen Salima',
    role: 'Divisi Lomba — Sukarelawan Semarak Kemerdekaan',
    period: '2024',
    location: 'Panti Asuhan Yatim Dhuafa Insan Kamil',
    impactMetric: '~40 Anak Peserta Didampingi',
    highlights: [
      'Merancang konsep dan alur perlombaan kreatif dalam kegiatan Semarak Kemerdekaan yang diikuti sekitar 40 anak Panti Sosial Asuhan Anak Yatim Dhuafa Insan Kamil.',
      'Mengoordinasikan persiapan dan pelaksanaan berbagai perlombaan agar kegiatan berjalan terstruktur, interaktif, dan menyenangkan.',
      'Menciptakan suasana kegiatan yang partisipatif sehingga anak-anak merasakan kebersamaan serta antusias mengikuti rangkaian perlombaan.',
    ],
    photos: [
      `${import.meta.env.BASE_URL}images/organisasi/gen-salima-1.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/gen-salima-2.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/gen-salima-3.jpg`,
      `${import.meta.env.BASE_URL}images/organisasi/gen-salima-4.jpg`,
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'mce',
    slotKey: 'cert_mce',
    name: 'Microsoft Certified Educator (MCE)',
    issuer: 'Microsoft',
    year: '2026',
    score: 'Skor 913',
    credentialDetail:
      'Sertifikasi kompetensi global dalam merancang pengalaman belajar abad ke-21 yang mengintegrasikan teknologi dan kolaborasi.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/sertifikasi/mce.jpg`],
  },
  {
    id: 'ic3',
    slotKey: 'cert_ic3',
    name: 'IC3 Digital Literacy Certification',
    issuer: 'Certiport',
    year: '2024',
    score: 'Skor 753',
    credentialDetail:
      'Validasi standar internasional literasi komputer, manajemen informasi digital, produktivitas aplikasi, dan keamanan daring.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/sertifikasi/ic3.jpg`],
  },
  {
    id: 'ptesol',
    slotKey: 'cert_ptesol',
    name: 'PTESOL (Proficiency Test of English to Speakers of Other Languages)',
    issuer: 'Balai Bahasa UPI',
    year: '2026',
    score: 'Skor 470',
    credentialDetail:
      'Sertifikasi kemahiran bahasa Inggris akademik dan profesional dari Balai Bahasa Universitas Pendidikan Indonesia.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/sertifikasi/ptesol.jpg`],
  },
];

export const CAPABILITY_PILLARS = [
  {
    title: 'Learning & Development (L&D)',
    items: [
      'Training Needs Analysis & Skill Gap Analysis',
      'Perancangan People Development Plan (PDP)',
      'Training Program, Mentoring & Coaching Flow',
      'Curriculum & Syllabus Development',
      'Pengelolaan Learning Management System (LMS)',
      'Evaluasi Efektivitas Pelatihan & Kinerja',
    ],
  },
  {
    title: 'Research, Media & Digital Fluency',
    items: [
      'Metode Riset Design and Development (D&D)',
      'Articulate Storyline Interactive E-Learning',
      'Canva for Design (Branding, Video & Presentation)',
      'Google AI Studio & AI untuk Tenaga Pendidik',
      'Data Analysis Fundamental & Microsoft Excel/Word',
      'Video Editing, Desain Grafis & Dokumentasi Ilmiah',
    ],
  },
];

export interface SoftwareSkillItem {
  id: string;
  name: string;
  logoSrc: string;
}

export const SOFTWARE_SKILLS: SoftwareSkillItem[] = [
  {
    id: 'canva',
    name: 'Canva',
    logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-canva.svg`,
  },
  {
    id: 'capcut',
    name: 'CapCut',
    logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-capcut.svg`,
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-google-ai-studio.svg`,
  },
  {
    id: 'microsoft-word',
    name: 'Microsoft Word',
    logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-microsoft-word.svg`,
  },
  {
    id: 'microsoft-excel',
    name: 'Microsoft Excel',
    logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-microsoft-excel.svg`,
  },
  {
    id: 'microsoft-office',
    name: 'Microsoft Office',
    logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-microsoft-office.svg`,
  },
  {
    id: 'lms',
    name: 'Learning Management System (LMS)',
    logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-lms.svg`,
  },
];

export const CAPABILITY_ITEM_LOGOS: Record<string, { name: string; logoSrc: string }[]> = {
  'Pengelolaan Learning Management System (LMS)': [
    { name: 'Learning Management System (LMS)', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-lms.svg` },
  ],
  'Canva for Design (Branding, Video & Presentation)': [
    { name: 'Canva', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-canva.svg` },
  ],
  'Google AI Studio & AI untuk Tenaga Pendidik': [
    { name: 'Google AI Studio', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-google-ai-studio.svg` },
    { name: 'Microsoft Office & AI', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-microsoft-office.svg` },
  ],
  'Data Analysis Fundamental & Microsoft Excel/Word': [
    { name: 'Microsoft Excel', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-microsoft-excel.svg` },
    { name: 'Microsoft Word', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-microsoft-word.svg` },
  ],
  'Video Editing, Desain Grafis & Dokumentasi Ilmiah': [
    { name: 'CapCut', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-capcut.svg` },
    { name: 'Canva', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-canva.svg` },
  ],
};

export const TRAININGS: TrainingItem[] = [
  {
    id: 'train-epd',
    slotKey: 'train_epd',
    title: 'Kinerja dan Pengembangan Karyawan (Employee Performance & Development)',
    provider: 'MySkill',
    year: '2026',
    category: 'Metodologi L&D',
    detail:
      'Penyusunan target & penilaian kinerja SDM, Skill Gap Analysis, People Development Plan, mentoring, coaching, serta evaluasi program pelatihan.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/epd.jpg`],
  },
  {
    id: 'train-canva',
    slotKey: 'train_canva',
    title: 'Canva for Design',
    provider: 'MySkill / Keahlian Saya',
    year: '2026',
    category: 'Desain Media',
    detail:
      'Penguasaan desain visual untuk branding, presentasi, video, whiteboard, dokumen, serta materi pelatihan audio-visual.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/canva.jpg`],
  },
  {
    id: 'train-data-analysis',
    slotKey: 'train_data_analysis',
    title: 'Data Analysis Fundamental',
    provider: 'MySkill',
    year: '2026',
    category: 'Analisis Data',
    detail:
      'Pengolahan, interpretasi, dan visualisasi data dasar untuk mendukung evaluasi program dan pengambilan keputusan berbasis bukti.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/data-analysis.jpg`],
  },
  {
    id: 'train-ms-word',
    slotKey: 'train_ms_word',
    title: 'Microsoft Word',
    provider: 'MySkill',
    year: '2026',
    category: 'Administrasi Dokumen',
    detail:
      'Penyusunan dokumen terstruktur, tata letak profesional, sitasi/referensi otomatis, dan pembuatan laporan kerja standar industri.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/ms-word.jpg`],
  },
  {
    id: 'train-ms-excel',
    slotKey: 'train_ms_excel',
    title: 'Microsoft Excel Basic',
    provider: 'MySkill',
    year: '2026',
    category: 'Administrasi & Olah Data',
    detail:
      'Pengelolaan spreadsheet, rumus dasar, fungsi logika, dan pembuatan tabel pelaporan yang rapi serta akurat.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/ms-excel.jpg`],
  },
  {
    id: 'train-hp-leadership',
    slotKey: 'train_hp_leadership',
    title: 'Pelatihan Kepemimpinan yang Efektif',
    provider: 'HP Foundation (HP LIFE)',
    year: '2026',
    category: 'Kepemimpinan',
    detail:
      'Strategi kepemimpinan beretika, komunikasi tim yang efektif, serta pengelolaan tanggung jawab guna mencapai target bersama.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/hp-leadership.jpg`],
  },
  {
    id: 'train-ms-21cld',
    slotKey: 'train_ms_21cld',
    title: '21st Century Learning Design',
    provider: 'Microsoft',
    year: '2026',
    category: 'Training · Desain Pembelajaran Abad 21',
    detail:
      'Perancangan pembelajaran kolaboratif abad ke-21 yang mengintegrasikan konstruksi pengetahuan, pemecahan masalah dunia nyata, komunikasi terampil, serta pemanfaatan TIK.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/ms-21cld.jpg`],
  },
  {
    id: 'train-plan-ai',
    slotKey: 'train_plan_ai',
    title: 'Berinovasi dengan AI',
    provider: 'Plan Indonesia',
    year: '2026',
    category: 'Sub Kejuruan Teknologi Informasi dan Komunikasi',
    detail:
      'Pemanfaatan kecerdasan buatan untuk inovasi pembelajaran dan produktivitas kerja pada sub kejuruan Teknologi Informasi dan Komunikasi.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/plan-ai.jpg`],
  },
  {
    id: 'train-toefl',
    slotKey: 'train_toefl',
    title: 'Short Course TOEFL Preparation',
    provider: 'Balai Bahasa UPI',
    year: '2026',
    category: 'Bahasa Inggris',
    detail: 'Penguatan pemahaman bacaan, struktur akademik, dan komunikasi bahasa Inggris profesional.',
    certificateSlots: 2,
    certificatePhotos: [
      `${import.meta.env.BASE_URL}images/pelatihan/toefl-1.jpg`,
      `${import.meta.env.BASE_URL}images/pelatihan/toefl-2.jpg`,
    ],
  },
  {
    id: 'train-ms-ai',
    slotKey: 'train_ms_ai',
    title: 'Artificial Intelligence untuk Tenaga Pendidik & AI Microsoft Elevate',
    provider: 'Microsoft',
    year: '2026',
    category: 'AI & Pedagogi Abad 21',
    detail:
      'Pemanfaatan kecerdasan buatan yang etis dan efektif untuk merancang pembelajaran abad ke-21 dan produktivitas materi ajar.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/ms-ai.jpg`],
  },
  {
    id: 'train-hp-website',
    slotKey: 'train_hp_website',
    title: 'Situs Web Bisnis yang Efektif',
    provider: 'HP Foundation (HP LIFE)',
    year: '2026',
    category: 'Digital & Komunikasi',
    detail:
      'Perancangan struktur konten, pengalaman pengguna, dan indikator kinerja untuk membangun situs web yang komunikatif dan efektif.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/hp-website.jpg`],
  },
  {
    id: 'train-jida-cyber',
    slotKey: 'train_jida_cyber',
    title: 'Jabar Istimewa Digital Academy 2025 – Kelas Computer Network and Cybersecurity',
    provider: 'Jabar Istimewa Digital Academy',
    year: '2025',
    category: 'Sub Kejuruan Teknologi Informasi dan Komunikasi',
    detail:
      'Penguatan kompetensi jaringan komputer (computer network) dan keamanan siber (cybersecurity) pada sub kejuruan Teknologi Informasi dan Komunikasi.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/jida-cyber.jpg`],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-pkm-pm',
    title: 'PKM-PM (Program Kreativitas Mahasiswa Pengabdian kepada Masyarakat) Lolos Seleksi Tingkat Universitas',
    organizer: 'Universitas Pendidikan Indonesia Kampus Cibiru',
    year: '2024',
  },
  {
    id: 'ach-tashdiq',
    title: 'Publikasi Artikel Ilmiah',
    organizer: 'Tashdiq: Jurnal Kajian Agama dan Dakwah',
    year: '2024',
  },
  {
    id: 'ach-staff-terbaik',
    title: 'Staff Departemen Kaderisasi Terbaik',
    organizer: 'LDK UKDM UPI Kampus Cibiru',
    year: '2025',
  },
  {
    id: 'ach-edudaytrich',
    title: 'Peringkat ke-16 Lomba Esai Lomba Edudaytrich 2026',
    organizer: 'Departemen Akademik dan Prestasi BEM SV IPB University',
    year: '2026',
  },
];
