import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { FloatingActions } from './components/FloatingActions.tsx';
import { Toast, type ToastState } from './components/Toast.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutAndTrustPages } from './pages/AboutAndTrustPages.tsx';
import { InstitutionsOverviewPage } from './pages/InstitutionsOverviewPage.tsx';
import { PharmacyPages } from './pages/PharmacyPages.tsx';
import { PolytechnicPages } from './pages/PolytechnicPages.tsx';
import { SchoolPage } from './pages/SchoolPage.tsx';
import { FacilitiesPage } from './pages/FacilitiesPage.tsx';
import { AdmissionsPage } from './pages/AdmissionsPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { EventsPage } from './pages/EventsPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.tsx';
import type {
  EventItem,
  GalleryImageItem,
  InstitutionName,
  InstitutionRecord,
  PageRoute,
} from './shared/types.ts';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/trust',
  '/institutions',
  '/pharmacy',
  '/pharmacy/bpharm',
  '/pharmacy/dpharm',
  '/polytechnic',
  '/polytechnic/electrical',
  '/polytechnic/mechanical',
  '/polytechnic/civil',
  '/polytechnic/computer-science',
  '/polytechnic/electronics',
  '/school',
  '/facilities',
  '/admissions',
  '/gallery',
  '/events',
  '/contact',
  '/admin',
];

function resolvePath(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(cleaned as PageRoute) ? (cleaned as PageRoute) : '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => resolvePath(window.location.pathname));
  const [preselectedInstitution, setPreselectedInstitution] = useState<
    InstitutionName | undefined
  >(undefined);
  const [toast, setToast] = useState<ToastState | null>(null);

  const [events, setEvents] = useState<EventItem[]>([]);
  const [gallery, setGallery] = useState<GalleryImageItem[]>([]);
  const [institutions, setInstitutions] = useState<InstitutionRecord[]>([]);
  const [loadingPublicData, setLoadingPublicData] = useState(true);

  const showToast = useCallback((type: 'success' | 'error', message: string) => {
    setToast({ id: Date.now(), type, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadPublicData = useCallback(async () => {
    setLoadingPublicData(true);
    try {
      const [evtRes, galRes, instRes] = await Promise.all([
        fetch('/api/events'),
        fetch('/api/gallery'),
        fetch('/api/institutions'),
      ]);
      const [evtData, galData, instData] = await Promise.all([
        evtRes.json(),
        galRes.json(),
        instRes.json(),
      ]);
      setEvents(Array.isArray(evtData) ? evtData : []);
      setGallery(Array.isArray(galData) ? galData : []);
      setInstitutions(Array.isArray(instData) ? instData : []);
    } catch {
      // Keep UI functional even if transient fetch fails
    } finally {
      setLoadingPublicData(false);
    }
  }, []);

  useEffect(() => {
    loadPublicData();
  }, [loadPublicData]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolvePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      '/': 'SRI College of Pharmacy and Polytechnic',
      '/about': 'About Us | SRI College of Pharmacy and Polytechnic',
      '/trust': 'Vandavasi Sambuvarayar Educational Trust | SRI Educational Institutions',
      '/institutions': 'Our Institutions | SRI College of Pharmacy and Polytechnic',
      '/pharmacy': 'S.R.I. College of Pharmacy | Vandavasi',
      '/pharmacy/bpharm': 'B.Pharm Course | S.R.I. College of Pharmacy',
      '/pharmacy/dpharm': 'D.Pharm Course | S.R.I. College of Pharmacy',
      '/polytechnic': 'S.R.I. College of Polytechnic | Vandavasi',
      '/polytechnic/electrical': 'Electrical Department | S.R.I. College of Polytechnic',
      '/polytechnic/mechanical': 'Mechanical Department | S.R.I. College of Polytechnic',
      '/polytechnic/civil': 'Civil Department | S.R.I. College of Polytechnic',
      '/polytechnic/computer-science': 'Computer Science Department | S.R.I. College of Polytechnic',
      '/polytechnic/electronics': 'Electronics Department | S.R.I. College of Polytechnic',
      '/school': 'S.R.I. - International Matric Higher Secondary School | Vandavasi',
      '/facilities': 'Facilities | S.R.I. Educational Institutions',
      '/admissions': 'Admissions Open | S.R.I. Educational Institutions',
      '/gallery': 'Gallery | S.R.I. Educational Institutions',
      '/events': 'Events & Activities | S.R.I. Educational Institutions',
      '/contact': 'Contact Us | S.R.I. Educational Institutions',
      '/admin': 'Administrator Portal | S.R.I. Educational Institutions',
    };
    document.title = titles[route] || 'SRI College of Pharmacy and Polytechnic';
  }, [route]);

  const navigate = useCallback((nextRoute: PageRoute, instPreselect?: InstitutionName) => {
    if (instPreselect) {
      setPreselectedInstitution(instPreselect);
    }
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/about':
        return <AboutAndTrustPages mode="about" onNavigate={navigate} />;
      case '/trust':
        return <AboutAndTrustPages mode="trust" onNavigate={navigate} />;
      case '/institutions':
        return <InstitutionsOverviewPage liveInstitutions={institutions} onNavigate={navigate} />;
      case '/pharmacy':
        return <PharmacyPages view="overview" onNavigate={navigate} />;
      case '/pharmacy/bpharm':
        return <PharmacyPages view="bpharm" onNavigate={navigate} />;
      case '/pharmacy/dpharm':
        return <PharmacyPages view="dpharm" onNavigate={navigate} />;
      case '/polytechnic':
        return <PolytechnicPages activeDepartmentSlug="overview" onNavigate={navigate} />;
      case '/polytechnic/electrical':
        return <PolytechnicPages activeDepartmentSlug="electrical" onNavigate={navigate} />;
      case '/polytechnic/mechanical':
        return <PolytechnicPages activeDepartmentSlug="mechanical" onNavigate={navigate} />;
      case '/polytechnic/civil':
        return <PolytechnicPages activeDepartmentSlug="civil" onNavigate={navigate} />;
      case '/polytechnic/computer-science':
        return <PolytechnicPages activeDepartmentSlug="computer-science" onNavigate={navigate} />;
      case '/polytechnic/electronics':
        return <PolytechnicPages activeDepartmentSlug="electronics" onNavigate={navigate} />;
      case '/school':
        return <SchoolPage onToast={showToast} />;
      case '/facilities':
        return <FacilitiesPage />;
      case '/admissions':
        return (
          <AdmissionsPage preselectedInstitution={preselectedInstitution} onToast={showToast} />
        );
      case '/gallery':
        return <GalleryPage items={gallery} loading={loadingPublicData} />;
      case '/events':
        return <EventsPage events={events} loading={loadingPublicData} />;
      case '/contact':
        return <ContactPage onToast={showToast} />;
      case '/admin':
        return <AdminDashboardPage onToast={showToast} onDataRefresh={loadPublicData} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333]">
      <Navbar currentRoute={route} onNavigate={(r) => navigate(r)} />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={(r) => navigate(r)} />
      <FloatingActions />
    </div>
  );
}
