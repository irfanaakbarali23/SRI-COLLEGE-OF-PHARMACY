import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import type {
  AdmissionEnquiry,
  ContactEnquiry,
  EnquiryStatus,
  EventItem,
  GalleryImageItem,
  InstitutionRecord,
} from '../shared/types.ts';

interface DatabaseSchema {
  admission_enquiries: AdmissionEnquiry[];
  contact_enquiries: ContactEnquiry[];
  events: EventItem[];
  gallery_images: GalleryImageItem[];
  institution_info: InstitutionRecord[];
  admin_config: {
    passwordHash: string | null;
    updatedAt: string | null;
  };
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'sri_database.json');

const SEED_INSTITUTIONS: InstitutionRecord[] = [
  {
    slug: 'pharmacy',
    order: 1,
    name: 'S.R.I. College of Pharmacy',
    tagline: 'Pharmaceutical Sciences, Laboratory Practice & Healthcare Education',
    description:
      'S.R.I. College of Pharmacy is dedicated to providing pharmacy education, pharmaceutical knowledge, practical training, and professional development to students interested in the healthcare and pharmaceutical industry.',
    affiliationOrBoardNote:
      'Affiliated University: The Tamil Nadu Dr. M.G.R. Medical University, Chennai (Location reference provided: Maduravoyal, Chennai). Exact official affiliation wording and status to be confirmed from the institution affiliation certificate before publication.',
    programsSummary: 'B.Pharm (4 Years Regular | 3 Years Lateral Entry) & D.Pharm',
    updatedAt: '2026-01-15T00:00:00.000Z',
  },
  {
    slug: 'polytechnic',
    order: 2,
    name: 'S.R.I. College of Polytechnic',
    tagline: 'Technical Education, Engineering Practice & Practical Workshop Training',
    description:
      'S.R.I. College of Polytechnic aims to provide technical education and practical engineering knowledge to students through diploma-level technical programs.',
    affiliationOrBoardNote:
      'Diploma program duration, eligibility, intake, and statutory approval details to be confirmed from official institutional records.',
    programsSummary: 'Electrical, Mechanical, Civil, Computer Science & Electronics Departments',
    updatedAt: '2026-01-15T00:00:00.000Z',
  },
  {
    slug: 'school',
    order: 3,
    name: 'S.R.I. - International Matric Higher Secondary School',
    tagline: 'Supportive School Environment, Discipline & Overall Student Growth',
    description:
      'S.R.I. - International Matric Higher Secondary School is part of the educational institutions managed by Vandavasi Sambuvarayar Educational Trust. The school aims to provide students with a supportive educational environment, academic development, knowledge, discipline, and opportunities for overall growth.',
    affiliationOrBoardNote:
      'Class availability, curriculum specifications, board recognition, and fee structure details are maintained and confirmed directly by the school administration.',
    programsSummary: 'School Education, Co-curricular Activities, Cultural Programs & Sports',
    updatedAt: '2026-01-15T00:00:00.000Z',
  },
];

const SEED_EVENTS: EventItem[] = [
  {
    id: 'evt-pharmacy-orientation',
    title: 'Pharmaceutical Sciences Orientation & Laboratory Safety Briefing',
    category: 'Pharmacy Events',
    institution: 'S.R.I. College of Pharmacy',
    eventDate: '2026-08-18',
    description:
      'Introductory orientation on pharmaceutical laboratory standards, chemical safety practices, and academic expectations for incoming B.Pharm and D.Pharm students.',
    fullDetails:
      'S.R.I. College of Pharmacy conducts an academic orientation introducing students to pharmaceutical chemistry, pharmaceutics, laboratory instrumentation handling, and professional ethics under the guidance of department faculty.',
    imageUrl: '/src/assets/images/pharmacy_science_lab_1796707598297.jpg',
    isIllustrative: true,
    createdAt: '2026-01-20T09:00:00.000Z',
    updatedAt: '2026-01-20T09:00:00.000Z',
  },
  {
    id: 'evt-polytechnic-workshop',
    title: 'Polytechnic Technical Workshop on Industrial Electrical & Mechanical Systems',
    category: 'Technical Workshops',
    institution: 'S.R.I. College of Polytechnic',
    eventDate: '2026-09-12',
    description:
      'Hands-on practical session covering workshop machinery operations, electrical control panels, and applied engineering fundamentals across departments.',
    fullDetails:
      'Hosted for S.R.I. College of Polytechnic students across Electrical, Mechanical, Civil, Computer Science, and Electronics departments to strengthen practical laboratory skills and applied engineering understanding.',
    imageUrl: '/src/assets/images/polytechnic_workshop_lab_1796707599442.jpg',
    isIllustrative: true,
    createdAt: '2026-01-20T09:00:00.000Z',
    updatedAt: '2026-01-20T09:00:00.000Z',
  },
  {
    id: 'evt-school-academic-day',
    title: 'School Academic & Co-Curricular Enrichment Program',
    category: 'School Events',
    institution: 'S.R.I. - International Matric Higher Secondary School',
    eventDate: '2026-10-05',
    description:
      'Campus-wide academic showcase and student development activities encouraging discipline, teamwork, and creative expression.',
    fullDetails:
      'S.R.I. - International Matric Higher Secondary School organizes student-centered cultural, literary, and classroom activities to promote holistic learning and overall student development.',
    imageUrl: '/src/assets/images/international_school_classroom_1796707599662.jpg',
    isIllustrative: true,
    createdAt: '2026-01-20T09:00:00.000Z',
    updatedAt: '2026-01-20T09:00:00.000Z',
  },
  {
    id: 'evt-trust-seminar',
    title: 'Annual Educational Seminar & Community Welfare Outreach',
    category: 'Community Activities',
    institution: 'S.R.I. Educational Institutions',
    eventDate: '2026-11-14',
    description:
      'Academic seminar and community outreach reflecting the Vandavasi Sambuvarayar Educational Trust mission of accessible education and social upliftment.',
    fullDetails:
      'An institutional gathering bringing together pharmacy, polytechnic, and school communities at the Birudhur, Vandavasi campus to advance scientific awareness, educational assistance, and community welfare.',
    imageUrl: '/assets/aistudio/image_9ea5a1ea.png',
    isIllustrative: false,
    createdAt: '2026-01-20T09:00:00.000Z',
    updatedAt: '2026-01-20T09:00:00.000Z',
  },
];

const SEED_GALLERY: GalleryImageItem[] = [
  {
    id: 'gal-campus-gate',
    title: 'S.R.I. Main Campus Entrance Gate',
    category: 'Campus',
    caption: 'Main entrance arch at No. 321/15, Melmaruvathur Road, Birudhur, Vandavasi – 604 408.',
    imageUrl: '/assets/aistudio/image_16f2b0b6.png',
    isIllustrative: false,
    createdAt: '2026-01-16T00:00:00.000Z',
  },
  {
    id: 'gal-pharmacy-building',
    title: 'S.R.I. College of Pharmacy Entrance',
    category: 'Pharmacy College',
    caption: 'S.R.I. College of Pharmacy (D.Pharm | B.Pharm) building entrance in Birudhur, Vandavasi.',
    imageUrl: '/assets/aistudio/image_381639a4.png',
    isIllustrative: false,
    createdAt: '2026-01-16T00:00:00.000Z',
  },
  {
    id: 'gal-academic-block-bus',
    title: 'Campus Academic Building & College Bus',
    category: 'Polytechnic College',
    caption: 'Three-storey academic block, shaded campus grounds, and S.R.I. college bus transport.',
    imageUrl: '/assets/aistudio/image_49a38d11.png',
    isIllustrative: false,
    createdAt: '2026-01-16T00:00:00.000Z',
  },
  {
    id: 'gal-academic-wing',
    title: 'Three-Storey Institutional Wing & Grounds',
    category: 'International Matric School',
    caption: 'Multi-storey classroom wing surrounded by campus trees and landscaped garden.',
    imageUrl: '/assets/aistudio/image_4788ca23.png',
    isIllustrative: false,
    createdAt: '2026-01-16T00:00:00.000Z',
  },
  {
    id: 'gal-campus-pavilion',
    title: 'Campus Prayer Pavilion & Courtyard',
    category: 'Campus',
    caption: 'Domed campus shrine and courtyard at S.R.I. Educational Institutions, Vandavasi.',
    imageUrl: '/assets/aistudio/image_9ea5a1ea.png',
    isIllustrative: false,
    createdAt: '2026-01-16T00:00:00.000Z',
  },
  {
    id: 'gal-pharmacy-lab',
    title: 'Pharmaceutical Sciences Laboratory (Illustrative)',
    category: 'Laboratories',
    caption: 'Illustrative pharmaceutical laboratory setup for B.Pharm and D.Pharm practical learning.',
    imageUrl: '/src/assets/images/pharmacy_science_lab_1796707598297.jpg',
    isIllustrative: true,
    createdAt: '2026-01-15T00:00:00.000Z',
  },
  {
    id: 'gal-polytechnic-workshop',
    title: 'Polytechnic Engineering Workshop (Illustrative)',
    category: 'Laboratories',
    caption: 'Illustrative electrical and mechanical workshop environment for practical technical training.',
    imageUrl: '/src/assets/images/polytechnic_workshop_lab_1796707599442.jpg',
    isIllustrative: true,
    createdAt: '2026-01-15T00:00:00.000Z',
  },
  {
    id: 'gal-computer-electronics',
    title: 'Computer Science & Electronics Laboratory (Illustrative)',
    category: 'Laboratories',
    caption: 'Illustrative computing workstations and electronics circuit prototyping benches.',
    imageUrl: '/src/assets/images/computer_electronics_lab_1796707600275.jpg',
    isIllustrative: true,
    createdAt: '2026-01-15T00:00:00.000Z',
  },
  {
    id: 'gal-school-classroom',
    title: 'School Classroom Environment (Illustrative)',
    category: 'Classrooms',
    caption: 'Illustrative classroom setting supporting academic development and student focus.',
    imageUrl: '/src/assets/images/international_school_classroom_1796707599662.jpg',
    isIllustrative: true,
    createdAt: '2026-01-15T00:00:00.000Z',
  },
  {
    id: 'gal-academic-library',
    title: 'Academic Library & Reading Hall (Illustrative)',
    category: 'Events',
    caption: 'Illustrative study hall and academic reference library environment.',
    imageUrl: '/src/assets/images/campus_library_auditorium_1796707599239.jpg',
    isIllustrative: true,
    createdAt: '2026-01-15T00:00:00.000Z',
  },
];

let writeQueue = Promise.resolve();

async function ensureDbFile(): Promise<DatabaseSchema> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
    let gallery =
      parsed.gallery_images && parsed.gallery_images.length > 0 ? parsed.gallery_images : SEED_GALLERY;
    let events = parsed.events && parsed.events.length > 0 ? parsed.events : SEED_EVENTS;

    // Upgrade any legacy generated campus placeholder URLs to real institutional campus infrastructure photos
    const hadLegacyHero =
      gallery.some((g) => g.imageUrl.includes('hero_sri_campus')) ||
      events.some((e) => e.imageUrl.includes('hero_sri_campus'));

    if (hadLegacyHero) {
      gallery = [
        ...SEED_GALLERY.slice(0, 5),
        ...gallery.filter(
          (g) =>
            !g.imageUrl.includes('hero_sri_campus') &&
            !SEED_GALLERY.slice(0, 5).some((s) => s.id === g.id)
        ),
      ];
      events = events.map((ev) =>
        ev.imageUrl.includes('hero_sri_campus') || ev.id === 'evt-trust-seminar'
          ? { ...ev, imageUrl: '/assets/aistudio/image_9ea5a1ea.png', isIllustrative: false }
          : ev
      );
    }

    const db: DatabaseSchema = {
      admission_enquiries: parsed.admission_enquiries ?? [],
      contact_enquiries: parsed.contact_enquiries ?? [],
      events,
      gallery_images: gallery,
      institution_info:
        parsed.institution_info && parsed.institution_info.length > 0
          ? parsed.institution_info
          : SEED_INSTITUTIONS,
      admin_config: parsed.admin_config ?? { passwordHash: null, updatedAt: null },
    };

    if (hadLegacyHero) {
      await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
    }
    return db;
  } catch {
    const initial: DatabaseSchema = {
      admission_enquiries: [],
      contact_enquiries: [],
      events: SEED_EVENTS,
      gallery_images: SEED_GALLERY,
      institution_info: SEED_INSTITUTIONS,
      admin_config: { passwordHash: null, updatedAt: null },
    };
    await fs.writeFile(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
}

async function withDbWrite<T>(mutator: (db: DatabaseSchema) => T | Promise<T>): Promise<T> {
  let result!: T;
  const run = async () => {
    const db = await ensureDbFile();
    result = await mutator(db);
    const tmpFile = `${DB_FILE}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(db, null, 2), 'utf8');
    await fs.rename(tmpFile, DB_FILE);
  };
  writeQueue = writeQueue.then(run, run);
  await writeQueue;
  return result;
}

export const dbStore = {
  async getPublicInstitutions(): Promise<InstitutionRecord[]> {
    const db = await ensureDbFile();
    return [...db.institution_info].sort((a, b) => a.order - b.order);
  },

  async updateInstitution(
    slug: 'pharmacy' | 'polytechnic' | 'school',
    updates: Partial<Pick<InstitutionRecord, 'tagline' | 'description' | 'affiliationOrBoardNote' | 'programsSummary'>>
  ): Promise<InstitutionRecord | null> {
    return withDbWrite((db) => {
      const idx = db.institution_info.findIndex((item) => item.slug === slug);
      if (idx === -1) return null;
      db.institution_info[idx] = {
        ...db.institution_info[idx],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      return db.institution_info[idx];
    });
  },

  async getEvents(): Promise<EventItem[]> {
    const db = await ensureDbFile();
    return [...db.events].sort((a, b) => b.eventDate.localeCompare(a.eventDate));
  },

  async createEvent(
    input: Omit<EventItem, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<EventItem> {
    return withDbWrite((db) => {
      const now = new Date().toISOString();
      const created: EventItem = {
        ...input,
        id: `evt-${crypto.randomUUID().slice(0, 8)}`,
        createdAt: now,
        updatedAt: now,
      };
      db.events.unshift(created);
      return created;
    });
  },

  async updateEvent(
    id: string,
    updates: Partial<Omit<EventItem, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<EventItem | null> {
    return withDbWrite((db) => {
      const idx = db.events.findIndex((e) => e.id === id);
      if (idx === -1) return null;
      db.events[idx] = {
        ...db.events[idx],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      return db.events[idx];
    });
  },

  async deleteEvent(id: string): Promise<boolean> {
    return withDbWrite((db) => {
      const before = db.events.length;
      db.events = db.events.filter((e) => e.id !== id);
      return db.events.length < before;
    });
  },

  async getGallery(): Promise<GalleryImageItem[]> {
    const db = await ensureDbFile();
    return [...db.gallery_images].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  async createGalleryImage(
    input: Omit<GalleryImageItem, 'id' | 'createdAt'>
  ): Promise<GalleryImageItem> {
    return withDbWrite((db) => {
      const created: GalleryImageItem = {
        ...input,
        id: `gal-${crypto.randomUUID().slice(0, 8)}`,
        createdAt: new Date().toISOString(),
      };
      db.gallery_images.unshift(created);
      return created;
    });
  },

  async deleteGalleryImage(id: string): Promise<boolean> {
    return withDbWrite((db) => {
      const before = db.gallery_images.length;
      db.gallery_images = db.gallery_images.filter((g) => g.id !== id);
      return db.gallery_images.length < before;
    });
  },

  async createAdmissionEnquiry(
    input: Omit<AdmissionEnquiry, 'id' | 'status' | 'createdAt'>
  ): Promise<AdmissionEnquiry> {
    return withDbWrite((db) => {
      const created: AdmissionEnquiry = {
        ...input,
        id: `ADM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        status: 'New',
        createdAt: new Date().toISOString(),
      };
      db.admission_enquiries.unshift(created);
      return created;
    });
  },

  async getAdmissionEnquiries(): Promise<AdmissionEnquiry[]> {
    const db = await ensureDbFile();
    return db.admission_enquiries;
  },

  async updateAdmissionStatus(id: string, status: EnquiryStatus): Promise<AdmissionEnquiry | null> {
    return withDbWrite((db) => {
      const idx = db.admission_enquiries.findIndex((e) => e.id === id);
      if (idx === -1) return null;
      db.admission_enquiries[idx].status = status;
      return db.admission_enquiries[idx];
    });
  },

  async deleteAdmissionEnquiry(id: string): Promise<boolean> {
    return withDbWrite((db) => {
      const before = db.admission_enquiries.length;
      db.admission_enquiries = db.admission_enquiries.filter((e) => e.id !== id);
      return db.admission_enquiries.length < before;
    });
  },

  async createContactEnquiry(
    input: Omit<ContactEnquiry, 'id' | 'status' | 'createdAt'>
  ): Promise<ContactEnquiry> {
    return withDbWrite((db) => {
      const created: ContactEnquiry = {
        ...input,
        id: `CNT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        status: 'New',
        createdAt: new Date().toISOString(),
      };
      db.contact_enquiries.unshift(created);
      return created;
    });
  },

  async getContactEnquiries(): Promise<ContactEnquiry[]> {
    const db = await ensureDbFile();
    return db.contact_enquiries;
  },

  async updateContactStatus(id: string, status: EnquiryStatus): Promise<ContactEnquiry | null> {
    return withDbWrite((db) => {
      const idx = db.contact_enquiries.findIndex((e) => e.id === id);
      if (idx === -1) return null;
      db.contact_enquiries[idx].status = status;
      return db.contact_enquiries[idx];
    });
  },

  async getAdminConfig() {
    const db = await ensureDbFile();
    return db.admin_config;
  },

  async setAdminPasswordHash(passwordHash: string): Promise<boolean> {
    return withDbWrite((db) => {
      if (db.admin_config.passwordHash) {
        return false;
      }
      db.admin_config = {
        passwordHash,
        updatedAt: new Date().toISOString(),
      };
      return true;
    });
  },
};
