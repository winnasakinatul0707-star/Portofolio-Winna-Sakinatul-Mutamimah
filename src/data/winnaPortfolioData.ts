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
  category: 'Learning Design & L&D' | 'Leadership & Innovation';
  year: string;
  role: string;
  title: string;
  subtitle: string;
  summary: string;
  methodology?: string;
  roleTitle?: string;
  roleItems?: string[];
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
  projectOverview?: string;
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
  kicker: 'Bachelor of PGSD UPI (GPA 3.70 – Very Satisfactory) · Learning Design & L&D · Bandung',
  lead:
    'A Primary School Teacher Education (PGSD) graduate from Universitas Pendidikan Indonesia (GPA 3.70 – Very Satisfactory) with a strong interest in Learning Design and experience designing end-to-end learning programs and experiences—from needs analysis and pre-tests, curriculum, module, and handbook development, to assessment rubric design and monitoring & evaluation (M&E). Skilled in developing interactive digital learning media using the Design & Development (D&D) method with Articulate Storyline, educational videos, and AI-supported media concepts (Google AI Studio), as well as facilitating teacher workshops, participant mentoring, and organizational capacity development programs. Supported by Microsoft Certified Educator (913), IC3 Digital Literacy (753), and Employee Performance & Development certifications, I am committed to delivering high-quality learning solutions while continuously learning, growing, and actively contributing to organizational success.',
  phone: '+62 831-2100-7229',
  whatsappUrl: 'https://wa.me/6283121007229',
  email: 'winnasakinatul0707@gmail.com',
  location: 'Margahayu Selatan, Bandung Regency, West Java',
  linkedinUrl: 'https://www.linkedin.com/in/winna-sakinatul-mutamimah-19b88a260',
  cvPdfPath: `${import.meta.env.BASE_URL}assets/aistudio/CV_WINNA_SAKINATUL_MUTAMIMAH_MAGANGHUB_FIX_043dc474.pdf`,
  siapKerjaImgPath: `${import.meta.env.BASE_URL}assets/aistudio/screencapture-siapkerja-kemnaker-go-id-app-prohub-profile-2026-12-01-07_04_50_e8b0422f.png`,
  portraitImgPath: `${import.meta.env.BASE_URL}images/profil-winna.jpg`,
  education: {
    degree: 'Bachelor of Primary School Teacher Education (S1 PGSD)',
    university: 'Universitas Pendidikan Indonesia — Cibiru Campus',
    period: 'September 2022 – August 2026',
    gpa: '3.70 / 4.00',
    honors: 'Very Satisfactory',
    thesis:
      'Development of JEPARA Learning Media Using Articulate Storyline for Grade 5 Elementary School Pantun Writing.',
  },
};

export const KPI_METRICS = [
  {
    value: '3.70 / 4.00',
    label: 'GPA (Very Satisfactory)',
    context: 'PGSD UPI · D&D Articulate Storyline Research',
  },
  {
    value: '225+ Learners',
    label: 'Program Design & Learning Facilitation',
    context: 'SDN Sukamenak 03, SMP Taruna Bakti & Tutorial PAI',
  },
  {
    value: '913 · 753',
    label: 'Global Educator & Digital Certifications',
    context: 'Microsoft MCE (913) & Certiport IC3 (753)',
  },
  {
    value: '16 / 147 Teams',
    label: 'National AI Educational Media Finalist',
    context: 'SafeToon AI · Edudaytrich 2026 BEM SV IPB',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'pai-tutorial-mentoring',
    slotKey: 'project_pai_mentoring',
    category: 'Learning Design & L&D',
    year: '2023 – 2025',
    role: 'Learning Design & Curriculum Coordinator · Mentor',
    title: 'PAI Tutorial Mentoring',
    subtitle: 'Structured Learning Support Initiative · UPI Cibiru Campus',
    summary:
      "The Islamic Religious Education (PAI) Tutorial Program is a structured learning support initiative designed to strengthen university students' understanding of course materials through a mentoring-based approach. The program is supported by a curriculum developed in collaboration with lecturers, learning modules, participant handbooks, baseline assessments, and an evaluation framework to ensure alignment between the learning process and program objectives.",
    roleTitle: 'Role',
    roleItems: [
      "Designed and administered pre-tests to identify participants' baseline knowledge and map their learning needs.",
      'Developed the program framework, mapped learning needs, and collaborated with lecturers to develop the tutorial curriculum and obtain approval prior to implementation.',
      'Collaborated with the team to translate the curriculum into structured learning modules and participant handbooks.',
      'Established assessment criteria, completion requirements, and program guidelines to support program implementation and evaluation.',
      'Developed the mentor guidebook, coordinated mentoring activities, designed participant assessment rubrics, and processed evaluation results to determine completion status and remedial needs.',
      'Identified and contacted prospective speakers and developed Terms of Reference (TOR) to align session content with the curriculum and learning objectives.',
      'Served as a mentor, facilitating learning activities, discussions, and active communication throughout the program.',
    ],
    outcomes: [],
    tools: [
      'Needs Analysis & Pre-Test',
      'Curriculum Development',
      'Learning Modules & Handbooks',
      'Assessment Rubrics & Guidelines',
      'TOR & Speaker Alignment',
      'Mentoring & Facilitation',
    ],
    photos: [],
    featured: true,
  },
  {
    id: 'lmgi-national-webinar',
    slotKey: 'project_lmgi_webinar',
    category: 'Learning Design & L&D',
    year: '2024',
    role: 'Visual Learning Designer, Technical Ops & Session Facilitator',
    title: 'National Webinar "Langkahku Menjadi Guru Inklusi (LMGI)"',
    subtitle: 'Collaborative Initiative · PGSD UPI Cibiru Campus × Universitas Mulawarman',
    summary:
      'The National Webinar "Langkahku Menjadi Guru Inklusi (LMGI)" was a collaborative initiative between the Elementary School Teacher Education Department (PGSD), Universitas Pendidikan Indonesia (UPI) Cibiru Campus, and Universitas Mulawarman. Featuring experienced speakers in inclusive education, the webinar explored the theme “Accommodative Learning for Children with Special Needs in Promoting Inclusive Education and Differentiated Instruction.” The event aimed to broaden prospective educators\' understanding of designing accommodative, inclusive, and responsive learning experiences that address diverse student needs.',
    roleTitle: 'Roles and Responsibilities',
    roleItems: [
      'Designed visual materials for webinar promotion and implementation, including promotional posters, participant and committee certificates, and virtual backgrounds.',
      'Edited the event recap video to document and visually present the webinar activities.',
      'Managed Zoom operations throughout the event, handling technical settings and ensuring smooth session delivery.',
      'Facilitated the Q&A session by coordinating interactions between speakers and participants to maintain an organized and engaging discussion.',
    ],
    outcomes: [],
    tools: [
      'Inclusive Education & Differentiated Instruction',
      'Canva Visual Design',
      'CapCut Recap Video Editing',
      'Zoom Event Operations',
      'Q&A Facilitation',
    ],
    photos: [],
    featured: true,
  },
  {
    id: 'ppl-sdn-sukamenak-03',
    slotKey: 'project_ppl_sukamenak',
    category: 'Learning Design & L&D',
    year: 'February 2025 – June 2025',
    role: 'Instructional Designer, Pre-Service Teacher & Workshop Coordinator',
    title: 'Teaching Practicum (PPL) – SDN Sukamenak 03',
    subtitle: 'Pre-Service Teaching & Teacher Professional Development · 3 Classes (~120 Students)',
    summary:
      'A teaching practicum program designed to apply pre-service teaching competencies through the planning and delivery of instructional activities across three classes, involving approximately 120 students. The program also included teacher professional development through a workshop on the integration of digital learning media.',
    roleTitle: 'Role & Responsibilities',
    roleItems: [
      'Designed learning activities aligned with instructional objectives, student characteristics, and individual learning needs.',
      'Developed instructional plans, learning materials, and digital media to create engaging and interactive learning experiences.',
      'Implemented lesson plans, managed classroom activities, and assessed student learning outcomes to inform instructional improvements.',
      'Designed the workshop agenda and learning materials for a teacher professional development program on the use of digital media to support the implementation of deep learning* and coordinated its delivery in collaboration with the PPL team.',
    ],
    outcomes: [],
    tools: [
      'Instructional Planning',
      'Digital Learning Media',
      'Classroom Delivery & Assessment',
      'Teacher Workshop Design',
      'PPL Team Coordination',
    ],
    photos: [],
    featured: true,
  },
  {
    id: 'gerakan-indonesia-bersih',
    slotKey: 'project_gerakan_indonesia_bersih',
    category: 'Learning Design & L&D',
    year: '2024',
    role: 'Digital Learning Content Developer & Video Producer',
    title: 'Gerakan Indonesia Bersih Campaign – Digital Educational Video',
    subtitle: 'ICT & Learning Media Course · Public Educational Video Campaign',
    summary:
      'A digital educational media development project for the ICT and Learning Media course, addressing plastic waste issues through an educational campaign video published on YouTube.',
    roleTitle: 'Roles',
    roleItems: [
      'Analyzed plastic waste issues in relation to the SDGs and identified public education needs.',
      'Conducted field observations and interviews with a waste bank manager in Ujung Berung, Bandung, to inform content development.',
      'Developed educational materials into an informative and context-based short video campaign.',
      'Produced and published the video on YouTube as an educational medium to raise public awareness of waste management.',
    ],
    outcomes: [],
    tools: [
      'Needs Analysis & SDGs Alignment',
      'Field Observation & Interview',
      'Educational Video Scripting',
      'Digital Media Production (YouTube)',
    ],
    photos: [],
    featured: true,
  },
  {
    id: 'academic-digital-learning-systems',
    slotKey: 'project_digital_learning_systems',
    category: 'Learning Design & L&D',
    year: 'Academic Coursework',
    role: 'Learning System Designer & Digital Media Developer',
    title:
      'Academic Projects – Digital Learning System Design & Digital Learning Management System Development',
    subtitle:
      'Coursework Portfolio · LMS, Educational RPG, Science Website, 3D AR & Stop-Motion Animation',
    summary:
      'Developed various digital learning systems and educational media as part of coursework in Digital Learning System Design and Digital Learning Management System Development. The projects encompassed the design of a Learning Management System (LMS), educational games, learning websites, Augmented Reality (AR)-based media, and educational animations to create interactive, innovative, and learner-centered learning experiences.',
    roleTitle: 'Role',
    roleItems: [
      'Designed and developed an Unlocking You-themed Learning Management System (LMS) to help fifth-grade elementary school students explore their interests, talents, and personal potential through digital learning activities.',
      'Designed game concepts, storylines, and gameplay mechanics for an educational Role-Playing Game (RPG) as an interactive learning medium.',
      "Developed a science learning website integrating instructional materials and digital experiments to support students' understanding of scientific concepts.",
      'Developed 3D Augmented Reality (AR)-based learning media to provide three-dimensional visualizations that support conceptual understanding.',
      'Designed storyboards and produced stop-motion animations as engaging and communicative audiovisual learning media.',
    ],
    outcomes: [],
    tools: [
      'Learning Management System (LMS)',
      'Educational RPG Design',
      'Science Learning Website',
      '3D Augmented Reality (AR)',
      'Stop-Motion Animation',
    ],
    photos: [],
    featured: true,
  },
  {
    id: 'jepara-storyline',
    slotKey: 'project_jepara',
    category: 'Learning Design & L&D',
    year: '2026',
    role: 'Instructional Designer & D&D Researcher',
    title:
      'Development of JEPARA Learning Media Using Articulate Storyline for Grade 5 Elementary School Pantun Writing',
    subtitle: 'Undergraduate Thesis · Primary School Teacher Education (PGSD), UPI',
    summary:
      'Development of JEPARA (Jejak Pantun Nusantara), an interactive learning medium built with Articulate Storyline to support pantun writing instruction for fifth-grade elementary school students. This project was part of the undergraduate thesis for the Primary School Teacher Education program at UPI, using a Design and Development (D&D) research approach.',
    roleTitle: 'Role: Instructional Designer & D&D Researcher',
    roleItems: [
      "Analyzed students' learning needs and curriculum requirements as the foundation for learning media development.",
      'Designed instructional flows, storyboards, and interactive learning activities aligned with learning objectives.',
      'Developed digital learning media using Articulate Storyline, integrating instructional content, activities, and assessments.',
      'Conducted expert validation of the learning materials, media, and language, and analyzed the results to evaluate product feasibility.',
      'Implemented a media trial with fifth-grade elementary school students and evaluated its use in the learning process.',
    ],
    outcomes: [],
    tools: [
      'Articulate Storyline',
      'Design & Development (D&D)',
      'Instructional Design',
      'Expert Validation & Trial Evaluation',
    ],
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
    category: 'Leadership & Innovation',
    year: 'June 2026',
    role: 'Concept Initiator & Collaborative Essay Author',
    title: 'SafeToon AI – Interactive Comic Strip for Child Abuse Prevention',
    subtitle: 'Finalist & Ranked 16th out of 147 Teams · Edudaytrich 2026 BEM SV IPB',
    summary:
      'A digital educational media innovation project that developed an Artificial Intelligence (AI)-powered interactive comic strip to educate elementary school students about sexual violence prevention. The project was selected as a finalist and ranked 16th out of 147 teams in Edudaytrich 2026, organized by BEM SV IPB.',
    roleTitle: 'Roles',
    roleItems: [
      'Identified child protection issues as the foundation for developing preventive educational media.',
      'Designed child-friendly learning concepts and visual narratives tailored to elementary school students.',
      'Utilized Google AI Studio to support the development of visual narratives and interactive storylines.',
      'Developed a digital educational media concept that ranked 16th out of 147 teams in a national-level competition.',
    ],
    outcomes: [],
    tools: ['Google AI Studio', 'Instructional Storytelling', 'Scientific Essay Writing', 'AI Concept Design'],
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
    category: 'Leadership & Innovation',
    year: 'February 2024',
    role: 'Team Leader',
    title: 'PKM-PM “Petualangan Nusa” – Educational Game for Cultural Learning',
    subtitle: 'University-Level Selection Qualifier · Universitas Pendidikan Indonesia (Simbelmawa)',
    summary:
      'Development of an educational game concept centered on Indonesian cultural heritage, titled “Petualangan Nusa: Exploring Nusantara Culture Through Gaming,” as an innovative learning medium for elementary school students. The community engagement project passed the university-level selection at Universitas Pendidikan Indonesia and advanced to the Simbelmawa proposal submission stage.',
    roleTitle: 'Role: Team Leader',
    roleItems: [
      'Led the team in identifying learning challenges and assessing educational needs at the partner elementary school.',
      'Designed a gamified educational game concept integrating the exploration of Indonesian cultural heritage.',
      'Coordinated data collection and concept development to support the preparation of the project proposal.',
      'Led team collaboration and managed project development stages, resulting in successful selection at the university level.',
    ],
    outcomes: [],
    tools: ['Needs Assessment', 'Gamification Design', 'Project Leadership', 'Proposal Development (Simbelmawa)'],
    photos: [
      `${import.meta.env.BASE_URL}images/karya/pkm-1.jpg`,
      `${import.meta.env.BASE_URL}images/karya/pkm-2.jpg`,
      `${import.meta.env.BASE_URL}images/karya/pkm-3.jpg`,
      `${import.meta.env.BASE_URL}images/karya/pkm-4.jpg`,
    ],
  },
];

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bimba-kidava',
    slotKey: 'exp_bimba',
    kind: 'work',
    organization: 'Bimba Kidava Indonesia',
    role: 'Freelance Private Tutor',
    period: 'August 2026 – November 2026',
    location: 'Bandung Regency, West Java',
    impactMetric: 'Montessori-Based Personalized Learning',
    highlights: [
      "Delivered personalized tutoring for preschool and elementary school students, covering English, foundational literacy and numeracy (reading, writing, and mathematics), and Qur'an learning.",
      "Applied Montessori-based approaches and adapted instructional methods to each child's learning pace, needs, and developmental profile.",
      'Designed and developed customized learning materials and instructional media to support engaging, interactive, and developmentally appropriate learning experiences.',
      "Supported the development of children's foundational literacy and numeracy skills through individualized instruction and learning activities.",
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
    role: 'Pre-Service Teacher — Teaching Practicum Program (P3K UPI)',
    period: 'February 2025 – June 2025',
    location: 'Bandung Regency, West Java',
    impactMetric: '3 Classes (~120 Students) · OSN & FLS2N Winners',
    highlights: [
      'Planned and delivered classroom instruction across 3 classes (~120 students), including developing lesson plans, learning modules, and adaptive instructional media.',
      'Coached students to advance to the district-level National Science Olympiad (OSN) and win awards across several National Student Art Festival & Competition (FLS2N) branches.',
      'Reorganized and revitalized the school library to make it structured and actively utilized as a student literacy hub.',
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
    organization: 'SMP Taruna Bakti – Dikara Creative',
    role: 'Ramadan Program Mentor',
    period: 'February 2025 – June 2025',
    location: 'Bandung City, West Java',
    impactMetric: '',
    projectOverview:
      'An intensive Ramadan mentoring program for approximately 105 female junior high school students from grades 7, 8, and 9, organized into three mentoring groups. The program focused on strengthening Islamic knowledge through interactive learning and guidance.',
    highlights: [
      'Facilitated mentoring sessions for approximately 105 junior high school students across three grade levels and three groups.',
      "Guided students in Qur'an recitation, Arabic pronunciation (Makharijul Huruf), Tajweed, Islamic history, Fiqh, and Islamic values and character education through interactive learning approaches.",
      'Encouraged student participation, confidence, and understanding through mentoring and engaging group discussions.',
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
    organization: 'Tutorial PAI – UPI Cibiru Campus',
    role: 'Head of Cadre Development Department',
    period: '2024 – 2025',
    location: 'UPI Cibiru Campus',
    impactMetric: '',
    projectOverview:
      "A structured cadre development program designed to strengthen members' leadership, character, and organizational capabilities through systematic and continuous training and development initiatives.",
    highlights: [
      'Led the planning and implementation of structured, progressive, and sustainable cadre development programs.',
      'Designed training curricula covering leadership development, character building, and capacity development for new members and organizational committee members.',
      "Coordinated the department team in managing development programs and ensuring that activities aligned with members' competency development objectives.",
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
    organization: 'LDK UKDM UPI Cibiru Campus',
    role: 'Staff Member, Cadre Development Department – Best Staff Award (January 2025)',
    period: '2024 – 2025',
    location: 'UPI Cibiru Campus',
    impactMetric: '',
    highlights: [
      "Contributed to the planning and implementation of cadre development programs to strengthen organizational members' capabilities and competencies.",
      'Designed and implemented various member development programs, including Sekolah Mentor, Training of Muslim Revolution (TMR), Upgrading, Lembar Amalan, and Sharing Voice.',
      'Supported the coordination and execution of organizational development programs and received the Best Staff Award from the Cadre Development Department in January 2025.',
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
    role: 'Staff Member, Regular Tutor Development Division',
    period: '2023 – 2024',
    location: 'UPI Cibiru Campus',
    impactMetric: 'Program Guidelines, Database Management & Evaluation',
    highlights: [
      'Developed program handbooks and supported the planning of structured development programs for prospective mentors.',
      'Managed participant records, coordinated with external stakeholders, and handled administrative requirements for mentor development programs.',
      'Conducted program monitoring and evaluation (M&E) to ensure that development activities were implemented in line with established objectives.',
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
    organization: 'Gen Salima Community',
    role: 'Competition Division — Independence Day Celebration Volunteer',
    period: '2024',
    location: 'Insan Kamil Orphanage',
    impactMetric: '~40 Children Guided',
    highlights: [
      'Designed creative competition concepts and event flows for the Independence Day celebration (Semarak Kemerdekaan) attended by approximately 40 children from Insan Kamil Orphanage.',
      'Coordinated the preparation and execution of various competitions to ensure structured, interactive, and enjoyable activities.',
      'Created a participatory atmosphere so the children experienced a strong sense of togetherness and enthusiastically joined the competition series.',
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
    score: 'Score 913',
    credentialDetail:
      'Global competency certification in designing 21st-century learning experiences that integrate technology and collaboration.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/sertifikasi/mce.jpg`],
  },
  {
    id: 'ic3',
    slotKey: 'cert_ic3',
    name: 'IC3 Digital Literacy Certification',
    issuer: 'Certiport',
    year: '2024',
    score: 'Score 753',
    credentialDetail:
      'International standard validation of computer literacy, digital information management, application productivity, and online safety.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/sertifikasi/ic3.jpg`],
  },
  {
    id: 'ptesol',
    slotKey: 'cert_ptesol',
    name: 'PTESOL (Proficiency Test of English to Speakers of Other Languages)',
    issuer: 'UPI Language Center (Balai Bahasa UPI)',
    year: '2026',
    score: 'Score 470',
    credentialDetail:
      'Academic and professional English language proficiency certification from Universitas Pendidikan Indonesia Language Center.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/sertifikasi/ptesol.jpg`],
  },
];

export const CAPABILITY_PILLARS = [
  {
    title: 'Learning Design & L&D',
    items: [
      'Needs Analysis, Baseline Pre-Test & Skill Gap Mapping',
      'Curriculum, Program Framework & Syllabus Development',
      'Learning Modules, Participant Handbooks & Mentor Guidebooks',
      'Assessment Criteria, Rubrics & Remedial Evaluation',
      'Speaker Alignment (TOR), Mentoring & Program Coordination',
      'Learning Management System (LMS) Management',
    ],
  },
  {
    title: 'Research, Media & Digital Fluency',
    items: [
      'Design and Development (D&D) Research Methodology',
      'Articulate Storyline Interactive E-Learning',
      'Canva for Design (Branding, Video & Presentation)',
      'Google AI Studio & AI for Educators',
      'Data Analysis Fundamentals & Microsoft Excel/Word',
      'Video Editing, Graphic Design & Scientific Documentation',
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
  'Learning Management System (LMS) Management': [
    { name: 'Learning Management System (LMS)', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-lms.svg` },
  ],
  'Canva for Design (Branding, Video & Presentation)': [
    { name: 'Canva', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-canva.svg` },
  ],
  'Google AI Studio & AI for Educators': [
    { name: 'Google AI Studio', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-google-ai-studio.svg` },
    { name: 'Microsoft Office & AI', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-microsoft-office.svg` },
  ],
  'Data Analysis Fundamentals & Microsoft Excel/Word': [
    { name: 'Microsoft Excel', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-microsoft-excel.svg` },
    { name: 'Microsoft Word', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-microsoft-word.svg` },
  ],
  'Video Editing, Graphic Design & Scientific Documentation': [
    { name: 'CapCut', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-capcut.svg` },
    { name: 'Canva', logoSrc: `${import.meta.env.BASE_URL}portfolio-media/logo-canva.svg` },
  ],
};

export const TRAININGS: TrainingItem[] = [
  {
    id: 'train-epd',
    slotKey: 'train_epd',
    title: 'Employee Performance and Development',
    provider: 'MySkill',
    year: '2026',
    category: 'L&D Methodology',
    detail:
      'Setting employee performance targets and evaluations, Skill Gap Analysis, People Development Plans, mentoring, coaching, and training program evaluation.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/epd.jpg`],
  },
  {
    id: 'train-canva',
    slotKey: 'train_canva',
    title: 'Canva for Design',
    provider: 'MySkill / Keahlian Saya',
    year: '2026',
    category: 'Media Design',
    detail:
      'Visual design mastery for branding, presentations, videos, whiteboards, documents, and audio-visual training materials.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/canva.jpg`],
  },
  {
    id: 'train-data-analysis',
    slotKey: 'train_data_analysis',
    title: 'Data Analysis Fundamentals',
    provider: 'MySkill',
    year: '2026',
    category: 'Data Analysis',
    detail:
      'Foundational data processing, interpretation, and visualization to support program evaluation and evidence-based decision-making.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/data-analysis.jpg`],
  },
  {
    id: 'train-ms-word',
    slotKey: 'train_ms_word',
    title: 'Microsoft Word',
    provider: 'MySkill',
    year: '2026',
    category: 'Document Administration',
    detail:
      'Structured document creation, professional formatting, automated citations/references, and industry-standard work reports.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/ms-word.jpg`],
  },
  {
    id: 'train-ms-excel',
    slotKey: 'train_ms_excel',
    title: 'Microsoft Excel Basic',
    provider: 'MySkill',
    year: '2026',
    category: 'Administration & Data Processing',
    detail:
      'Spreadsheet management, foundational formulas, logical functions, and structured, accurate reporting tables.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/ms-excel.jpg`],
  },
  {
    id: 'train-hp-leadership',
    slotKey: 'train_hp_leadership',
    title: 'Effective Leadership Training',
    provider: 'HP Foundation (HP LIFE)',
    year: '2026',
    category: 'Leadership',
    detail:
      'Ethical leadership strategies, effective team communication, and responsibility management to achieve shared goals.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/hp-leadership.jpg`],
  },
  {
    id: 'train-ms-21cld',
    slotKey: 'train_ms_21cld',
    title: '21st Century Learning Design',
    provider: 'Microsoft',
    year: '2026',
    category: 'Training · 21st Century Learning Design',
    detail:
      'Designing collaborative 21st-century learning experiences integrating knowledge construction, real-world problem solving, skilled communication, and ICT integration.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/ms-21cld.jpg`],
  },
  {
    id: 'train-plan-ai',
    slotKey: 'train_plan_ai',
    title: 'Innovating with AI',
    provider: 'Plan Indonesia',
    year: '2026',
    category: 'Information & Communication Technology Sub-Vocational Track',
    detail:
      'Leveraging artificial intelligence for learning innovation and work productivity in the Information and Communication Technology track.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/plan-ai.jpg`],
  },
  {
    id: 'train-toefl',
    slotKey: 'train_toefl',
    title: 'Short Course TOEFL Preparation',
    provider: 'UPI Language Center (Balai Bahasa UPI)',
    year: '2026',
    category: 'English Language',
    detail: 'Strengthening reading comprehension, academic structure, and professional English communication.',
    certificateSlots: 2,
    certificatePhotos: [
      `${import.meta.env.BASE_URL}images/pelatihan/toefl-1.jpg`,
      `${import.meta.env.BASE_URL}images/pelatihan/toefl-2.jpg`,
    ],
  },
  {
    id: 'train-ms-ai',
    slotKey: 'train_ms_ai',
    title: 'Artificial Intelligence for Educators & Microsoft Elevate AI',
    provider: 'Microsoft',
    year: '2026',
    category: 'AI & 21st Century Pedagogy',
    detail:
      'Ethical and effective use of artificial intelligence to design 21st-century learning and enhance instructional material productivity.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/ms-ai.jpg`],
  },
  {
    id: 'train-hp-website',
    slotKey: 'train_hp_website',
    title: 'Effective Business Websites',
    provider: 'HP Foundation (HP LIFE)',
    year: '2026',
    category: 'Digital & Communication',
    detail:
      'Designing content structure, user experience, and performance indicators to build communicative and effective websites.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/hp-website.jpg`],
  },
  {
    id: 'train-jida-cyber',
    slotKey: 'train_jida_cyber',
    title: 'Jabar Istimewa Digital Academy 2025 – Computer Network and Cybersecurity',
    provider: 'Jabar Istimewa Digital Academy',
    year: '2025',
    category: 'Information & Communication Technology Sub-Vocational Track',
    detail:
      'Strengthening competencies in computer networks and cybersecurity within the Information and Communication Technology track.',
    certificatePhotos: [`${import.meta.env.BASE_URL}images/pelatihan/jida-cyber.jpg`],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-pkm-pm',
    title: 'PKM-PM (Student Creativity Program – Community Service) University-Level Selection Qualifier',
    organizer: 'Universitas Pendidikan Indonesia, Cibiru Campus',
    year: '2024',
  },
  {
    id: 'ach-tashdiq',
    title: 'Scientific Journal Publication',
    organizer: 'Tashdiq: Jurnal Kajian Agama dan Dakwah',
    year: '2024',
  },
  {
    id: 'ach-staff-terbaik',
    title: 'Best Cadre Development Department Staff Award',
    organizer: 'LDK UKDM UPI Cibiru Campus',
    year: '2025',
  },
  {
    id: 'ach-edudaytrich',
    title: '16th Place in Essay Competition — Edudaytrich 2026',
    organizer: 'Department of Academics & Achievement, BEM SV IPB University',
    year: '2026',
  },
];
