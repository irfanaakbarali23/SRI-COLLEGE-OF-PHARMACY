import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  Compass,
  Cpu,
  FlaskConical,
  Heart,
  Microscope,
  Users,
} from 'lucide-react';
import {
  CAMPUS_CONTACT,
  IMAGES,
  TRUST_INFO,
  VISION_MISSION,
  WHY_CHOOSE_ITEMS,
} from '../data/institutionsData.ts';
import { ImageWithFallback } from '../components/ImageWithFallback.tsx';
import type { PageRoute } from '../shared/types.ts';

interface AboutAndTrustProps {
  mode: 'about' | 'trust';
  onNavigate: (route: PageRoute) => void;
}

const OBJECTIVE_ICONS = {
  book: BookOpen,
  briefcase: Briefcase,
  flask: FlaskConical,
  cpu: Cpu,
  heart: Heart,
  building: Building2,
  microscope: Microscope,
  award: Award,
  compass: Compass,
  users: Users,
};

export function AboutAndTrustPages({ mode, onNavigate }: AboutAndTrustProps) {
  const [expandedObjective, setExpandedObjective] = useState<string | null>('01');

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#102B50] text-white py-14 border-b border-[#1c4070]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
            {mode === 'trust'
              ? `Management · ${TRUST_INFO.established}`
              : 'About S.R.I. Educational Institutions'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold">
            {mode === 'trust' ? TRUST_INFO.name : 'Vision, Mission & Institutional Heritage'}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {TRUST_INFO.description}
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate(mode === 'trust' ? '/about' : '/trust')}
              className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 text-xs font-heading font-semibold text-white transition-colors"
            >
              {mode === 'trust' ? 'View Vision & Mission' : 'View Ten Objectives of the Trust'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/institutions')}
              className="px-4 py-2 rounded-md bg-[#E5B54A] text-[#102B50] text-xs font-heading font-semibold hover:bg-[#d8a73a] transition-colors"
            >
              Explore Our Three Institutions
            </button>
          </div>
        </div>
      </section>

      {mode === 'about' ? (
        <>
          {/* Vision & Mission */}
          <section className="py-16 bg-[#F2F7FC] border-b border-slate-200">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                    Institutional Vision
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                    Our Vision
                  </h2>
                  <p className="font-display text-xl italic text-[#333333] leading-relaxed">
                    “{VISION_MISSION.vision}”
                  </p>
                </div>
                <div className="h-52 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={IMAGES.libraryAuditorium}
                    alt="Illustrative academic library representing S.R.I. learning environment"
                    illustrativeLabel="Illustrative Library"
                    showCaptionBadge
                  />
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-8 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                    Institutional Mission
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                    Our Mission
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {VISION_MISSION.mission.map((point, index) => (
                    <div
                      key={point}
                      className="p-4 rounded-lg bg-[#F2F7FC] border border-slate-200 space-y-1.5"
                    >
                      <span className="text-xs font-heading font-bold text-[#16845B] tabular-nums">
                        0{index + 1}
                      </span>
                      <p className="text-sm font-medium text-[#102B50] leading-snug">{point}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-600">{CAMPUS_CONTACT.fullAddress}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/trust')}
                    className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-[#102B50] hover:text-[#16845B]"
                  >
                    <span>Explore Trust History &amp; Objectives</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="py-16 bg-white">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
              <div className="max-w-2xl space-y-2">
                <h2 className="font-display text-3xl font-bold text-[#102B50]">
                  Why Choose S.R.I. Educational Institutions?
                </h2>
                <p className="text-sm text-slate-600">
                  Dedicated to educational development, practical training, and community upliftment
                  in Vandavasi.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {WHY_CHOOSE_ITEMS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="p-6 rounded-xl bg-[#F2F7FC] border border-slate-200 space-y-2"
                  >
                    <span className="text-xs font-heading font-bold text-[#16845B] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#102B50]">{item.title}</h3>
                    <p className="text-sm text-[#333333]/85 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        /* Trust & Management: Ten Objectives */
        <section className="py-16 bg-[#F2F7FC]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                  Charitable &amp; Educational Mandate
                </p>
                <h2 className="font-display text-3xl font-bold text-[#102B50]">
                  Ten Objectives of the Trust
                </h2>
                <p className="text-sm text-slate-600">{TRUST_INFO.verificationNote}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TRUST_INFO.objectives.map((obj) => {
                const Icon = OBJECTIVE_ICONS[obj.iconKey];
                const isExpanded = expandedObjective === obj.number;
                return (
                  <div
                    key={obj.number}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedObjective(isExpanded ? null : obj.number)}
                      aria-expanded={isExpanded}
                      className="w-full p-6 text-left flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-lg bg-[#102B50] text-[#E5B54A] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-heading font-bold text-[#16845B] tabular-nums">
                            Objective {obj.number}
                          </div>
                          <h3 className="font-heading text-base font-bold text-[#102B50]">
                            {obj.title}
                          </h3>
                          <p className="text-sm text-[#333333]/85 leading-relaxed">{obj.summary}</p>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-slate-400 transition-transform ${
                          isExpanded ? 'rotate-180 text-[#16845B]' : ''
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-sm text-[#333333] leading-relaxed bg-[#F2F7FC]/40">
                        {obj.details}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
