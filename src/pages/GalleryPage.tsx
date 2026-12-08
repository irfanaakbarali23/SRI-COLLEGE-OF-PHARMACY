import { useState } from 'react';
import { ChevronLeft, ChevronRight, Info, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { GalleryCategory, GalleryImageItem } from '../shared/types.ts';
import { ImageWithFallback } from '../components/ImageWithFallback.tsx';

interface GalleryPageProps {
  items: GalleryImageItem[];
  loading: boolean;
}

const GALLERY_CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Pharmacy College',
  'Polytechnic College',
  'International Matric School',
  'Laboratories',
  'Campus',
  'Classrooms',
  'Events',
  'Cultural Activities',
  'Sports',
];

export function GalleryPage({ items, loading }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filtered =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  const openLightbox = (idx: number) => {
    setZoomed(false);
    setLightboxIndex(idx);
  };

  const handlePrev = () => {
    if (lightboxIndex === null || filtered.length === 0) return;
    setZoomed(false);
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const handleNext = () => {
    if (lightboxIndex === null || filtered.length === 0) return;
    setZoomed(false);
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  return (
    <div className="bg-white">
      <section className="bg-[#102B50] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
            Campus Visual Archive
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold">GALLERY</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl">
            Explore laboratories, classrooms, and campus spaces across S.R.I. College of Pharmacy,
            S.R.I. College of Polytechnic, and S.R.I. - International Matric Higher Secondary
            School.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#F2F7FC] min-h-[60vh]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-white rounded-lg border border-slate-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
            <Info className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Images marked &ldquo;Illustrative&rdquo; are representative visual placeholders until
              actual campus photographs are uploaded by the S.R.I. website administrator.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((category) => (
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
            <div className="py-16 text-center text-sm text-slate-500">Loading gallery...</div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-2">
              <p className="font-heading font-semibold text-[#102B50]">
                No photographs currently listed under {selectedCategory}
              </p>
              <p className="text-sm text-slate-600">
                Select another category or add campus photographs via the Administrator Portal.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden text-left hover:shadow-md transition-shadow focus-visible:outline-2 focus-visible:outline-[#102B50]"
                >
                  <div className="h-56 overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={item.imageUrl}
                      alt={item.title}
                      illustrativeLabel={item.isIllustrative ? 'Illustrative Placeholder' : undefined}
                      showCaptionBadge={item.isIllustrative}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs font-heading font-semibold text-[#16845B]">
                      {item.category}
                    </p>
                    <h3 className="font-heading text-base font-bold text-[#102B50]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{item.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {currentItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-4 sm:p-6"
        >
          <div className="flex items-center justify-between text-white">
            <div className="space-y-0.5">
              <p className="text-xs text-[#E5B54A] font-heading font-semibold">
                {currentItem.category}
              </p>
              <h2 className="font-heading text-base sm:text-lg font-bold">{currentItem.title}</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed(!zoomed)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white"
              >
                {zoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/60 hover:bg-black/80 text-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={currentItem.imageUrl}
              alt={currentItem.title}
              referrerPolicy="no-referrer"
              className={`max-h-[75vh] rounded-lg transition-transform duration-200 ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
              }`}
              onClick={() => setZoomed(!zoomed)}
            />

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/60 hover:bg-black/80 text-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            {currentItem.caption}
          </div>
        </div>
      )}
    </div>
  );
}
