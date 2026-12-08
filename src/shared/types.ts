export type InstitutionName =
  | 'S.R.I. College of Pharmacy'
  | 'S.R.I. College of Polytechnic'
  | 'S.R.I. - International Matric Higher Secondary School';

export type EnquiryStatus = 'New' | 'Under Review' | 'Contacted' | 'Completed';

export interface AdmissionEnquiry {
  id: string;
  sourceForm: 'common' | 'school';
  institution: InstitutionName;
  courseOrClass: string;
  studentName: string;
  parentName: string;
  mobile: string;
  email: string;
  previousQualification: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  institutionInterest: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export type EventCategory =
  | 'Pharmacy Events'
  | 'Polytechnic Events'
  | 'School Events'
  | 'Technical Workshops'
  | 'Seminars'
  | 'Cultural Programs'
  | 'Sports Activities'
  | 'Educational Competitions'
  | 'Community Activities';

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  institution: string;
  eventDate: string;
  description: string;
  fullDetails: string;
  imageUrl: string;
  isIllustrative: boolean;
  createdAt: string;
  updatedAt: string;
}

export type GalleryCategory =
  | 'Pharmacy College'
  | 'Polytechnic College'
  | 'International Matric School'
  | 'Laboratories'
  | 'Campus'
  | 'Classrooms'
  | 'Events'
  | 'Cultural Activities'
  | 'Sports';

export interface GalleryImageItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  imageUrl: string;
  isIllustrative: boolean;
  createdAt: string;
}

export interface InstitutionRecord {
  slug: 'pharmacy' | 'polytechnic' | 'school';
  order: 1 | 2 | 3;
  name: InstitutionName;
  tagline: string;
  description: string;
  affiliationOrBoardNote: string;
  programsSummary: string;
  updatedAt: string;
}

export type PageRoute =
  | '/'
  | '/about'
  | '/trust'
  | '/institutions'
  | '/pharmacy'
  | '/pharmacy/bpharm'
  | '/pharmacy/dpharm'
  | '/polytechnic'
  | '/polytechnic/electrical'
  | '/polytechnic/mechanical'
  | '/polytechnic/civil'
  | '/polytechnic/computer-science'
  | '/polytechnic/electronics'
  | '/school'
  | '/facilities'
  | '/admissions'
  | '/gallery'
  | '/events'
  | '/contact'
  | '/admin';
