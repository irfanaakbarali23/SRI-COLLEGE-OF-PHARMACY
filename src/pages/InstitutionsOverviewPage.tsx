import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { INSTITUTIONS_ORDER, POLYTECHNIC_DEPARTMENTS } from '../data/institutionsData.ts';
import { ImageWithFallback } from '../components/ImageWithFallback.tsx';
import type { InstitutionName, InstitutionRecord, PageRoute } from '../shared/types.ts';

interface InstitutionsOverviewPageProps {
  liveInstitutions: InstitutionRecord[];
  onNavigate: (route: PageRoute, preselectInstitution?: InstitutionName) => void;
}

export function InstitutionsOverviewPage({
  liveInstitutions,
  onNavigate,
}: InstitutionsOverviewPageProps) {
  return (
    <div className="bg-white">
      <section className="bg-[#102B50] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
            Vandavasi Sambuvarayar Educational Trust · Est. 1998
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold">OUR INSTITUTIONS</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            Three educational institutions operating together on our Birudhur, Vandavasi campus in
            the service of pharmaceutical education, technical engineering training, and school
            learning.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F2F7FC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
          {INSTITUTIONS_ORDER.map((inst) => {
            const live = liveInstitutions.find((l) => l.slug === inst.slug);
            const description = live?.description || inst.description;

            return (
              <div
                key={inst.slug}
                className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 h-72 rounded-lg overflow-hidden relative">
                  <ImageWithFallback src={inst.image} alt={inst.imageAlt} />
                  <div className="absolute top-3 left-3 w-12 h-12 rounded-lg bg-white/95 shadow-md p-1 border border-slate-200">
                    <img
                      src={inst.logo}
                      alt={inst.logoAlt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                    Institution 0{inst.order}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                    {inst.name}
                  </h2>
                  {live?.tagline && (
                    <p className="text-sm font-heading font-medium text-slate-600">
                      {live.tagline}
                    </p>
                  )}
                  <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                    {description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {inst.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-sm text-[#102B50]">
                        <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {inst.slug === 'polytechnic' && (
                    <div className="pt-1 text-xs text-slate-600">
                      <strong className="text-[#102B50]">Departments: </strong>
                      {POLYTECHNIC_DEPARTMENTS.map((d) => d.name).join(' · ')}
                    </div>
                  )}

                  {live?.affiliationOrBoardNote && (
                    <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-md border border-slate-200">
                      {live.affiliationOrBoardNote}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap gap-3">
                    {inst.slug === 'pharmacy' && (
                      <>
                        <button
                          type="button"
                          onClick={() => onNavigate('/pharmacy')}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#102B50] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#193d70]"
                        >
                          <span>Explore Pharmacy College</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate('/pharmacy/bpharm')}
                          className="px-4 py-2.5 rounded-md border border-[#16845B] text-[#16845B] text-xs sm:text-sm font-heading font-semibold hover:bg-[#16845B]/10"
                        >
                          View Pharmacy Courses
                        </button>
                      </>
                    )}
                    {inst.slug === 'polytechnic' && (
                      <>
                        <button
                          type="button"
                          onClick={() => onNavigate('/polytechnic')}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#102B50] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#193d70]"
                        >
                          <span>Explore Polytechnic</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate('/polytechnic/electrical')}
                          className="px-4 py-2.5 rounded-md border border-[#102B50] text-[#102B50] text-xs sm:text-sm font-heading font-semibold hover:bg-[#F2F7FC]"
                        >
                          View Engineering Departments
                        </button>
                      </>
                    )}
                    {inst.slug === 'school' && (
                      <button
                        type="button"
                        onClick={() => onNavigate('/school')}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#102B50] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#193d70]"
                      >
                        <span>Explore Our School</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onNavigate('/admissions', inst.name as InstitutionName)}
                      className="px-4 py-2.5 rounded-md bg-[#16845B] text-white text-xs sm:text-sm font-heading font-semibold hover:bg-[#126c4b]"
                    >
                      {inst.slug === 'school' ? 'School Admission Enquiry' : 'Apply for Admission'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
