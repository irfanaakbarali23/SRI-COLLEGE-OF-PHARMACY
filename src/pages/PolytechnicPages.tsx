import { ArrowRight, CheckCircle2, Info, Wrench } from 'lucide-react';
import { LOGOS, POLYTECHNIC_DEPARTMENTS } from '../data/institutionsData.ts';
import { ImageWithFallback } from '../components/ImageWithFallback.tsx';
import type { InstitutionName, PageRoute } from '../shared/types.ts';

interface PolytechnicPagesProps {
  activeDepartmentSlug:
    | 'overview'
    | 'electrical'
    | 'mechanical'
    | 'civil'
    | 'computer-science'
    | 'electronics';
  onNavigate: (route: PageRoute, preselectInstitution?: InstitutionName) => void;
}

export function PolytechnicPages({ activeDepartmentSlug, onNavigate }: PolytechnicPagesProps) {
  const selectedDept =
    activeDepartmentSlug === 'overview'
      ? null
      : POLYTECHNIC_DEPARTMENTS.find((d) => d.slug === activeDepartmentSlug) ?? null;

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#102B50] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center gap-6">
          <img
            src={LOGOS.polytechnicAndSchool}
            alt="S.R.I. College of Polytechnic Official Crest Logo"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white p-1.5 object-contain shadow-lg shrink-0"
          />
          <div className="space-y-4 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
              <span>Vandavasi Sambuvarayar Educational Trust</span>
              <span aria-hidden="true">·</span>
              <span>Institution 02</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              {selectedDept ? selectedDept.name : 'S.R.I. COLLEGE OF POLYTECHNIC'}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
              S.R.I. College of Polytechnic focuses on developing technically skilled students through
              engineering education, practical learning, laboratory experience, and professional
              development.
            </p>

            {/* Department navigation bar */}
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('/polytechnic')}
                className={`px-3.5 py-2 rounded-md text-xs font-heading font-semibold transition-colors ${
                  activeDepartmentSlug === 'overview'
                    ? 'bg-[#E5B54A] text-[#102B50]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                All 5 Departments
              </button>
              {POLYTECHNIC_DEPARTMENTS.map((dept) => (
                <button
                  key={dept.slug}
                  type="button"
                  onClick={() => onNavigate(dept.route)}
                  className={`px-3.5 py-2 rounded-md text-xs font-heading font-semibold transition-colors ${
                    activeDepartmentSlug === dept.slug
                      ? 'bg-[#E5B54A] text-[#102B50]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {dept.order}. {dept.name.replace(' Department', '')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F2F7FC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
          {selectedDept ? (
            /* Single Dedicated Department Page */
            <div className="bg-white rounded-xl border border-slate-200 p-7 sm:p-10 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 h-72 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={selectedDept.image}
                    alt={selectedDept.imageAlt}
                    illustrativeLabel={
                      selectedDept.image.startsWith('/src/assets/')
                        ? 'Illustrative Department Lab'
                        : undefined
                    }
                    showCaptionBadge={selectedDept.image.startsWith('/src/assets/')}
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                    Department 0{selectedDept.order} · S.R.I. College of Polytechnic
                  </p>
                  <h2 className="font-display text-3xl font-bold text-[#102B50]">
                    {selectedDept.name}
                  </h2>
                  <p className="text-base text-[#333333] leading-relaxed">
                    {selectedDept.description}
                  </p>
                  <div className="p-4 rounded-lg bg-[#F2F7FC] border border-slate-200 space-y-1">
                    <p className="text-xs font-heading font-bold uppercase tracking-wider text-[#102B50]">
                      Laboratory Information
                    </p>
                    <p className="text-sm text-[#333333]">{selectedDept.labInfo}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                <div className="space-y-3">
                  <h3 className="font-heading text-base font-bold text-[#102B50]">
                    Core Learning Areas
                  </h3>
                  <ul className="space-y-2 text-sm text-[#333333]">
                    {selectedDept.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-start gap-2 text-sm font-heading font-semibold text-[#102B50]">
                    <Info className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                    <span>Program Confirmation Notice</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Official diploma course duration, intake capacity, and admission eligibility
                    rules for the {selectedDept.name} are provided and confirmed directly by
                    S.R.I. College of Polytechnic administration.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/admissions', 'S.R.I. College of Polytechnic')}
                      className="px-4 py-2.5 rounded-md bg-[#16845B] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#126c4b] transition-colors"
                    >
                      Apply for {selectedDept.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/polytechnic')}
                      className="px-4 py-2.5 rounded-md border border-slate-300 text-[#102B50] text-xs sm:text-sm font-heading font-semibold hover:bg-white transition-colors"
                    >
                      All Polytechnic Departments
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Overview of All 5 Departments in Exact Order */
            <>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                    Engineering &amp; Technical Programs
                  </p>
                  <h2 className="font-display text-3xl font-bold text-[#102B50]">
                    Polytechnic Departments
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/admissions', 'S.R.I. College of Polytechnic')}
                  className="px-5 py-2.5 rounded-md bg-[#16845B] text-white text-sm font-heading font-semibold hover:bg-[#126c4b] transition-colors self-start"
                >
                  Apply for Polytechnic Admission
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {POLYTECHNIC_DEPARTMENTS.map((dept) => (
                  <div
                    key={dept.slug}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-48 bg-slate-100">
                        <ImageWithFallback
                          src={dept.image}
                          alt={dept.imageAlt}
                          illustrativeLabel={
                            dept.image.startsWith('/src/assets/')
                              ? 'Illustrative Laboratory'
                              : undefined
                          }
                          showCaptionBadge={dept.image.startsWith('/src/assets/')}
                        />
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-heading font-bold text-[#16845B] tabular-nums">
                          <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Department 0{dept.order}</span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#102B50]">
                          {dept.name}
                        </h3>
                        <p className="text-sm text-[#333333] leading-relaxed">{dept.description}</p>
                        <div className="p-3 rounded-lg bg-[#F2F7FC] border border-slate-200 text-xs text-slate-700 leading-relaxed">
                          <strong className="text-[#102B50]">Laboratory: </strong>
                          {dept.labInfo}
                        </div>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onNavigate(dept.route)}
                        className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-[#102B50] hover:text-[#16845B]"
                      >
                        <span>Explore Department</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/admissions', 'S.R.I. College of Polytechnic')}
                        className="text-xs font-semibold text-[#16845B] hover:underline"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                <Info className="w-5 h-5 text-[#102B50] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Official course lists, diploma duration, eligibility rules, and sanctioned intake
                  for each department are published upon confirmation from S.R.I. College of
                  Polytechnic administration.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
