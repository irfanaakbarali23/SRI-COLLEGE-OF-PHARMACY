import { FlaskConical, Wrench, BookOpen, Info, Building2 } from 'lucide-react';
import { CAMPUS_INFRASTRUCTURE_GALLERY, IMAGES } from '../data/institutionsData.ts';
import { ImageWithFallback } from '../components/ImageWithFallback.tsx';

export function FacilitiesPage() {
  const sections = [
    {
      title: 'Pharmacy Facilities',
      subtitle: 'S.R.I. College of Pharmacy',
      icon: FlaskConical,
      image: IMAGES.pharmacyEntrance,
      imageAlt: 'S.R.I. College of Pharmacy building and entrance in Birudhur, Vandavasi',
      items: [
        {
          name: 'Pharmacy laboratories',
          detail:
            'Dedicated laboratory spaces supporting pharmaceutical sciences and formulation practicals.',
        },
        {
          name: 'Pharmaceutical practical learning',
          detail:
            'Guided practical sessions reinforcing drug preparation, titration, and dispensing principles.',
        },
        {
          name: 'Academic classrooms',
          detail: 'Structured lecture rooms supporting B.Pharm and D.Pharm instruction.',
        },
        {
          name: 'Library',
          detail: 'Reference textbooks, academic reading space, and study resources.',
        },
      ],
    },
    {
      title: 'Polytechnic Facilities',
      subtitle: 'S.R.I. College of Polytechnic',
      icon: Wrench,
      image: IMAGES.academicBlockAndBus,
      imageAlt: 'S.R.I. College of Polytechnic academic block and college bus transport',
      items: [
        {
          name: 'Electrical laboratory',
          detail: 'Practical training on electrical systems, machines, and power fundamentals.',
        },
        {
          name: 'Mechanical workshop',
          detail:
            'Machinery and workshop floor for manufacturing techniques and mechanical operations.',
        },
        {
          name: 'Civil laboratory',
          detail:
            'Equipment and models supporting construction technology, structures, and surveying.',
        },
        {
          name: 'Computer laboratory',
          detail: 'Computing workstations for programming and software application practice.',
        },
        {
          name: 'Electronics laboratory',
          detail: 'Electronic circuit benches and digital system testing equipment.',
        },
      ],
    },
    {
      title: 'School Facilities',
      subtitle: 'S.R.I. - International Matric Higher Secondary School',
      icon: BookOpen,
      image: IMAGES.academicBuildingGrounds,
      imageAlt: 'S.R.I. International Matric Higher Secondary School campus building and lawns',
      items: [
        {
          name: 'Classrooms',
          detail: 'Focused classroom spaces supporting orderly school instruction and learning.',
        },
        {
          name: 'Library',
          detail: 'Reading resources encouraging student literacy and academic exploration.',
        },
        {
          name: 'Sports facilities',
          detail: 'Outdoor play and sports activity spaces supporting student fitness and games.',
        },
        {
          name: 'Student activity areas',
          detail: 'Spaces for co-curricular participation, cultural events, and student growth.',
        },
      ],
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-[#102B50] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
            Birudhur, Vandavasi Campus
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold">
            CAMPUS INFRASTRUCTURE &amp; FACILITIES
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            Academic buildings, campus grounds, laboratories, workshops, classrooms, and student
            spaces across our three institutions in Birudhur, Vandavasi.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F2F7FC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-12">
          {/* Real Campus Infrastructure Photographs */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-wider text-[#16845B]">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>Verified Campus Photographs</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                College &amp; Campus Infrastructure
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CAMPUS_INFRASTRUCTURE_GALLERY.map((item) => (
                <div
                  key={item.src}
                  className="bg-[#F2F7FC] rounded-xl border border-slate-200 overflow-hidden flex flex-col"
                >
                  <div className="h-52">
                    <ImageWithFallback src={item.src} alt={item.title} />
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="font-heading text-sm font-bold text-[#102B50]">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <div
                key={section.title}
                className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 h-72 rounded-lg overflow-hidden">
                  <ImageWithFallback src={section.image} alt={section.imageAlt} />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-wider text-[#16845B]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>
                        0{idx + 1}. {section.subtitle}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                      {section.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {section.items.map((item) => (
                      <div
                        key={item.name}
                        className="p-4 rounded-lg bg-[#F2F7FC] border border-slate-200 space-y-1"
                      >
                        <h3 className="font-heading text-sm font-bold text-[#102B50]">
                          {item.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#333333]/85 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
            <Info className="w-5 h-5 text-[#102B50] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Campus photographs above showcase the actual S.R.I. campus entrance, buildings,
              transport, and courtyard in Birudhur, Vandavasi.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
