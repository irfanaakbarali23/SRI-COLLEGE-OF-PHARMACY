import { useState, type FormEvent } from 'react';
import { BookOpen, GraduationCap, Info, Trophy, Users } from 'lucide-react';
import { IMAGES, LOGOS, SCHOOL_FEATURES } from '../data/institutionsData.ts';
import { ImageWithFallback } from '../components/ImageWithFallback.tsx';

interface SchoolPageProps {
  onToast: (type: 'success' | 'error', message: string) => void;
}

export function SchoolPage({ onToast }: SchoolPageProps) {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [classApplyingFor, setClassApplyingFor] = useState('');
  const [previousSchool, setPreviousSchool] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const digits = mobile.replace(/[\s+\-()]/g, '');
    if (!/^\d{10,15}$/.test(digits)) {
      onToast('error', 'Please enter a valid 10-digit parent mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceForm: 'school',
          institution: 'S.R.I. - International Matric Higher Secondary School',
          courseOrClass: classApplyingFor.trim(),
          studentName: studentName.trim(),
          parentName: parentName.trim(),
          mobile: mobile.trim(),
          email: email.trim(),
          previousQualification: previousSchool.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast('error', data.error || 'Could not submit school enquiry.');
        return;
      }
      setSubmittedRef(data.enquiryId);
      onToast('success', data.message);
      setStudentName('');
      setParentName('');
      setMobile('');
      setEmail('');
      setClassApplyingFor('');
      setPreviousSchool('');
      setMessage('');
    } catch {
      onToast('error', 'Network error while submitting school admission enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      {/* School Hero */}
      <section className="bg-gradient-to-br from-[#102B50] to-[#1a3e70] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={LOGOS.polytechnicAndSchool}
                alt="S.R.I. International Matric Higher Secondary School Official Logo"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white p-1 object-contain shadow-lg shrink-0"
              />
              <div className="flex flex-wrap items-center gap-2 text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
                <span>Vandavasi Sambuvarayar Educational Trust</span>
                <span aria-hidden="true">·</span>
                <span>Institution 03</span>
              </div>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              S.R.I. - INTERNATIONAL MATRIC HIGHER SECONDARY SCHOOL
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              S.R.I. - International Matric Higher Secondary School is committed to supporting
              students through quality school education, academic learning, discipline, knowledge
              development, and overall growth.
            </p>
            <div className="pt-2">
              <a
                href="#school-admission-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#E5B54A] text-[#102B50] font-heading font-semibold text-sm hover:bg-[#d8a73a] transition-colors"
              >
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Enquire for School Admission</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 h-72 rounded-xl overflow-hidden border border-white/20">
            <ImageWithFallback
              src={IMAGES.academicBuildingGrounds}
              alt="S.R.I. - International Matric Higher Secondary School campus building in Birudhur, Vandavasi"
            />
          </div>
        </div>
      </section>

      {/* School Section Features (8 Requested Cards) */}
      <section className="py-16 bg-[#F2F7FC] border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
              Holistic School Environment
            </p>
            <h2 className="font-display text-3xl font-bold text-[#102B50]">
              School Focus &amp; Student Development
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SCHOOL_FEATURES.map((feat, idx) => (
              <div
                key={feat.title}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-heading font-bold text-[#16845B] tabular-nums">
                    0{idx + 1}
                  </span>
                  {idx % 3 === 0 ? (
                    <BookOpen className="w-4 h-4 text-[#102B50]" aria-hidden="true" />
                  ) : idx % 3 === 1 ? (
                    <Users className="w-4 h-4 text-[#16845B]" aria-hidden="true" />
                  ) : (
                    <Trophy className="w-4 h-4 text-[#E5B54A]" aria-hidden="true" />
                  )}
                </div>
                <h3 className="font-heading text-base font-bold text-[#102B50]">{feat.title}</h3>
                <p className="text-sm text-[#333333]/85 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>

          {/* Transparent Editable Placeholder Notice */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <p className="text-xs font-heading font-semibold uppercase tracking-wider text-slate-500">
                Class Availability
              </p>
              <p className="text-sm text-[#102B50] font-medium">
                To be confirmed by school administration for the current academic year.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-heading font-semibold uppercase tracking-wider text-slate-500">
                Curriculum &amp; Recognition
              </p>
              <p className="text-sm text-[#102B50] font-medium">
                Official curriculum specifications and recognition details available at campus
                office.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-heading font-semibold uppercase tracking-wider text-slate-500">
                Fee Structure &amp; Results
              </p>
              <p className="text-sm text-[#102B50] font-medium">
                Fee details and verified academic records provided directly upon parent enquiry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated School Admission Enquiry Form */}
      <section id="school-admission-form" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2 text-center">
            <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
              Parent &amp; Student Enquiry
            </p>
            <h2 className="font-display text-3xl font-bold text-[#102B50]">
              School Admission Enquiry
            </h2>
            <p className="text-sm text-slate-600">
              Submit your child&apos;s admission enquiry for S.R.I. - International Matric Higher
              Secondary School.
            </p>
          </div>

          {submittedRef && (
            <div className="p-4 rounded-lg bg-[#16845B]/10 border border-[#16845B]/30 text-sm text-[#102B50]">
              Enquiry recorded with reference <strong className="tabular-nums">{submittedRef}</strong>
              . The school admissions office will contact you shortly.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="bg-[#F2F7FC] rounded-xl border border-slate-200 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Student Name *
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter student full name"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Parent Name *
                </label>
                <input
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Enter parent or guardian name"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Parent Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Class Applying For *
                </label>
                <input
                  type="text"
                  required
                  value={classApplyingFor}
                  onChange={(e) => setClassApplyingFor(e.target.value)}
                  placeholder="Enter intended grade / class"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Previous School
                </label>
                <input
                  type="text"
                  value={previousSchool}
                  onChange={(e) => setPreviousSchool(e.target.value)}
                  placeholder="Previous school name (if applicable)"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                Message
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Any specific questions regarding school admission..."
                className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Info className="w-4 h-4 text-[#102B50]" aria-hidden="true" />
                <span>Campus: Birudhur, Vandavasi – 604 408</span>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-md bg-[#16845B] text-white font-heading font-semibold text-sm hover:bg-[#126c4b] disabled:opacity-60 transition-colors"
              >
                {submitting ? 'Submitting...' : 'Enquire for School Admission'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
