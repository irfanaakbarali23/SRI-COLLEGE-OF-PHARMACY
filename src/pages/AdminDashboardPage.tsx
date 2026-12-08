import { useState, useEffect, useCallback, type FormEvent } from 'react';
import {
  Building2,
  Calendar,
  Eye,
  Image as ImageIcon,
  Lock,
  LogOut,
  Mail,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { IMAGES } from '../data/institutionsData.ts';
import type {
  AdmissionEnquiry,
  ContactEnquiry,
  EnquiryStatus,
  EventCategory,
  EventItem,
  GalleryCategory,
  GalleryImageItem,
  InstitutionRecord,
} from '../shared/types.ts';

interface AdminDashboardPageProps {
  onToast: (type: 'success' | 'error', message: string) => void;
  onDataRefresh: () => void;
}

const STATUS_OPTIONS: EnquiryStatus[] = ['New', 'Under Review', 'Contacted', 'Completed'];

const EVENT_CATEGORIES: EventCategory[] = [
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

const GALLERY_CATEGORIES: GalleryCategory[] = [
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

export function AdminDashboardPage({ onToast, onDataRefresh }: AdminDashboardPageProps) {
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<{ configured: boolean; envConfigured: boolean } | null>(
    null
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<
    'admissions' | 'contacts' | 'events' | 'gallery' | 'institutions'
  >('admissions');

  const [enquiries, setEnquiries] = useState<AdmissionEnquiry[]>([]);
  const [institutionFilter, setInstitutionFilter] = useState('All');
  const [selectedEnquiry, setSelectedEnquiry] = useState<AdmissionEnquiry | null>(null);

  const [contacts, setContacts] = useState<ContactEnquiry[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [gallery, setGallery] = useState<GalleryImageItem[]>([]);
  const [institutions, setInstitutions] = useState<InstitutionRecord[]>([]);

  // Event form state
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [evTitle, setEvTitle] = useState('');
  const [evCategory, setEvCategory] = useState<EventCategory>('Pharmacy Events');
  const [evInstitution, setEvInstitution] = useState('S.R.I. College of Pharmacy');
  const [evDate, setEvDate] = useState('2026-09-01');
  const [evDesc, setEvDesc] = useState('');
  const [evDetails, setEvDetails] = useState('');
  const [evImageUrl, setEvImageUrl] = useState<string>(IMAGES.pharmacyLab);

  // Gallery form state
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryCategory>('Campus');
  const [galCaption, setGalCaption] = useState('');
  const [galImageUrl, setGalImageUrl] = useState<string>(IMAGES.campusMainGate);
  const [galIsIllustrative, setGalIsIllustrative] = useState(false);

  // Institution editor state
  const [editInstSlug, setEditInstSlug] = useState<'pharmacy' | 'polytechnic' | 'school'>(
    'pharmacy'
  );
  const [instTagline, setInstTagline] = useState('');
  const [instDesc, setInstDesc] = useState('');
  const [instPrograms, setInstPrograms] = useState('');
  const [instAffiliation, setInstAffiliation] = useState('');

  useEffect(() => {
    fetch('/api/admin/auth-status')
      .then((r) => r.json())
      .then((d) => setAuthStatus(d))
      .catch(() => setAuthStatus({ configured: true, envConfigured: false }));
  }, []);

  const fetchAllAdminData = useCallback(
    async (token: string) => {
      const headers = { Authorization: `Bearer ${token}` };
      try {
        const [admRes, cntRes, evtRes, galRes, instRes] = await Promise.all([
          fetch('/api/admin/enquiries', { headers }),
          fetch('/api/admin/contacts', { headers }),
          fetch('/api/events'),
          fetch('/api/gallery'),
          fetch('/api/institutions'),
        ]);
        if (admRes.status === 401) {
          setAuthToken(null);
          onToast('error', 'Administrator session expired. Please sign in again.');
          return;
        }
        const [admData, cntData, evtData, galData, instData] = await Promise.all([
          admRes.json(),
          cntRes.json(),
          evtRes.json(),
          galRes.json(),
          instRes.json(),
        ]);
        setEnquiries(Array.isArray(admData) ? admData : []);
        setContacts(Array.isArray(cntData) ? cntData : []);
        setEvents(Array.isArray(evtData) ? evtData : []);
        setGallery(Array.isArray(galData) ? galData : []);
        if (Array.isArray(instData)) {
          setInstitutions(instData);
          const current = instData.find((i: InstitutionRecord) => i.slug === editInstSlug) || instData[0];
          if (current) {
            setInstTagline(current.tagline);
            setInstDesc(current.description);
            setInstPrograms(current.programsSummary);
            setInstAffiliation(current.affiliationOrBoardNote);
          }
        }
      } catch {
        onToast('error', 'Failed to load administrative records.');
      }
    },
    [editInstSlug, onToast]
  );

  useEffect(() => {
    if (authToken) {
      fetchAllAdminData(authToken);
    }
  }, [authToken, fetchAllAdminData]);

  const handleBootstrap = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      onToast('error', 'Choose a password of at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      onToast('error', 'Passwords do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast('error', data.error || 'Setup failed.');
        return;
      }
      setAuthToken(data.token);
      setAuthStatus({ configured: true, envConfigured: false });
      setPassword('');
      setConfirmPassword('');
      onToast('success', 'Administrator password set and signed in.');
    } catch {
      onToast('error', 'Network error during administrator setup.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast('error', data.error || 'Invalid credentials.');
        return;
      }
      setAuthToken(data.token);
      setPassword('');
      onToast('success', 'Signed in to S.R.I. Administrator Dashboard.');
    } catch {
      onToast('error', 'Network error while signing in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setEnquiries((prev) => prev.map((e) => (e.id === id ? updated : e)));
      if (selectedEnquiry?.id === id) setSelectedEnquiry(updated);
      onToast('success', `Enquiry ${id} updated to ${status}.`);
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
      onToast('success', `Enquiry ${id} removed.`);
    }
  };

  const updateContactStatus = async (id: string, status: EnquiryStatus) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/contacts/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setContacts((prev) => prev.map((c) => (c.id === id ? updated : c)));
      onToast('success', `Contact enquiry ${id} updated to ${status}.`);
    }
  };

  const handleSaveEvent = async (e: FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    const url = editingEventId ? `/api/admin/events/${editingEventId}` : '/api/admin/events';
    const method = editingEventId ? 'PATCH' : 'POST';
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        title: evTitle,
        category: evCategory,
        institution: evInstitution,
        eventDate: evDate,
        description: evDesc,
        fullDetails: evDetails || evDesc,
        imageUrl: evImageUrl,
        isIllustrative: evImageUrl.startsWith('/src/assets/'),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      onToast('error', data.error || 'Could not save event.');
      return;
    }
    onToast('success', editingEventId ? 'Event updated.' : 'New event published.');
    setEditingEventId(null);
    setEvTitle('');
    setEvDesc('');
    setEvDetails('');
    await fetchAllAdminData(authToken);
    onDataRefresh();
  };

  const handleDeleteEvent = async (id: string) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/events/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      setEvents((prev) => prev.filter((e) => e.id !== id));
      onToast('success', 'Event deleted.');
      onDataRefresh();
    }
  };

  const handleAddGallery = async (e: FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    const res = await fetch('/api/admin/gallery', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        title: galTitle,
        category: galCategory,
        caption: galCaption,
        imageUrl: galImageUrl,
        isIllustrative: galIsIllustrative,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      onToast('error', data.error || 'Could not add gallery photo.');
      return;
    }
    onToast('success', 'Gallery image added.');
    setGalTitle('');
    setGalCaption('');
    await fetchAllAdminData(authToken);
    onDataRefresh();
  };

  const handleDeleteGallery = async (id: string) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/gallery/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      setGallery((prev) => prev.filter((g) => g.id !== id));
      onToast('success', 'Gallery item deleted.');
      onDataRefresh();
    }
  };

  const handleSelectInstitutionEdit = (slug: 'pharmacy' | 'polytechnic' | 'school') => {
    setEditInstSlug(slug);
    const found = institutions.find((i) => i.slug === slug);
    if (found) {
      setInstTagline(found.tagline);
      setInstDesc(found.description);
      setInstPrograms(found.programsSummary);
      setInstAffiliation(found.affiliationOrBoardNote);
    }
  };

  const handleSaveInstitution = async (e: FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    const res = await fetch(`/api/admin/institutions/${editInstSlug}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        tagline: instTagline,
        description: instDesc,
        programsSummary: instPrograms,
        affiliationOrBoardNote: instAffiliation,
      }),
    });
    if (!res.ok) {
      onToast('error', 'Failed to update institution information.');
      return;
    }
    onToast('success', 'Institution information updated.');
    await fetchAllAdminData(authToken);
    onDataRefresh();
  };

  if (!authToken) {
    return (
      <div className="bg-[#F2F7FC] min-h-[75vh] py-16 px-4 flex items-center justify-center">
        <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-8 space-y-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-[#102B50] text-[#E5B54A] flex items-center justify-center">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#102B50]">
                Administrator Portal
              </h1>
              <p className="text-xs text-slate-500">S.R.I. Educational Institutions</p>
            </div>
          </div>

          {authStatus === null ? (
            <p className="text-sm text-slate-500">Checking administrator configuration...</p>
          ) : !authStatus.configured ? (
            <form onSubmit={handleBootstrap} className="space-y-4">
              <div className="p-3.5 rounded-lg bg-[#F2F7FC] border border-slate-200 text-xs text-[#102B50] leading-relaxed">
                <strong>First-Run Setup:</strong> Create the administrator password to protect
                student/parent enquiries and manage campus events and gallery items.
              </div>
              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  New Administrator Password (min. 8 characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>
              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-md bg-[#16845B] text-white font-heading font-semibold text-sm hover:bg-[#126c4b] disabled:opacity-60"
              >
                {authLoading ? 'Configuring...' : 'Set Administrator Password & Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <p className="text-sm text-slate-600">
                Sign in to review admission enquiries, contact messages, events, gallery images, and
                institutional details.
              </p>
              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Administrator Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter administrator password"
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-md bg-[#102B50] text-white font-heading font-semibold text-sm hover:bg-[#193d70] disabled:opacity-60"
              >
                {authLoading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const filteredEnquiries =
    institutionFilter === 'All'
      ? enquiries
      : enquiries.filter((e) => e.institution === institutionFilter);

  return (
    <div className="bg-[#F2F7FC] min-h-[80vh]">
      <section className="bg-[#102B50] text-white py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
              Protected Management Console
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              S.R.I. Administrator Dashboard
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setAuthToken(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 text-xs font-heading font-semibold"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Dashboard Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'admissions', label: `Admissions (${enquiries.length})`, icon: Users },
            { id: 'contacts', label: `Contacts (${contacts.length})`, icon: Mail },
            { id: 'events', label: `Events (${events.length})`, icon: Calendar },
            { id: 'gallery', label: `Gallery (${gallery.length})`, icon: ImageIcon },
            { id: 'institutions', label: 'Institutions Info', icon: Building2 },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-heading font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#102B50] text-white'
                    : 'bg-white text-[#333333] border border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. Admission Enquiries */}
        {activeTab === 'admissions' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-heading text-lg font-bold text-[#102B50]">
                Admission Enquiries
              </h2>
              <select
                value={institutionFilter}
                onChange={(e) => setInstitutionFilter(e.target.value)}
                className="px-3.5 py-2 rounded-md border border-slate-300 text-xs font-medium bg-white"
              >
                <option value="All">All Institutions</option>
                <option value="S.R.I. College of Pharmacy">S.R.I. College of Pharmacy</option>
                <option value="S.R.I. College of Polytechnic">S.R.I. College of Polytechnic</option>
                <option value="S.R.I. - International Matric Higher Secondary School">
                  S.R.I. - International Matric Higher Secondary School
                </option>
              </select>
            </div>

            {filteredEnquiries.length === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                No admission enquiries recorded for this filter yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-heading uppercase text-slate-500">
                      <th className="py-3 pr-4">Ref</th>
                      <th className="py-3 pr-4">Student &amp; Parent</th>
                      <th className="py-3 pr-4">Institution</th>
                      <th className="py-3 pr-4">Course / Class</th>
                      <th className="py-3 pr-4">Mobile</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredEnquiries.map((enq) => (
                      <tr key={enq.id}>
                        <td className="py-3 pr-4 font-mono text-xs tabular-nums text-slate-600">
                          {enq.id}
                        </td>
                        <td className="py-3 pr-4">
                          <div className="font-semibold text-[#102B50]">{enq.studentName}</div>
                          <div className="text-xs text-slate-500">Parent: {enq.parentName}</div>
                        </td>
                        <td className="py-3 pr-4 text-xs font-medium">{enq.institution}</td>
                        <td className="py-3 pr-4 text-xs">{enq.courseOrClass}</td>
                        <td className="py-3 pr-4 text-xs tabular-nums">{enq.mobile}</td>
                        <td className="py-3 pr-4">
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                            }
                            className="px-2.5 py-1 rounded border border-slate-300 text-xs bg-white"
                          >
                            {STATUS_OPTIONS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedEnquiry(enq)}
                            aria-label="View student details"
                            className="p-1.5 rounded bg-[#F2F7FC] text-[#102B50] hover:bg-slate-200"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteEnquiry(enq.id)}
                            aria-label="Delete enquiry"
                            className="p-1.5 rounded bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* 2. Contact Enquiries */}
        {activeTab === 'contacts' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
            <h2 className="font-heading text-lg font-bold text-[#102B50]">Contact Enquiries</h2>
            {contacts.length === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                No contact enquiries submitted yet.
              </p>
            ) : (
              <div className="space-y-4">
                {contacts.map((cnt) => (
                  <div
                    key={cnt.id}
                    className="p-5 rounded-lg bg-[#F2F7FC] border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500 tabular-nums">
                        {cnt.id} · {cnt.institutionInterest} · {cnt.createdAt.slice(0, 10)}
                      </div>
                      <div className="font-heading font-bold text-[#102B50]">
                        {cnt.name} — {cnt.subject}
                      </div>
                      <div className="text-xs text-slate-600">
                        {cnt.email} {cnt.phone ? `· ${cnt.phone}` : ''}
                      </div>
                      <p className="text-sm text-[#333333] pt-1">{cnt.message}</p>
                    </div>
                    <select
                      value={cnt.status}
                      onChange={(e) => updateContactStatus(cnt.id, e.target.value as EnquiryStatus)}
                      className="px-3 py-1.5 rounded border border-slate-300 text-xs bg-white self-start"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. Manage Events */}
        {activeTab === 'events' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveEvent}
              className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-4"
            >
              <h2 className="font-heading text-lg font-bold text-[#102B50]">
                {editingEventId ? 'Update Event' : 'Add New Event'}
              </h2>
              <div>
                <label className="block text-xs font-semibold mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  value={evTitle}
                  onChange={(e) => setEvTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Category</label>
                  <select
                    value={evCategory}
                    onChange={(e) => setEvCategory(e.target.value as EventCategory)}
                    className="w-full px-3 py-2 rounded border border-slate-300 text-xs bg-white"
                  >
                    {EVENT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={evDate}
                    onChange={(e) => setEvDate(e.target.value)}
                    className="w-full px-3 py-2 rounded border border-slate-300 text-xs tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Institution</label>
                <input
                  type="text"
                  value={evInstitution}
                  onChange={(e) => setEvInstitution(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Image Path / URL</label>
                <input
                  type="text"
                  value={evImageUrl}
                  onChange={(e) => setEvImageUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Short Description *</label>
                <textarea
                  rows={2}
                  required
                  value={evDesc}
                  onChange={(e) => setEvDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Full Details</label>
                <textarea
                  rows={3}
                  value={evDetails}
                  onChange={(e) => setEvDetails(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-md bg-[#16845B] text-white text-xs font-heading font-semibold"
                >
                  {editingEventId ? 'Save Changes' : 'Publish Event'}
                </button>
                {editingEventId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingEventId(null);
                      setEvTitle('');
                      setEvDesc('');
                      setEvDetails('');
                    }}
                    className="px-4 py-2.5 rounded-md border border-slate-300 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#102B50]">Published Events</h2>
              <div className="space-y-3">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-4 rounded-lg bg-[#F2F7FC] border border-slate-200 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-[#16845B] font-semibold">
                        {ev.category} · {ev.eventDate}
                      </div>
                      <div className="font-heading font-bold text-sm text-[#102B50]">
                        {ev.title}
                      </div>
                      <p className="text-xs text-slate-600">{ev.description}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingEventId(ev.id);
                          setEvTitle(ev.title);
                          setEvCategory(ev.category);
                          setEvInstitution(ev.institution);
                          setEvDate(ev.eventDate);
                          setEvDesc(ev.description);
                          setEvDetails(ev.fullDetails);
                          setEvImageUrl(ev.imageUrl);
                        }}
                        className="px-3 py-1.5 rounded bg-white border border-slate-300 text-xs font-semibold text-[#102B50]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteEvent(ev.id)}
                        className="p-1.5 rounded bg-red-50 text-red-700"
                        aria-label="Delete event"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. Manage Gallery */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddGallery}
              className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 space-y-4"
            >
              <h2 className="font-heading text-lg font-bold text-[#102B50]">
                Add Gallery Photograph
              </h2>
              <div>
                <label className="block text-xs font-semibold mb-1">Photo Title *</label>
                <input
                  type="text"
                  required
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select
                  value={galCategory}
                  onChange={(e) => setGalCategory(e.target.value as GalleryCategory)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-xs bg-white"
                >
                  {GALLERY_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Image URL *</label>
                <input
                  type="text"
                  required
                  value={galImageUrl}
                  onChange={(e) => setGalImageUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Caption</label>
                <textarea
                  rows={2}
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={galIsIllustrative}
                  onChange={(e) => setGalIsIllustrative(e.target.checked)}
                />
                <span>Mark as illustrative placeholder</span>
              </label>
              <button
                type="submit"
                className="w-full py-2.5 rounded-md bg-[#16845B] text-white text-xs font-heading font-semibold"
              >
                Add to Gallery
              </button>
            </form>

            <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="font-heading text-lg font-bold text-[#102B50] mb-4">
                Gallery Collection
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {gallery.map((g) => (
                  <div
                    key={g.id}
                    className="p-3 rounded-lg bg-[#F2F7FC] border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#16845B]">{g.category}</div>
                      <div className="font-heading font-bold text-sm text-[#102B50] truncate">
                        {g.title}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(g.id)}
                      aria-label="Delete gallery item"
                      className="p-2 rounded bg-red-50 text-red-700 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. Institution & Course Information */}
        {activeTab === 'institutions' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {(['pharmacy', 'polytechnic', 'school'] as const).map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => handleSelectInstitutionEdit(slug)}
                  className={`px-4 py-2 rounded-md text-xs font-heading font-semibold capitalize ${
                    editInstSlug === slug
                      ? 'bg-[#102B50] text-white'
                      : 'bg-[#F2F7FC] text-[#102B50]'
                  }`}
                >
                  {slug === 'pharmacy'
                    ? '1. S.R.I. College of Pharmacy'
                    : slug === 'polytechnic'
                    ? '2. S.R.I. College of Polytechnic'
                    : '3. S.R.I. International Matric School'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSaveInstitution} className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-xs font-semibold mb-1">Tagline</label>
                <input
                  type="text"
                  value={instTagline}
                  onChange={(e) => setInstTagline(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Institutional Description</label>
                <textarea
                  rows={3}
                  value={instDesc}
                  onChange={(e) => setInstDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Programs Summary</label>
                <input
                  type="text"
                  value={instPrograms}
                  onChange={(e) => setInstPrograms(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Affiliation / Verification Notice
                </label>
                <textarea
                  rows={3}
                  value={instAffiliation}
                  onChange={(e) => setInstAffiliation(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-md bg-[#16845B] text-white text-xs font-heading font-semibold"
              >
                Update Institution Record
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Student Detail Modal */}
      {selectedEnquiry && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 border border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-[#102B50]">
                Enquiry Details ({selectedEnquiry.id})
              </h3>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                aria-label="Close student details"
                className="p-1.5 rounded hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Student Name</dt>
                <dd className="font-semibold text-[#102B50]">{selectedEnquiry.studentName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Parent / Guardian</dt>
                <dd className="font-semibold text-[#102B50]">{selectedEnquiry.parentName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Mobile</dt>
                <dd className="tabular-nums">{selectedEnquiry.mobile}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Email</dt>
                <dd className="break-all">{selectedEnquiry.email}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Institution</dt>
                <dd className="font-semibold text-[#16845B]">{selectedEnquiry.institution}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Course / Department / Class</dt>
                <dd>{selectedEnquiry.courseOrClass}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Previous Qualification / School</dt>
                <dd>{selectedEnquiry.previousQualification || 'Not provided'}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Message</dt>
                <dd className="text-slate-700">{selectedEnquiry.message || 'No message'}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
