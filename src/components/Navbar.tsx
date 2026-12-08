import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { LOGOS } from '../data/institutionsData.ts';
import type { PageRoute } from '../shared/types.ts';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'institutions' | 'academics' | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigateAndClose = (route: PageRoute) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  const isInstitutionsActive =
    currentRoute === '/institutions' ||
    currentRoute.startsWith('/pharmacy') ||
    currentRoute.startsWith('/polytechnic') ||
    currentRoute === '/school' ||
    currentRoute === '/trust';

  const isAcademicsActive =
    currentRoute.startsWith('/pharmacy/') ||
    currentRoute.startsWith('/polytechnic/') ||
    currentRoute === '/facilities' ||
    currentRoute === '/events';

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Official Crest Logo + Single-Line Title */}
        <button
          type="button"
          onClick={() => navigateAndClose('/')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#102B50] rounded"
        >
          <img
            src={LOGOS.polytechnicAndSchool}
            alt="S.R.I. Educational Institutions Crest"
            className="w-10 h-10 object-contain shrink-0 rounded bg-white"
          />
          <span className="font-heading font-bold text-sm sm:text-base tracking-tight text-[#102B50]">
            S.R.I. EDUCATIONAL INSTITUTIONS
          </span>
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden xl:flex items-center gap-4 text-[13px] font-medium text-[#333333]"
        >
          <button
            type="button"
            onClick={() => navigateAndClose('/')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              currentRoute === '/'
                ? 'border-[#16845B] text-[#102B50] font-semibold'
                : 'border-transparent hover:text-[#102B50]'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('/about')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              currentRoute === '/about'
                ? 'border-[#16845B] text-[#102B50] font-semibold'
                : 'border-transparent hover:text-[#102B50]'
            }`}
          >
            About Us
          </button>

          {/* Our Institutions Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'institutions' ? null : 'institutions')
              }
              aria-expanded={openDropdown === 'institutions'}
              className={`py-1.5 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                isInstitutionsActive
                  ? 'border-[#16845B] text-[#102B50] font-semibold'
                  : 'border-transparent hover:text-[#102B50]'
              }`}
            >
              <span>Our Institutions</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {openDropdown === 'institutions' && (
              <div className="absolute left-0 top-full mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-xl py-2 z-50">
                <button
                  type="button"
                  onClick={() => navigateAndClose('/institutions')}
                  className="w-full text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:bg-[#F2F7FC] hover:text-[#102B50]"
                >
                  All Three Institutions Overview
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button
                  type="button"
                  onClick={() => navigateAndClose('/pharmacy')}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#102B50] hover:bg-[#F2F7FC] flex flex-col"
                >
                  <span className="font-semibold">1. S.R.I. College of Pharmacy</span>
                  <span className="text-xs text-slate-500">B.Pharm &amp; D.Pharm Programs</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('/polytechnic')}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#102B50] hover:bg-[#F2F7FC] flex flex-col"
                >
                  <span className="font-semibold">2. S.R.I. College of Polytechnic</span>
                  <span className="text-xs text-slate-500">5 Engineering Departments</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('/school')}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#102B50] hover:bg-[#F2F7FC] flex flex-col"
                >
                  <span className="font-semibold">
                    3. S.R.I. - International Matric Higher Secondary School
                  </span>
                  <span className="text-xs text-slate-500">School Education &amp; Activities</span>
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button
                  type="button"
                  onClick={() => navigateAndClose('/trust')}
                  className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-[#F2F7FC]"
                >
                  Vandavasi Sambuvarayar Educational Trust (Est. 1998)
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('/pharmacy')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              currentRoute.startsWith('/pharmacy')
                ? 'border-[#16845B] text-[#16845B] font-semibold'
                : 'border-transparent hover:text-[#102B50]'
            }`}
          >
            Pharmacy
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('/polytechnic')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              currentRoute.startsWith('/polytechnic')
                ? 'border-[#16845B] text-[#102B50] font-semibold'
                : 'border-transparent hover:text-[#102B50]'
            }`}
          >
            Polytechnic
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('/school')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              currentRoute === '/school'
                ? 'border-[#16845B] text-[#102B50] font-semibold'
                : 'border-transparent hover:text-[#102B50]'
            }`}
          >
            School
          </button>

          {/* Academics Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'academics' ? null : 'academics')}
              aria-expanded={openDropdown === 'academics'}
              className={`py-1.5 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                isAcademicsActive
                  ? 'border-[#16845B] text-[#102B50] font-semibold'
                  : 'border-transparent hover:text-[#102B50]'
              }`}
            >
              <span>Academics</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            {openDropdown === 'academics' && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-white border border-slate-200 rounded-lg shadow-xl py-2 z-50">
                <button
                  type="button"
                  onClick={() => navigateAndClose('/pharmacy/bpharm')}
                  className="w-full text-left px-4 py-2 text-sm text-[#333333] hover:bg-[#F2F7FC] hover:text-[#102B50]"
                >
                  B.Pharm (4 Years / Lateral 3 Yrs)
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('/pharmacy/dpharm')}
                  className="w-full text-left px-4 py-2 text-sm text-[#333333] hover:bg-[#F2F7FC] hover:text-[#102B50]"
                >
                  D.Pharm (Diploma in Pharmacy)
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button
                  type="button"
                  onClick={() => navigateAndClose('/polytechnic/electrical')}
                  className="w-full text-left px-4 py-2 text-sm text-[#333333] hover:bg-[#F2F7FC] hover:text-[#102B50]"
                >
                  Electrical Department
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('/polytechnic/mechanical')}
                  className="w-full text-left px-4 py-2 text-sm text-[#333333] hover:bg-[#F2F7FC] hover:text-[#102B50]"
                >
                  Mechanical Department
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('/polytechnic/civil')}
                  className="w-full text-left px-4 py-2 text-sm text-[#333333] hover:bg-[#F2F7FC] hover:text-[#102B50]"
                >
                  Civil Department
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('/polytechnic/computer-science')}
                  className="w-full text-left px-4 py-2 text-sm text-[#333333] hover:bg-[#F2F7FC] hover:text-[#102B50]"
                >
                  Computer Science Department
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('/polytechnic/electronics')}
                  className="w-full text-left px-4 py-2 text-sm text-[#333333] hover:bg-[#F2F7FC] hover:text-[#102B50]"
                >
                  Electronics Department
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button
                  type="button"
                  onClick={() => navigateAndClose('/events')}
                  className="w-full text-left px-4 py-2 text-sm text-[#333333] hover:bg-[#F2F7FC] hover:text-[#102B50]"
                >
                  Events &amp; Activities
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('/facilities')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              currentRoute === '/facilities'
                ? 'border-[#16845B] text-[#102B50] font-semibold'
                : 'border-transparent hover:text-[#102B50]'
            }`}
          >
            Facilities
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('/admissions')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              currentRoute === '/admissions'
                ? 'border-[#16845B] text-[#102B50] font-semibold'
                : 'border-transparent hover:text-[#102B50]'
            }`}
          >
            Admissions
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('/gallery')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              currentRoute === '/gallery'
                ? 'border-[#16845B] text-[#102B50] font-semibold'
                : 'border-transparent hover:text-[#102B50]'
            }`}
          >
            Gallery
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('/contact')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              currentRoute === '/contact'
                ? 'border-[#16845B] text-[#102B50] font-semibold'
                : 'border-transparent hover:text-[#102B50]'
            }`}
          >
            Contact Us
          </button>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => navigateAndClose('/admissions')}
            className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#16845B] hover:bg-[#126c4b] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#102B50]"
          >
            Apply Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden p-2 rounded-md text-[#102B50] hover:bg-[#F2F7FC] focus-visible:outline-2 focus-visible:outline-[#102B50]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 max-h-[80vh] overflow-y-auto px-4 py-4 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Home', route: '/' as PageRoute },
              { label: 'About Us', route: '/about' as PageRoute },
              { label: 'Trust (Est. 1998)', route: '/trust' as PageRoute },
              { label: 'Our Institutions', route: '/institutions' as PageRoute },
              { label: 'Facilities', route: '/facilities' as PageRoute },
              { label: 'Admissions', route: '/admissions' as PageRoute },
              { label: 'Gallery', route: '/gallery' as PageRoute },
              { label: 'Events', route: '/events' as PageRoute },
              { label: 'Contact Us', route: '/contact' as PageRoute },
              { label: 'Admin Portal', route: '/admin' as PageRoute },
            ].map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navigateAndClose(item.route)}
                className={`text-left px-3 py-2.5 rounded-md text-sm font-medium ${
                  currentRoute === item.route
                    ? 'bg-[#102B50] text-white'
                    : 'bg-[#F2F7FC] text-[#102B50] hover:bg-slate-200/70'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="border-t border-slate-200 pt-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Three Institutions (Exact Order)
            </p>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => navigateAndClose('/pharmacy')}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-semibold text-[#16845B] bg-[#F2F7FC]"
              >
                1. S.R.I. College of Pharmacy
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/polytechnic')}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-semibold text-[#102B50] bg-[#F2F7FC]"
              >
                2. S.R.I. College of Polytechnic
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/school')}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-semibold text-[#102B50] bg-[#F2F7FC]"
              >
                3. S.R.I. - International Matric Higher Secondary School
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('/admissions')}
            className="w-full py-3 rounded-md bg-[#16845B] text-white font-semibold text-sm text-center"
          >
            Apply Now for Admissions
          </button>
        </div>
      )}
    </header>
  );
}
