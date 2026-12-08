import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, FlaskConical, GraduationCap, Wrench } from 'lucide-react';
import type { InstitutionName } from '../shared/types.ts';

interface AdmissionsPageProps {
  preselectedInstitution?: InstitutionName;
  onToast: (type: 'success' | 'error', message: string) => void;
}

const INSTITUTION_OPTIONS: InstitutionName[] = [
  'S.R.I. College of Pharmacy',
  'S.R.I. College of Polytechnic',
  'S.R.I. - International Matric Higher Secondary School',
];

const COURSE_OPTIONS_BY_INSTITUTION: Record<InstitutionName, string[]> = {
  'S.R.I. College of Pharmacy': [
    'Bachelor of Pharmacy (B.Pharm) — 4 Years Regular',
    'Bachelor of Pharmacy (B.Pharm) — 3 Years Lateral Entry (D.Pharm Holders)',
    'Diploma in Pharmacy (D.Pharm)',
  ],
  'S.R.I. College of Polytechnic': [
    'Electrical Department',
    'Mechanical Department',
    'Civil Department',
    'Computer Science Department',
    'Electronics Department',
  ],
  'S.R.I. - International Matric Higher Secondary School': [
    'Primary School Admission Enquiry (Class to be confirmed)',
    'Middle School Admission Enquiry (Class to be confirmed)',
    'High School Admission Enquiry (Class to be confirmed)',
    'Higher Secondary Admission Enquiry (Class to be confirmed)',
    'Specify Exact Class in Message',
  ],
};

export function AdmissionsPage({ preselectedInstitution, onToast }: AdmissionsPageProps) {
  const [institution, setInstitution] = useState<InstitutionName>(
    preselectedInstitution || 'S.R.I. College of Pharmacy'
  );
  const [courseOrClass, setCourseOrClass] = useState(
    COURSE_OPTIONS_BY_INSTITUTION[preselectedInstitution || 'S.R.I. College of Pharmacy'][0]
  );
  const [customSchoolClass, setCustomSchoolClass] = useState('');
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [previousQualification, setPreviousQualification] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    id: string;
    institution: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedInstitution) {
      setInstitution(preselectedInstitution);
      setCourseOrClass(COURSE_OPTIONS_BY_INSTITUTION[preselectedInstitution][0]);
    }
  }, [preselectedInstitution]);

  const handleInstitutionChange = (next: InstitutionName) => {
    setInstitution(next);
    setCourseOrClass(COURSE_OPTIONS_BY_INSTITUTION[next][0]);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const digits = mobile.replace(/[\s+\-()]/g, '');
    if (!/^\d{10,15}$/.test(digits)) {
      onToast('error', 'Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      onToast('error', 'Please enter a valid email address.');
      return;
    }

    const finalCourseOrClass =
      institution === 'S.R.I. - International Matric Higher Secondary School' &&
      customSchoolClass.trim()
        ? customSchoolClass.trim()
        : courseOrClass;

    setSubmitting(true);
    try {
      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceForm: 'common',
          institution,
          courseOrClass: finalCourseOrClass,
          studentName: studentName.trim(),
          parentName: parentName.trim(),
          mobile: mobile.trim(),
          email: email.trim(),
          previousQualification: previousQualification.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast('error', data.error || 'Submission failed. Please check all required fields.');
        return;
      }

      setSubmittedReceipt({ id: data.enquiryId, institution: data.institution });
      onToast('success', data.message);
      setStudentName('');
      setParentName('');
      setMobile('');
      setEmail('');
      setPreviousQualification('');
      setCustomSchoolClass('');
      setMessage('');
    } catch {
      onToast('error', 'Network error while submitting admission enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#102B50] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
            S.R.I. Educational Institutions · Vandavasi
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold">
            ADMISSIONS OPEN – BUILD YOUR FUTURE WITH S.R.I. EDUCATIONAL INSTITUTIONS
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl">
            Select your preferred institution below to explore eligibility and submit an official
            admission enquiry.
          </p>
        </div>
      </section>

      {/* Three Separate Admission Paths */}
      <section className="py-12 bg-[#F2F7FC] border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. Pharmacy Admissions */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#16845B]">
                <FlaskConical className="w-4 h-4" />
                <span>1. Pharmacy Admissions</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#102B50]">
                S.R.I. College of Pharmacy
              </h2>
              <ul className="space-y-1.5 text-sm text-[#333333]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                  <span>B.Pharm (4 Years Regular | 3 Years Lateral Entry)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                  <span>D.Pharm (Diploma in Pharmacy)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16845B] shrink-0 mt-0.5" />
                  <span>12th Std with Physics, Chemistry &amp; Math/Biology</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                handleInstitutionChange('S.R.I. College of Pharmacy');
                document.getElementById('common-admission-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-2.5 rounded-md bg-[#16845B] text-white text-xs font-heading font-semibold hover:bg-[#126c4b] transition-colors"
            >
              Enquire for Pharmacy
            </button>
          </div>

          {/* 2. Polytechnic Admissions */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#102B50]">
                <Wrench className="w-4 h-4" />
                <span>2. Polytechnic Admissions</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#102B50]">
                S.R.I. College of Polytechnic
              </h2>
              <ul className="space-y-1.5 text-sm text-[#333333]">
                {['Electrical', 'Mechanical', 'Civil', 'Computer Science', 'Electronics'].map(
                  (dept) => (
                    <li key={dept} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" />
                      <span>{dept} Department</span>
                    </li>
                  )
                )}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                handleInstitutionChange('S.R.I. College of Polytechnic');
                document.getElementById('common-admission-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-2.5 rounded-md bg-[#102B50] text-white text-xs font-heading font-semibold hover:bg-[#193d70] transition-colors"
            >
              Enquire for Polytechnic
            </button>
          </div>

          {/* 3. School Admissions */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#9a6b0e]">
                <GraduationCap className="w-4 h-4" />
                <span>3. School Admissions</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#102B50]">
                S.R.I. - International Matric Higher Secondary School
              </h2>
              <ul className="space-y-1.5 text-sm text-[#333333]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E5B54A] shrink-0 mt-0.5" />
                  <span>Class selection enquiry</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E5B54A] shrink-0 mt-0.5" />
                  <span>Parent &amp; guardian consultation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E5B54A] shrink-0 mt-0.5" />
                  <span>Supportive school environment</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                handleInstitutionChange('S.R.I. - International Matric Higher Secondary School');
                document.getElementById('common-admission-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-2.5 rounded-md bg-[#E5B54A] text-[#102B50] text-xs font-heading font-semibold hover:bg-[#d8a73a] transition-colors"
            >
              Enquire for School
            </button>
          </div>
        </div>
      </section>

      {/* Common Admission Form */}
      <section id="common-admission-form" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
              Unified Admission Enquiry
            </p>
            <h2 className="font-display text-3xl font-bold text-[#102B50]">
              Common Admission Form
            </h2>
            <p className="text-sm text-slate-600">
              Select an institution to dynamically load its courses, departments, or class options.
            </p>
          </div>

          {submittedReceipt && (
            <div className="p-5 rounded-lg bg-[#16845B]/10 border border-[#16845B]/30 text-sm text-[#102B50] space-y-1">
              <p className="font-heading font-bold">
                Admission Enquiry Submitted ({submittedReceipt.id})
              </p>
              <p>
                Recorded for <strong>{submittedReceipt.institution}</strong>. Our campus admissions
                team will follow up with you shortly.
              </p>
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
                  placeholder="Student full name"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Parent / Guardian Name *
                </label>
                <input
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Parent or guardian name"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Institution Selection *
                </label>
                <select
                  value={institution}
                  onChange={(e) => handleInstitutionChange(e.target.value as InstitutionName)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                >
                  {INSTITUTION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Course / Department / Class *
                </label>
                <select
                  value={courseOrClass}
                  onChange={(e) => setCourseOrClass(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                >
                  {COURSE_OPTIONS_BY_INSTITUTION[institution].map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {institution === 'S.R.I. - International Matric Higher Secondary School' && (
              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Specific Class Applying For (Optional)
                </label>
                <input
                  type="text"
                  value={customSchoolClass}
                  onChange={(e) => setCustomSchoolClass(e.target.value)}
                  placeholder="Enter exact class/grade if known"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                Previous Qualification
              </label>
              <input
                type="text"
                value={previousQualification}
                onChange={(e) => setPreviousQualification(e.target.value)}
                placeholder="e.g. 12th Standard (Physics, Chemistry, Biology/Maths), 10th Standard, D.Pharm, or Previous School"
                className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                Message
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share any questions regarding eligibility, course details, or campus visit..."
                className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#102B50]"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-600">
                All enquiries are securely stored for review by the S.R.I. admissions office.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="px-7 py-3 rounded-md bg-[#16845B] text-white font-heading font-semibold text-sm hover:bg-[#126c4b] disabled:opacity-60 transition-colors"
              >
                {submitting ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
