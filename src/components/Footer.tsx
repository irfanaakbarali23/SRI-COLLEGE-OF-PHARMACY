import { CAMPUS_CONTACT, LOGOS } from '../data/institutionsData.ts';
import type { PageRoute } from '../shared/types.ts';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#102B50] text-white border-t border-[#1c4070]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-white/15">
          {/* Column 1: Management & Brand */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={LOGOS.pharmacy}
                alt="S.R.I. College of Pharmacy Official Logo"
                className="w-12 h-12 rounded-full bg-white p-0.5 object-contain shrink-0"
              />
              <img
                src={LOGOS.polytechnicAndSchool}
                alt="S.R.I. Polytechnic and School Official Logo"
                className="w-12 h-12 rounded-md bg-white p-0.5 object-contain shrink-0"
              />
            </div>
            <h3 className="font-heading text-lg font-bold tracking-tight text-white">
              S.R.I. EDUCATIONAL INSTITUTIONS
            </h3>
            <p className="text-sm text-[#E5B54A] font-medium">
              Managed by Vandavasi Sambuvarayar Educational Trust
            </p>
            <p className="text-sm text-slate-300">Established in 1998.</p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              No. 321/15, Melmaruvathur Road, Birudhur, Vandavasi – 604 408, Thiruvannamalai
              District, Tamil Nadu, South India.
            </p>
          </div>

          {/* Column 2: Our Institutions */}
          <div className="space-y-3">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#E5B54A]">
              Our Institutions
            </h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/pharmacy')}
                  className="text-left hover:text-white hover:underline transition-colors"
                >
                  1. S.R.I. College of Pharmacy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/polytechnic')}
                  className="text-left hover:text-white hover:underline transition-colors"
                >
                  2. S.R.I. College of Polytechnic
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/school')}
                  className="text-left hover:text-white hover:underline transition-colors"
                >
                  3. S.R.I. - International Matric Higher Secondary School
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Pharmacy & Polytechnic */}
          <div className="space-y-4">
            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#E5B54A] mb-2">
                Pharmacy Courses
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-200">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/pharmacy/bpharm')}
                    className="hover:text-white hover:underline"
                  >
                    B.Pharm
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/pharmacy/dpharm')}
                    className="hover:text-white hover:underline"
                  >
                    D.Pharm
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#E5B54A] mb-2">
                Polytechnic Departments
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-200">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/polytechnic/electrical')}
                    className="hover:text-white hover:underline"
                  >
                    Electrical
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/polytechnic/mechanical')}
                    className="hover:text-white hover:underline"
                  >
                    Mechanical
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/polytechnic/civil')}
                    className="hover:text-white hover:underline"
                  >
                    Civil
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/polytechnic/computer-science')}
                    className="hover:text-white hover:underline"
                  >
                    Computer Science
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/polytechnic/electronics')}
                    className="hover:text-white hover:underline"
                  >
                    Electronics
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#E5B54A]">
              Quick Links
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-200">
              {[
                { label: 'Home', route: '/' as PageRoute },
                { label: 'About Us', route: '/about' as PageRoute },
                { label: 'Trust & Management', route: '/trust' as PageRoute },
                { label: 'Our Institutions', route: '/institutions' as PageRoute },
                { label: 'Facilities', route: '/facilities' as PageRoute },
                { label: 'Admissions', route: '/admissions' as PageRoute },
                { label: 'Gallery', route: '/gallery' as PageRoute },
                { label: 'Events', route: '/events' as PageRoute },
                { label: 'Contact Us', route: '/contact' as PageRoute },
              ].map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="hover:text-white hover:underline"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact */}
          <div className="space-y-3">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#E5B54A]">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <a href={CAMPUS_CONTACT.mobileHref} className="hover:text-white hover:underline tabular-nums">
                  {CAMPUS_CONTACT.mobileDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CAMPUS_CONTACT.emailPrimary}`}
                  className="hover:text-white hover:underline break-all"
                >
                  {CAMPUS_CONTACT.emailPrimary}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CAMPUS_CONTACT.emailSecondary}`}
                  className="hover:text-white hover:underline break-all"
                >
                  {CAMPUS_CONTACT.emailSecondary}
                </a>
              </li>
              <li className="text-slate-300">Birudhur, Vandavasi – 604 408, Tamil Nadu</li>
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/admin')}
                className="text-xs text-slate-300 underline hover:text-white"
              >
                Administrator Portal
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>© 2026 S.R.I. Educational Institutions. All Rights Reserved.</p>
          <p>Managed by Vandavasi Sambuvarayar Educational Trust.</p>
        </div>
      </div>
    </footer>
  );
}
