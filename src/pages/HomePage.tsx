import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  FlaskConical,
  Wrench,
  GraduationCap,
  BookOpen,
  Users,
  HeartHandshake,
  Lightbulb,
  Compass,
  Award,
} from 'lucide-react';
import {
  CAMPUS_CONTACT,
  CAMPUS_INFRASTRUCTURE_GALLERY,
  FAQS,
  IMAGES,
  INSTITUTIONS_ORDER,
  LOGOS,
  POLYTECHNIC_DEPARTMENTS,
  TRUST_INFO,
  VISION_MISSION,
  WHY_CHOOSE_ITEMS,
} from '../data/institutionsData.ts';
import { ImageWithFallback } from '../components/ImageWithFallback.tsx';
import type { InstitutionName, PageRoute } from '../shared/types.ts';

interface HomePageProps {
  onNavigate: (route: PageRoute, preselectInstitution?: InstitutionName) => void;
}

const WHY_ICONS = [
  BookOpen,
  Wrench,
  FlaskConical,
  Users,
  Lightbulb,
  Compass,
  Award,
  HeartHandshake,
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* 1. Full-Width Hero Section */}
      <section className="relative bg-[#102B50] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.campusMainGate}
            alt="Main entrance gate of S.R.I. Educational Institutions in Birudhur, Vandavasi"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102B50]/95 via-[#102B50]/82 to-[#102B50]/60" />
        </div>

        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 pt-16 pb-24 lg:pt-24 lg:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-6"
          >
            <p className="text-xs sm:text-sm font-heading font-semibold tracking-widest uppercase text-[#E5B54A]">
              {CAMPUS_CONTACT.management} · Established {CAMPUS_CONTACT.established}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight text-white">
              WELCOME TO S.R.I. EDUCATIONAL INSTITUTIONS
            </h1>

            <p className="font-heading text-lg sm:text-xl font-medium text-[#F2F7FC]">
              “Empowering Education, Inspiring Innovation, Building Successful Futures.”
            </p>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Managed by Vandavasi Sambuvarayar Educational Trust, S.R.I. Educational Institutions
              are committed to providing educational opportunities and supporting the academic and
              professional development of students.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/institutions')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#E5B54A] text-[#102B50] font-heading font-semibold text-sm hover:bg-[#d8a73a] transition-colors whitespace-nowrap"
              >
                <span>Explore Our Institutions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#16845B] text-white font-heading font-semibold text-sm hover:bg-[#126c4b] transition-colors whitespace-nowrap"
              >
                <span>Admission Enquiry</span>
              </button>
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-200">
              <span>Birudhur, Vandavasi – 604 408, Tamil Nadu</span>
              <span aria-hidden="true">·</span>
              <span>Pharmacy · Polytechnic · International Matric School</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Three Prominent Institution Cards (Exact Order: 1. Pharmacy, 2. Polytechnic, 3. School) */}
      <section className="bg-[#F2F7FC] py-12 border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 -mt-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSTITUTIONS_ORDER.map((inst) => (
              <div
                key={inst.slug}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="h-52 bg-slate-100 relative">
                  <ImageWithFallback src={inst.image} alt={inst.imageAlt} />
                  <div className="absolute top-3 left-3 w-12 h-12 rounded-lg bg-white/95 shadow-md p-1 flex items-center justify-center border border-slate-200">
                    <img
                      src={inst.logo}
                      alt={inst.logoAlt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-heading font-semibold uppercase tracking-wider text-[#16845B]">
                      0{inst.order}. Institution
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#102B50]">{inst.name}</h2>
                    <p className="text-sm text-[#333333]/85 leading-relaxed line-clamp-3">
                      {inst.description}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onNavigate(inst.route)}
                      className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-[#102B50] hover:text-[#16845B] transition-colors"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/admissions', inst.name as InstitutionName)}
                      className="text-xs font-semibold text-[#16845B] hover:underline"
                    >
                      Admission Enquiry
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Our Management — Vandavasi Sambuvarayar Educational Trust */}
      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                About Our Management · {TRUST_INFO.established}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#102B50]">
                {TRUST_INFO.name}
              </h2>
              <p className="text-base text-[#333333] leading-relaxed">{TRUST_INFO.description}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/trust')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#102B50] text-white text-sm font-heading font-semibold hover:bg-[#193d70] transition-colors"
                >
                  <span>View Ten Trust Objectives</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-slate-300 text-[#102B50] text-sm font-heading font-semibold hover:bg-[#F2F7FC] transition-colors"
                >
                  <span>Vision &amp; Mission</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F2F7FC] rounded-xl border border-slate-200 p-7 space-y-5">
              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#16845B] mb-2">
                  Our Vision
                </h3>
                <p className="font-display text-lg italic text-[#102B50] leading-relaxed">
                  “{VISION_MISSION.vision}”
                </p>
              </div>
              <div className="border-t border-slate-200 pt-4">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#102B50] mb-2">
                  Core Mission Pillars
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#333333]">
                  {VISION_MISSION.mission.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#16845B] font-bold" aria-hidden="true">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Institutions Detailed Order Showcase */}
      <section className="py-16 bg-[#F2F7FC] border-y border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
              Unified Campus · Vandavasi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#102B50]">
              OUR INSTITUTIONS
            </h2>
            <p className="text-sm sm:text-base text-[#333333]/85">
              Operating on a unified educational campus at Birudhur, Vandavasi under Vandavasi
              Sambuvarayar Educational Trust.
            </p>
          </div>

          <div className="space-y-6">
            {/* Institution 1: Pharmacy */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 h-64 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={IMAGES.pharmacyEntrance}
                  alt="S.R.I. College of Pharmacy building entrance in Birudhur, Vandavasi"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={LOGOS.pharmacy}
                    alt="S.R.I. College of Pharmacy Official Logo"
                    className="w-11 h-11 object-contain rounded-full border border-slate-200 bg-white p-0.5 shrink-0"
                  />
                  <div className="text-xs font-heading font-semibold uppercase tracking-wider text-[#16845B]">
                    First Institution · Pharmaceutical Sciences
                  </div>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                  S.R.I. COLLEGE OF PHARMACY
                </h3>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  {INSTITUTIONS_ORDER[0].description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
                  {INSTITUTIONS_ORDER[0].highlights.map((h, i) => (
                    <span key={h}>
                      {i > 0 && <span className="mr-4 text-slate-300">·</span>}
                      {h}
                    </span>
                  ))}
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/pharmacy')}
                    className="px-4 py-2.5 rounded-md bg-[#102B50] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#193d70] transition-colors"
                  >
                    Explore Pharmacy College
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/pharmacy/bpharm')}
                    className="px-4 py-2.5 rounded-md border border-[#16845B] text-[#16845B] text-xs sm:text-sm font-heading font-semibold hover:bg-[#16845B]/10 transition-colors"
                  >
                    View Pharmacy Courses
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/admissions', 'S.R.I. College of Pharmacy')}
                    className="px-4 py-2.5 rounded-md bg-[#16845B] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#126c4b] transition-colors"
                  >
                    Apply for Admission
                  </button>
                </div>
              </div>
            </div>

            {/* Institution 2: Polytechnic */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 h-64 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={IMAGES.academicBlockAndBus}
                  alt="S.R.I. College of Polytechnic academic block and college transport"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={LOGOS.polytechnicAndSchool}
                    alt="S.R.I. College of Polytechnic Official Logo"
                    className="w-11 h-11 object-contain rounded border border-slate-200 bg-white p-0.5 shrink-0"
                  />
                  <div className="text-xs font-heading font-semibold uppercase tracking-wider text-[#102B50]">
                    Second Institution · Engineering &amp; Technical Education
                  </div>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                  S.R.I. COLLEGE OF POLYTECHNIC
                </h3>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  {INSTITUTIONS_ORDER[1].description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
                  {POLYTECHNIC_DEPARTMENTS.map((dept, i) => (
                    <span key={dept.slug}>
                      {i > 0 && <span className="mr-4 text-slate-300">·</span>}
                      {dept.name}
                    </span>
                  ))}
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/polytechnic')}
                    className="px-4 py-2.5 rounded-md bg-[#102B50] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#193d70] transition-colors"
                  >
                    Explore Polytechnic
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/polytechnic/electrical')}
                    className="px-4 py-2.5 rounded-md border border-[#102B50] text-[#102B50] text-xs sm:text-sm font-heading font-semibold hover:bg-[#F2F7FC] transition-colors"
                  >
                    View Engineering Departments
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/admissions', 'S.R.I. College of Polytechnic')}
                    className="px-4 py-2.5 rounded-md bg-[#16845B] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#126c4b] transition-colors"
                  >
                    Apply for Admission
                  </button>
                </div>
              </div>
            </div>

            {/* Institution 3: International Matric School */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 h-64 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={IMAGES.academicBuildingGrounds}
                  alt="S.R.I. - International Matric Higher Secondary School campus wing"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={LOGOS.polytechnicAndSchool}
                    alt="S.R.I. International Matric Higher Secondary School Official Logo"
                    className="w-11 h-11 object-contain rounded border border-slate-200 bg-white p-0.5 shrink-0"
                  />
                  <div className="text-xs font-heading font-semibold uppercase tracking-wider text-[#9a6b0e]">
                    Third Institution · School Education
                  </div>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                  S.R.I. - INTERNATIONAL MATRIC HIGHER SECONDARY SCHOOL
                </h3>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  {INSTITUTIONS_ORDER[2].description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
                  {INSTITUTIONS_ORDER[2].highlights.map((h, i) => (
                    <span key={h}>
                      {i > 0 && <span className="mr-4 text-slate-300">·</span>}
                      {h}
                    </span>
                  ))}
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/school')}
                    className="px-4 py-2.5 rounded-md bg-[#102B50] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#193d70] transition-colors"
                  >
                    Explore Our School
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/admissions',
                        'S.R.I. - International Matric Higher Secondary School'
                      )
                    }
                    className="px-4 py-2.5 rounded-md bg-[#E5B54A] text-[#102B50] text-xs sm:text-sm font-heading font-semibold hover:bg-[#d8a73a] transition-colors"
                  >
                    School Admission Enquiry
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Infrastructure Photo Strip (Real College Photos) */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                Birudhur, Vandavasi Campus
              </p>
              <h2 className="font-display text-3xl font-bold text-[#102B50]">
                Campus &amp; College Infrastructure
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-[#102B50] hover:text-[#16845B]"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CAMPUS_INFRASTRUCTURE_GALLERY.map((photo) => (
              <div
                key={photo.src}
                className="bg-[#F2F7FC] rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <div className="h-44">
                  <ImageWithFallback src={photo.src} alt={photo.title} />
                </div>
                <div className="p-3.5 space-y-1">
                  <h3 className="font-heading text-xs font-bold text-[#102B50]">{photo.title}</h3>
                  <p className="text-[11px] text-slate-600 leading-snug">{photo.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose S.R.I. Educational Institutions */}
      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
              Academic Purpose &amp; Support
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#102B50]">
              Why Choose S.R.I. Educational Institutions?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="bg-[#F2F7FC] rounded-xl border border-slate-200 p-6 space-y-3 hover:border-[#102B50]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#102B50] text-[#E5B54A] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#102B50]">{item.title}</h3>
                  <p className="text-sm text-[#333333]/85 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="py-16 bg-[#F2F7FC] border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
              Common Questions
            </p>
            <h2 className="font-display text-3xl font-bold text-[#102B50]">
              Admissions &amp; Institutional Information
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-lg border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-heading font-semibold text-sm sm:text-base text-[#102B50] hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#16845B]' : 'text-slate-400'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#333333] leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Admissions CTA Strip */}
      <section className="bg-[#102B50] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Admissions Open</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              ADMISSIONS OPEN – BUILD YOUR FUTURE WITH S.R.I. EDUCATIONAL INSTITUTIONS
            </h2>
            <p className="text-sm text-slate-300">
              Submit an enquiry for S.R.I. College of Pharmacy, S.R.I. College of Polytechnic, or
              S.R.I. - International Matric Higher Secondary School.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/admissions')}
              className="px-6 py-3 rounded-md bg-[#E5B54A] text-[#102B50] font-heading font-semibold text-sm hover:bg-[#d8a73a] transition-colors"
            >
              Open Admission Form
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3 rounded-md border border-white/30 text-white font-heading font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Contact Campus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
