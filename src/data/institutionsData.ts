export const LOGOS = {
  polytechnicAndSchool: '/assets/aistudio/image_bd4dc9a1.png',
  pharmacy: '/assets/aistudio/image_7e9e4b9e.png',
} as const;

export const IMAGES = {
  pharmacyEntrance: '/assets/aistudio/image_381639a4.png',
  campusMainGate: '/assets/aistudio/image_16f2b0b6.png',
  academicBlockAndBus: '/assets/aistudio/image_49a38d11.png',
  academicBuildingGrounds: '/assets/aistudio/image_4788ca23.png',
  campusPavilion: '/assets/aistudio/image_9ea5a1ea.png',
  pharmacyLab: '/src/assets/images/pharmacy_science_lab_1796707598297.jpg',
  polytechnicWorkshop: '/src/assets/images/polytechnic_workshop_lab_1796707599442.jpg',
  schoolClassroom: '/src/assets/images/international_school_classroom_1796707599662.jpg',
  computerElectronicsLab: '/src/assets/images/computer_electronics_lab_1796707600275.jpg',
  libraryAuditorium: '/src/assets/images/campus_library_auditorium_1796707599239.jpg',
} as const;

export const CAMPUS_INFRASTRUCTURE_GALLERY = [
  {
    src: IMAGES.campusMainGate,
    title: 'S.R.I. Main Campus Entrance Arch & College Transport',
    caption: 'Main entrance gate on Melmaruvathur Road, Birudhur, Vandavasi – 604 408.',
  },
  {
    src: IMAGES.pharmacyEntrance,
    title: 'S.R.I. College of Pharmacy Academic Block',
    caption: 'D.Pharm & B.Pharm building entrance at Birudhur, Vandavasi.',
  },
  {
    src: IMAGES.academicBlockAndBus,
    title: 'Three-Storey Academic Block & Campus Bus Facility',
    caption: 'Green tree-lined campus courtyard with academic block and college bus transport.',
  },
  {
    src: IMAGES.academicBuildingGrounds,
    title: 'Multi-Storey Institutional Building & Campus Lawns',
    caption: 'Spacious three-storey academic wing surrounded by landscaped greenery.',
  },
  {
    src: IMAGES.campusPavilion,
    title: 'Campus Prayer Pavilion & Courtyard',
    caption: 'Traditional domed pavilion situated at the heart of the S.R.I. campus grounds.',
  },
] as const;

export const CAMPUS_CONTACT = {
  brandName: 'S.R.I. EDUCATIONAL INSTITUTIONS',
  subtitle: 'Pharmacy | Polytechnic | International Matric Higher Secondary School',
  management: 'Vandavasi Sambuvarayar Educational Trust',
  established: '1998',
  addressLine1: 'No. 321/15, Melmaruvathur Road,',
  addressLine2: 'Birudhur, Vandavasi – 604 408,',
  addressLine3: 'Thiruvannamalai District, Tamil Nadu, South India.',
  fullAddress:
    'No. 321/15, Melmaruvathur Road, Birudhur, Vandavasi – 604 408, Thiruvannamalai District, Tamil Nadu, South India.',
  mobileDisplay: '+91 99 623 623 99',
  mobileHref: 'tel:+919962362399',
  whatsappHref:
    'https://wa.me/919962362399?text=Hello%20S.R.I.%20Educational%20Institutions%2C%20I%20would%20like%20to%20enquire%20about%20admissions.',
  emailPrimary: 'sricollegeofpharmacy@gmail.com',
  emailSecondary: 'sriinstitutions@yahoo.com',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=No.+321%2F15%2C+Melmaruvathur+Road%2C+Birudhur%2C+Vandavasi+604408%2C+Tamil+Nadu',
};

export interface TrustObjective {
  number: string;
  title: string;
  summary: string;
  details: string;
  iconKey:
    | 'book'
    | 'briefcase'
    | 'flask'
    | 'cpu'
    | 'heart'
    | 'building'
    | 'microscope'
    | 'award'
    | 'compass'
    | 'users';
}

export const TRUST_INFO = {
  name: 'VANDAVASI SAMBUVARAYAR EDUCATIONAL TRUST',
  established: 'Established in 1998',
  description:
    'Vandavasi Sambuvarayar Educational and Charitable Trust was established in the year 1998 with the objective of promoting general, commercial, scientific, and technical education among poor and deserving students. The trust aims to develop educational institutions, encourage research, provide educational assistance, and contribute to the welfare and upliftment of society.',
  verificationNote:
    'Objective summaries below reflect the stated Trust aims. Verbatim legal clause wording from the original Trust Deed may be updated via institutional administration.',
  objectives: [
    {
      number: '01',
      title: 'Promotion of General Education',
      summary: 'Expanding foundational and higher general education across Vandavasi and surrounding communities.',
      details:
        'Establishing and nurturing accessible learning pathways so students from rural and semi-urban backgrounds receive strong academic foundations.',
      iconKey: 'book',
    },
    {
      number: '02',
      title: 'Commercial & Career Education',
      summary: 'Supporting commercial literacy and career-oriented knowledge for socio-economic mobility.',
      details:
        'Equipping learners with practical commercial awareness, organizational skills, and readiness for contemporary professional workplaces.',
      iconKey: 'briefcase',
    },
    {
      number: '03',
      title: 'Advancement of Scientific Education',
      summary: 'Fostering pharmaceutical and scientific education backed by structured laboratory practice.',
      details:
        'Encouraging scientific inquiry, analytical discipline, and healthcare knowledge through dedicated college-level pharmaceutical instruction.',
      iconKey: 'flask',
    },
    {
      number: '04',
      title: 'Technical & Engineering Skill Development',
      summary: 'Delivering diploma-level engineering and technical instruction across core disciplines.',
      details:
        'Providing hands-on workshop exposure and practical technical training in electrical, mechanical, civil, computer science, and electronics fields.',
      iconKey: 'cpu',
    },
    {
      number: '05',
      title: 'Support for Poor & Deserving Students',
      summary: 'Removing barriers to education for economically disadvantaged and deserving learners.',
      details:
        'Extending educational opportunities, guidance, and supportive access to students regardless of socio-economic background.',
      iconKey: 'heart',
    },
    {
      number: '06',
      title: 'Development of Educational Institutions',
      summary: 'Building and sustaining unified campuses for school, technical, and pharmacy education.',
      details:
        'Operating S.R.I. College of Pharmacy, S.R.I. College of Polytechnic, and S.R.I. - International Matric Higher Secondary School on a shared campus in Birudhur, Vandavasi.',
      iconKey: 'building',
    },
    {
      number: '07',
      title: 'Encouragement of Research & Innovation',
      summary: 'Cultivating curiosity, scientific investigation, and applied technical problem-solving.',
      details:
        'Motivating students and faculty to engage in structured laboratory study, project work, and constructive technical exploration.',
      iconKey: 'microscope',
    },
    {
      number: '08',
      title: 'Educational Assistance & Student Welfare',
      summary: 'Providing academic guidance, mentorship, and student-focused learning support.',
      details:
        'Supporting students throughout their academic journey with structured classrooms, library resources, and attentive faculty support.',
      iconKey: 'award',
    },
    {
      number: '09',
      title: 'Ethical & Responsible Character Building',
      summary: 'Instilling discipline, integrity, and social responsibility alongside academic learning.',
      details:
        'Nurturing knowledgeable, ethical, and responsible individuals prepared to serve healthcare, engineering, and local society.',
      iconKey: 'compass',
    },
    {
      number: '10',
      title: 'Social Welfare & Community Upliftment',
      summary: 'Contributing positively to the broader educational and social progress of the region.',
      details:
        'Organizing educational awareness, healthcare consciousness, and community development activities for the upliftment of Vandavasi and Thiruvannamalai District.',
      iconKey: 'users',
    },
  ] as TrustObjective[],
};

export const VISION_MISSION = {
  vision:
    'To provide quality education and develop knowledgeable, skilled, ethical, and responsible individuals who contribute positively to society.',
  mission: [
    'To promote accessible education.',
    'To encourage scientific and technical learning.',
    'To develop professional skills.',
    'To support student growth.',
    'To encourage research and innovation.',
    'To contribute to educational and social development.',
  ],
};

export interface InstitutionHighlight {
  order: 1 | 2 | 3;
  slug: 'pharmacy' | 'polytechnic' | 'school';
  route: '/pharmacy' | '/polytechnic' | '/school';
  name: string;
  shortName: string;
  description: string;
  highlights: string[];
  logo: string;
  logoAlt: string;
  image: string;
  imageAlt: string;
  accentColor: string;
}

export const INSTITUTIONS_ORDER: InstitutionHighlight[] = [
  {
    order: 1,
    slug: 'pharmacy',
    route: '/pharmacy',
    name: 'S.R.I. College of Pharmacy',
    shortName: 'College of Pharmacy',
    description:
      'S.R.I. College of Pharmacy is dedicated to providing pharmacy education, pharmaceutical knowledge, practical training, and professional development to students interested in the healthcare and pharmaceutical industry.',
    highlights: [
      'Pharmacy education',
      'Pharmaceutical sciences',
      'Practical laboratory learning',
      'Professional development',
      'Healthcare awareness',
    ],
    logo: LOGOS.pharmacy,
    logoAlt: 'S.R.I. College of Pharmacy Official Logo',
    image: IMAGES.pharmacyEntrance,
    imageAlt: 'S.R.I. College of Pharmacy building entrance in Birudhur, Vandavasi',
    accentColor: '#16845B',
  },
  {
    order: 2,
    slug: 'polytechnic',
    route: '/polytechnic',
    name: 'S.R.I. College of Polytechnic',
    shortName: 'College of Polytechnic',
    description:
      'S.R.I. College of Polytechnic aims to provide technical education and practical engineering knowledge to students through diploma-level technical programs.',
    highlights: [
      'Engineering education',
      'Technical knowledge',
      'Practical training',
      'Laboratory learning',
      'Career development',
    ],
    logo: LOGOS.polytechnicAndSchool,
    logoAlt: 'S.R.I. College of Polytechnic Official Logo',
    image: IMAGES.academicBlockAndBus,
    imageAlt: 'S.R.I. College of Polytechnic academic block and campus bus facility',
    accentColor: '#102B50',
  },
  {
    order: 3,
    slug: 'school',
    route: '/school',
    name: 'S.R.I. - International Matric Higher Secondary School',
    shortName: 'International Matric School',
    description:
      'S.R.I. - International Matric Higher Secondary School is part of the educational institutions managed by Vandavasi Sambuvarayar Educational Trust. The school aims to provide students with a supportive educational environment, academic development, knowledge, discipline, and opportunities for overall growth.',
    highlights: [
      'School education',
      'Academic development',
      'Student activities',
      'Knowledge and discipline',
      'Overall student development',
    ],
    logo: LOGOS.polytechnicAndSchool,
    logoAlt: 'S.R.I. International Matric Higher Secondary School Official Logo',
    image: IMAGES.academicBuildingGrounds,
    imageAlt: 'S.R.I. International Matric Higher Secondary School campus building and grounds',
    accentColor: '#E5B54A',
  },
];

export interface PolytechnicDepartment {
  order: number;
  slug: 'electrical' | 'mechanical' | 'civil' | 'computer-science' | 'electronics';
  route:
    | '/polytechnic/electrical'
    | '/polytechnic/mechanical'
    | '/polytechnic/civil'
    | '/polytechnic/computer-science'
    | '/polytechnic/electronics';
  name: string;
  description: string;
  labInfo: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export const POLYTECHNIC_DEPARTMENTS: PolytechnicDepartment[] = [
  {
    order: 1,
    slug: 'electrical',
    route: '/polytechnic/electrical',
    name: 'Electrical Department',
    description:
      'Developing knowledge in electrical systems, electrical machines, power systems, and practical electrical applications.',
    labInfo:
      'Electrical Engineering Laboratory equipped for practical learning in circuits, electrical machines, and power system fundamentals.',
    focusAreas: [
      'Electrical systems & wiring fundamentals',
      'Electrical machines & transformers',
      'Power systems & protection concepts',
      'Practical electrical measurement & testing',
    ],
    image: IMAGES.polytechnicWorkshop,
    imageAlt: 'Illustrative electrical engineering laboratory and control panels',
  },
  {
    order: 2,
    slug: 'mechanical',
    route: '/polytechnic/mechanical',
    name: 'Mechanical Department',
    description:
      'Providing technical knowledge in mechanical systems, manufacturing, machine operations, and engineering applications.',
    labInfo:
      'Mechanical Workshop and Machinery Laboratory supporting hands-on training in manufacturing processes and machine operations.',
    focusAreas: [
      'Mechanical systems & engineering drawing',
      'Manufacturing processes & workshop practice',
      'Machine tool operations',
      'Applied mechanical engineering principles',
    ],
    image: IMAGES.polytechnicWorkshop,
    imageAlt: 'Illustrative mechanical workshop and precision machinery',
  },
  {
    order: 3,
    slug: 'civil',
    route: '/polytechnic/civil',
    name: 'Civil Department',
    description:
      'Introducing students to civil engineering principles, construction technology, structural concepts, and surveying.',
    labInfo:
      'Civil Engineering Laboratory dedicated to surveying instruments, construction technology models, and material fundamentals.',
    focusAreas: [
      'Civil engineering principles',
      'Construction technology & materials',
      'Structural concepts & drafting',
      'Land surveying & field measurements',
    ],
    image: IMAGES.academicBuildingGrounds,
    imageAlt: 'S.R.I. campus academic building structure and grounds',
  },
  {
    order: 4,
    slug: 'computer-science',
    route: '/polytechnic/computer-science',
    name: 'Computer Science Department',
    description:
      'Developing technical knowledge in computer systems, programming, software applications, and computing technologies.',
    labInfo:
      'Computer Laboratory equipped with workstations for programming practice, software applications, and computing skills.',
    focusAreas: [
      'Computer systems & hardware basics',
      'Programming logic & software applications',
      'Database & web technology fundamentals',
      'Practical computing laboratory exercises',
    ],
    image: IMAGES.computerElectronicsLab,
    imageAlt: 'Illustrative computer science engineering laboratory',
  },
  {
    order: 5,
    slug: 'electronics',
    route: '/polytechnic/electronics',
    name: 'Electronics Department',
    description:
      'Developing knowledge in electronic circuits, digital systems, electronic devices, and practical electronics.',
    labInfo:
      'Electronics Laboratory with circuit boards, digital trainers, and measurement instruments for practical electronics.',
    focusAreas: [
      'Analog & electronic circuits',
      'Digital systems & logic design',
      'Electronic devices & components',
      'Practical circuit assembly & testing',
    ],
    image: IMAGES.computerElectronicsLab,
    imageAlt: 'Illustrative electronics engineering laboratory and circuit boards',
  },
];

export const SCHOOL_FEATURES = [
  {
    title: 'Academic Education',
    description: 'Structured classroom instruction focused on clarity of fundamentals and steady academic progress.',
  },
  {
    title: 'Student Development',
    description: 'Guidance and mentorship designed to nurture confidence, curiosity, and disciplined study habits.',
  },
  {
    title: 'Co-curricular Activities',
    description: 'Engaging student activities beyond textbooks to broaden understanding and communication skills.',
  },
  {
    title: 'Cultural Activities',
    description: 'Creative stage, literary, and cultural programs encouraging artistic expression and heritage appreciation.',
  },
  {
    title: 'Sports and Games',
    description: 'Physical education and outdoor games promoting teamwork, fitness, and sportsmanship.',
  },
  {
    title: 'Learning Environment',
    description: 'A supportive, orderly campus environment within the Vandavasi Sambuvarayar Educational Trust.',
  },
  {
    title: 'School Events',
    description: 'Annual gatherings, academic observances, and student participation events across the academic year.',
  },
  {
    title: 'Student Achievements',
    description: 'Recognizing student effort across academics, co-curricular participation, and campus activities.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Educational Development',
    description: 'Consistent commitment to accessible schooling and higher learning since the Trust was established in 1998.',
  },
  {
    title: 'Technical Learning',
    description: 'Five core polytechnic engineering departments focused on applied skills and laboratory training.',
  },
  {
    title: 'Pharmacy Education',
    description: 'Dedicated B.Pharm and D.Pharm programs building foundational pharmaceutical and healthcare knowledge.',
  },
  {
    title: 'Student-Centred Learning',
    description: 'Supportive faculty guidance tailored to help students from diverse backgrounds succeed.',
  },
  {
    title: 'Practical Knowledge',
    description: 'Hands-on laboratory sessions, workshops, and practical demonstrations reinforcing classroom concepts.',
  },
  {
    title: 'Academic Support',
    description: 'Structured classrooms, library access, and mentorship across school, diploma, and degree levels.',
  },
  {
    title: 'Professional Development',
    description: 'Developing ethical conduct, discipline, and readiness for healthcare and technical careers.',
  },
  {
    title: 'Community Welfare',
    description: 'Guided by the charitable mission of Vandavasi Sambuvarayar Educational Trust to uplift society.',
  },
];

export const FAQS = [
  {
    question: 'Which institutions operate under S.R.I. Educational Institutions?',
    answer:
      'Three institutions operate on the Birudhur, Vandavasi campus under Vandavasi Sambuvarayar Educational Trust (Est. 1998): 1. S.R.I. College of Pharmacy, 2. S.R.I. College of Polytechnic, and 3. S.R.I. - International Matric Higher Secondary School.',
  },
  {
    question: 'What are the pharmacy courses and durations at S.R.I. College of Pharmacy?',
    answer:
      'S.R.I. College of Pharmacy offers Bachelor of Pharmacy (B.Pharm) with a regular duration of 4 years (and an eligible 3-year lateral-entry route for qualifying Diploma in Pharmacy students, subject to applicable university and admission regulations) and Diploma in Pharmacy (D.Pharm).',
  },
  {
    question: 'What is the eligibility for B.Pharm and D.Pharm admissions?',
    answer:
      'Students must have completed 12th Standard with Physics and Chemistry as required subjects, along with Mathematics or Biology as an additional qualifying subject, according to applicable admission rules. Qualifying D.Pharm holders may be eligible for 3-year lateral entry into B.Pharm subject to regulations.',
  },
  {
    question: 'Which departments are offered at S.R.I. College of Polytechnic?',
    answer:
      'S.R.I. College of Polytechnic features five departments: Electrical Department, Mechanical Department, Civil Department, Computer Science Department, and Electronics Department. Specific course duration, eligibility, and intake details can be confirmed directly with the admissions office.',
  },
  {
    question: 'How can parents enquire for S.R.I. - International Matric Higher Secondary School?',
    answer:
      'Parents can use the dedicated School Admission Enquiry form on the School page or select S.R.I. - International Matric Higher Secondary School on the Admissions page, or contact +91 99 623 623 99 directly.',
  },
  {
    question: 'Where is the campus located?',
    answer:
      'All three institutions share the campus at No. 321/15, Melmaruvathur Road, Birudhur, Vandavasi – 604 408, Thiruvannamalai District, Tamil Nadu, South India.',
  },
];
