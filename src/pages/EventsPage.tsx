import { useState } from 'react';
import { Calendar, X } from 'lucide-react';
import type { EventCategory, EventItem } from '../shared/types.ts';
import { ImageWithFallback } from '../components/ImageWithFallback.tsx';

interface EventsPageProps {
  events: EventItem[];
  loading: boolean;
}

const EVENT_CATEGORIES: Array<'All' | EventCategory> = [
  'All',
  'Pharmacy Events',
  'Polytechnic Events',
  'School Events',
  'Technical Workshops',
  'Seminars',
  'Cultural Programs',
  'Sports Activities',
  'Educational Competitions',
  'Community Activities',
];

export function EventsPage({ events, loading }: EventsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? events
      : events.filter((ev) => ev.category === selectedCategory);

  return (
    <div className="bg-white">
      <section className="bg-[#102B50] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
            Campus Life &amp; Academic Calendar
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold">EVENTS &amp; ACTIVITIES</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl">
            Workshops, academic seminars, cultural programs, sports, and community activities
            across S.R.I. Educational Institutions.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#F2F7FC] min-h-[60vh]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap gap-2">
            {EVENT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-md text-xs font-heading font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-[#102B50] text-white'
                    : 'bg-white text-[#333333] border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="py-16 text-center text-sm text-slate-500">Loading events...</div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-2">
              <p className="font-heading font-semibold text-[#102B50]">
                No events listed under {selectedCategory}
              </p>
              <p className="text-sm text-slate-600">
                Administrators can add and update events from the Administrator Portal.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((ev) => (
                <article
                  key={ev.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="h-52 bg-slate-100">
                      <ImageWithFallback
                        src={ev.imageUrl}
                        alt={ev.title}
                        illustrativeLabel={ev.isIllustrative ? 'Illustrative View' : undefined}
                        showCaptionBadge={ev.isIllustrative}
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#16845B]">{ev.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          {ev.eventDate}
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#102B50]">{ev.title}</h2>
                      <p className="text-xs font-medium text-slate-500">{ev.institution}</p>
                      <p className="text-sm text-[#333333]/85 leading-relaxed line-clamp-3">
                        {ev.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setActiveEvent(ev)}
                      className="px-4 py-2 rounded-md bg-[#102B50] text-white text-xs font-heading font-semibold hover:bg-[#193d70] transition-colors"
                    >
                      Read More
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Event Detail Modal */}
      {activeEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEvent.title}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl">
            <div className="h-60 relative">
              <ImageWithFallback
                src={activeEvent.imageUrl}
                alt={activeEvent.title}
                illustrativeLabel={activeEvent.isIllustrative ? 'Illustrative View' : undefined}
                showCaptionBadge={activeEvent.isIllustrative}
              />
              <button
                type="button"
                onClick={() => setActiveEvent(null)}
                aria-label="Close event details"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#16845B]">{activeEvent.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeEvent.eventDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activeEvent.institution}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#102B50]">
                {activeEvent.title}
              </h2>
              <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                {activeEvent.fullDetails || activeEvent.description}
              </p>
              <div className="pt-2 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  className="px-5 py-2 rounded-md bg-[#102B50] text-white text-xs font-heading font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
