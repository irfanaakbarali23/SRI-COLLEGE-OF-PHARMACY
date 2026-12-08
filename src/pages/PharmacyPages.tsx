import { ArrowRight, CheckCircle2, FlaskConical, ShieldAlert } from 'lucide-react';
import { IMAGES, LOGOS } from '../data/institutionsData.ts';
import { ImageWithFallback } from '../components/ImageWithFallback.tsx';
import type { InstitutionName, PageRoute } from '../shared/types.ts';

interface PharmacyPagesProps {
  view: 'overview' | 'bpharm' | 'dpharm';
  onNavigate: (route: PageRoute, preselectInstitution?: InstitutionName) => void;
}

export function PharmacyPages({ view, onNavigate }: PharmacyPagesProps) {
  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-gradient-to-br from-[#102B50] via-[#12385c] to-[#16845B] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center gap-6">
          <img
            src={LOGOS.pharmacy}
            alt="S.R.I. College of Pharmacy Official Logo"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-1 object-contain shadow-lg shrink-0"
          />
          <div className="space-y-4 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
              <span>Vandavasi Sambuvarayar Educational Trust</span>
              <span aria-hidden="true">·</span>
              <span>Institution 01</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              {view === 'bpharm'
                ? 'Bachelor of Pharmacy (B.Pharm)'
                : view === 'dpharm'
                ? 'Diploma in Pharmacy (D.Pharm)'
                : 'S.R.I. COLLEGE OF PHARMACY'}
            </h1>
            <p className="text-sm sm:text-base text-slate-100 max-w-3xl leading-relaxed">
              Developing future pharmacy professionals through pharmaceutical education, scientific
              knowledge, laboratory practice, and professional learning.
            </p>

            {/* Sub-page tabs */}
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('/pharmacy')}
                className={`px-4 py-2 rounded-md text-xs font-heading font-semibold transition-colors ${
                  view === 'overview'
                    ? 'bg-[#E5B54A] text-[#102B50]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                College Overview
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/pharmacy/bpharm')}
                className={`px-4 py-2 rounded-md text-xs font-heading font-semibold transition-colors ${
                  view === 'bpharm'
                    ? 'bg-[#E5B54A] text-[#102B50]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                B.Pharm Course (4 Years)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/pharmacy/dpharm')}
                className={`px-4 py-2 rounded-md text-xs font-heading font-semibold transition-colors ${
                  view === 'dpharm'
                    ? 'bg-[#E5B54A] text-[#102B50]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                D.Pharm Course
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-[#F2F7FC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-12">
          {/* Pharmacy Department & Campus Building Showcase (on overview) */}
          {view === 'overview' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                <div className="h-56 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={IMAGES.pharmacyEntrance}
                    alt="S.R.I. College of Pharmacy building entrance in Birudhur, Vandavasi"
                  />
                </div>
                <div className="h-44 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={IMAGES.pharmacyLab}
                    alt="Illustrative pharmaceutical chemistry and analytical laboratory"
                    illustrativeLabel="Illustrative Pharmacy Lab"
                    showCaptionBadge
                  />
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-wider text-[#16845B]">
                  <FlaskConical className="w-4 h-4" aria-hidden="true" />
                  <span>Pharmacy Department</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                  Pharmaceutical Sciences &amp; Laboratory Practice
                </h2>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  S.R.I. College of Pharmacy is dedicated to providing pharmacy education,
                  pharmaceutical knowledge, practical training, and professional development to
                  students interested in the healthcare and pharmaceutical industry.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-[#102B50]">
                  {[
                    'Pharmaceutical laboratory practicals',
                    'Medicines & drug formulation foundations',
                    'Analytical laboratory equipment training',
                    'Healthcare awareness & ethical practice',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Course Cards */}
          <div className="space-y-6">
            {view === 'overview' && (
              <div className="space-y-1">
                <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                  Academic Programs
                </p>
                <h2 className="font-display text-3xl font-bold text-[#102B50]">Pharmacy Courses</h2>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* A. B.PHARM */}
              {(view === 'overview' || view === 'bpharm') && (
                <div
                  className={`bg-white rounded-xl border border-slate-200 p-7 sm:p-8 flex flex-col justify-between space-y-6 ${
                    view === 'bpharm' ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <p className="text-xs font-heading font-semibold uppercase tracking-wider text-[#16845B]">
                        Undergraduate Professional Degree
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                        A. Bachelor of Pharmacy (B.Pharm)
                      </h3>
                      <p className="text-sm font-heading font-semibold text-[#102B50] tabular-nums">
                        Course Duration: 4 Years
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-[#16845B]/10 border border-[#16845B]/25 text-sm font-heading font-semibold text-[#102B50]">
                      Regular B.Pharm: 4 Years | Eligible Lateral Entry: 3 Years
                    </div>

                    <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                      Bachelor of Pharmacy is an undergraduate professional degree program designed
                      to develop knowledge in pharmaceutical sciences, medicines, drug formulation,
                      and pharmacy practice.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                      <div className="p-5 rounded-lg bg-[#F2F7FC] border border-slate-200 space-y-2.5">
                        <h4 className="font-heading text-sm font-bold text-[#102B50]">
                          Eligibility (Regular 4-Year Entry)
                        </h4>
                        <ul className="space-y-2 text-sm text-[#333333]">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                            <span>Students must complete 12th Standard.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                            <span>Required subjects: Physics and Chemistry.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                            <span>
                              Students must have Mathematics or Biology as an additional qualifying
                              subject, according to the applicable admission rules.
                            </span>
                          </li>
                        </ul>
                      </div>

                      <div className="p-5 rounded-lg bg-[#F2F7FC] border border-slate-200 space-y-2.5">
                        <h4 className="font-heading text-sm font-bold text-[#102B50]">
                          Diploma Entry (Lateral Entry)
                        </h4>
                        <p className="text-sm text-[#333333] leading-relaxed">
                          Students who have completed a qualifying Diploma in Pharmacy may be
                          eligible for lateral entry into B.Pharm.
                        </p>
                        <p className="text-sm text-[#333333] leading-relaxed">
                          The lateral-entry duration is <strong>3 years</strong>, subject to
                          applicable university and admission regulations.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/admissions', 'S.R.I. College of Pharmacy')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#16845B] text-white text-sm font-heading font-semibold hover:bg-[#126c4b] transition-colors"
                    >
                      <span>Apply for B.Pharm Admission</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    {view !== 'bpharm' && (
                      <button
                        type="button"
                        onClick={() => onNavigate('/pharmacy/bpharm')}
                        className="px-5 py-2.5 rounded-md border border-slate-300 text-[#102B50] text-sm font-heading font-semibold hover:bg-[#F2F7FC] transition-colors"
                      >
                        Full B.Pharm Details
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* B. D.PHARM */}
              {(view === 'overview' || view === 'dpharm') && (
                <div
                  className={`bg-white rounded-xl border border-slate-200 p-7 sm:p-8 flex flex-col justify-between space-y-6 ${
                    view === 'dpharm' ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <p className="text-xs font-heading font-semibold uppercase tracking-wider text-[#102B50]">
                        Professional Diploma Program
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                        B. Diploma in Pharmacy (D.Pharm)
                      </h3>
                      <p className="text-sm font-heading font-semibold text-slate-600">
                        Course Overview &amp; Pharmacy Practice Foundation
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                      Diploma in Pharmacy is a professional diploma program that introduces students
                      to pharmaceutical sciences, medicines, dispensing, and pharmacy practice.
                    </p>

                    <div className="p-5 rounded-lg bg-[#F2F7FC] border border-slate-200 space-y-2.5">
                      <h4 className="font-heading text-sm font-bold text-[#102B50]">Eligibility</h4>
                      <ul className="space-y-2 text-sm text-[#333333]">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                          <span>Completion of 12th Standard.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                          <span>Physics and Chemistry are required.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                          <span>
                            Mathematics or Biology must be included as a qualifying subject,
                            according to applicable admission rules.
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
                      Qualifying Diploma in Pharmacy graduates may also explore lateral entry into
                      the 3-year B.Pharm route subject to applicable university and admission
                      regulations.
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/admissions', 'S.R.I. College of Pharmacy')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#16845B] text-white text-sm font-heading font-semibold hover:bg-[#126c4b] transition-colors"
                    >
                      <span>Apply for D.Pharm Admission</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    {view !== 'dpharm' && (
                      <button
                        type="button"
                        onClick={() => onNavigate('/pharmacy/dpharm')}
                        className="px-5 py-2.5 rounded-md border border-slate-300 text-[#102B50] text-sm font-heading font-semibold hover:bg-[#F2F7FC] transition-colors"
                      >
                        Full D.Pharm Details
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pharmacy Affiliation Information Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-7 sm:p-8 space-y-4">
            <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
              University Affiliation Information
            </p>
            <h3 className="font-display text-2xl font-bold text-[#102B50]">
              Pharmacy Affiliation
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="p-5 rounded-lg bg-[#F2F7FC] border border-slate-200 space-y-1">
                <p className="text-xs font-heading font-semibold uppercase tracking-wider text-slate-500">
                  Affiliated University
                </p>
                <p className="font-heading font-bold text-base text-[#102B50]">
                  The Tamil Nadu Dr. M.G.R. Medical University, Chennai
                </p>
              </div>
              <div className="p-5 rounded-lg bg-[#F2F7FC] border border-slate-200 space-y-1">
                <p className="text-xs font-heading font-semibold uppercase tracking-wider text-slate-500">
                  Location Reference Provided
                </p>
                <p className="font-heading font-bold text-base text-[#102B50]">
                  Maduravoyal, Chennai
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-600 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <ShieldAlert className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Verification Notice: Official affiliation certificate wording, status, and
                regulatory approvals are confirmed directly from the institution&apos;s official
                documents prior to final publication.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
