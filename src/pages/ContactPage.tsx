import { useState, type FormEvent } from 'react';
import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CAMPUS_CONTACT } from '../data/institutionsData.ts';

interface ContactPageProps {
  onToast: (type: 'success' | 'error', message: string) => void;
}

export function ContactPage({ onToast }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institutionInterest, setInstitutionInterest] = useState('General Campus Enquiry');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receiptId, setReceiptId] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      onToast('error', 'Please enter a valid email address.');
      return;
    }
    if (phone.trim()) {
      const digits = phone.replace(/[\s+\-()]/g, '');
      if (!/^\d{10,15}$/.test(digits)) {
        onToast('error', 'Please enter a valid 10-digit phone number.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          institutionInterest,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast('error', data.error || 'Could not submit your message.');
        return;
      }
      setReceiptId(data.enquiryId);
      onToast('success', data.message);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch {
      onToast('error', 'Network error while sending contact enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-[#102B50] text-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E5B54A]">
            {CAMPUS_CONTACT.management}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold">CONTACT US</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl">
            Unified campus contact office for S.R.I. College of Pharmacy, S.R.I. College of
            Polytechnic, and S.R.I. - International Matric Higher Secondary School.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F2F7FC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Official Contact Details & Campus Directions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-7 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#102B50]">
                  {CAMPUS_CONTACT.brandName}
                </h2>
                <p className="text-xs font-heading font-semibold text-[#16845B] mt-1">
                  Managed by {CAMPUS_CONTACT.management}
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#333333]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#16845B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-heading font-semibold text-[#102B50]">Campus Address</p>
                    <p className="leading-relaxed">
                      {CAMPUS_CONTACT.addressLine1}
                      <br />
                      {CAMPUS_CONTACT.addressLine2}
                      <br />
                      {CAMPUS_CONTACT.addressLine3}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#16845B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-heading font-semibold text-[#102B50]">Mobile</p>
                    <a
                      href={CAMPUS_CONTACT.mobileHref}
                      className="text-[#102B50] font-semibold hover:text-[#16845B] hover:underline tabular-nums"
                    >
                      {CAMPUS_CONTACT.mobileDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#16845B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-heading font-semibold text-[#102B50]">Email Addresses</p>
                    <div>
                      <a
                        href={`mailto:${CAMPUS_CONTACT.emailPrimary}`}
                        className="text-[#102B50] hover:text-[#16845B] hover:underline break-all"
                      >
                        {CAMPUS_CONTACT.emailPrimary}
                      </a>
                    </div>
                    <div>
                      <a
                        href={`mailto:${CAMPUS_CONTACT.emailSecondary}`}
                        className="text-[#102B50] hover:text-[#16845B] hover:underline break-all"
                      >
                        {CAMPUS_CONTACT.emailSecondary}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={CAMPUS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#16845B] text-white text-xs font-heading font-semibold hover:bg-[#126c4b] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Campus Desk</span>
                </a>
                <a
                  href={CAMPUS_CONTACT.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#102B50] text-white text-xs font-heading font-semibold hover:bg-[#193d70] transition-colors"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Campus Location & Google Maps Link Card */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-br from-[#102B50] via-[#183e72] to-[#16845B] p-6 text-white space-y-3">
                <div className="flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-wider text-[#E5B54A]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Campus Location Map · Vandavasi</span>
                </div>
                <p className="font-display text-xl font-bold">
                  Birudhur, Melmaruvathur Road, Vandavasi – 604 408
                </p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Shared campus serving S.R.I. College of Pharmacy, S.R.I. College of Polytechnic,
                  and S.R.I. - International Matric Higher Secondary School.
                </p>
                <div className="pt-1">
                  <a
                    href={CAMPUS_CONTACT.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#E5B54A] text-[#102B50] text-xs font-heading font-semibold hover:bg-[#d8a73a]"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-7 sm:p-8 space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-heading font-semibold uppercase tracking-widest text-[#16845B]">
                Send a Message
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                Contact Enquiry Form
              </h2>
            </div>

            {receiptId && (
              <div className="p-4 rounded-lg bg-[#16845B]/10 border border-[#16845B]/30 text-sm text-[#102B50]">
                Thank you. Your contact reference ID is{' '}
                <strong className="tabular-nums">{receiptId}</strong>.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#F2F7FC] border border-slate-300 text-sm focus:bg-white focus:outline-none focus:border-[#102B50]"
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
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#F2F7FC] border border-slate-300 text-sm focus:bg-white focus:outline-none focus:border-[#102B50]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#F2F7FC] border border-slate-300 text-sm tabular-nums focus:bg-white focus:outline-none focus:border-[#102B50]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                    Institution / Department
                  </label>
                  <select
                    value={institutionInterest}
                    onChange={(e) => setInstitutionInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#F2F7FC] border border-slate-300 text-sm focus:bg-white focus:outline-none focus:border-[#102B50]"
                  >
                    <option value="General Campus Enquiry">General Campus Enquiry</option>
                    <option value="S.R.I. College of Pharmacy">S.R.I. College of Pharmacy</option>
                    <option value="S.R.I. College of Polytechnic">
                      S.R.I. College of Polytechnic
                    </option>
                    <option value="S.R.I. - International Matric Higher Secondary School">
                      S.R.I. - International Matric Higher Secondary School
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject of your enquiry"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#F2F7FC] border border-slate-300 text-sm focus:bg-white focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-[#102B50] mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#F2F7FC] border border-slate-300 text-sm focus:bg-white focus:outline-none focus:border-[#102B50]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-7 py-3 rounded-md bg-[#16845B] text-white font-heading font-semibold text-sm hover:bg-[#126c4b] disabled:opacity-60 transition-colors"
              >
                {submitting ? 'Sending Message...' : 'Send Contact Enquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
