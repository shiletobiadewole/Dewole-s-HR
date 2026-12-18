import React, {useState} from 'react';
import {AlertCircle, ArrowRight, CheckCircle2} from 'lucide-react';
import {EDITABLE_CONTACT_DETAILS} from '../data/dewoleData';
import type {PageRoute} from '../types';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface ContactErrors {
  name?: string;
  email?: string;
  enquiryType?: string;
  message?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({onNavigate}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('Business seeking talent');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [receiptMessage, setReceiptMessage] = useState<string | null>(null);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    setReceiptMessage(null);

    const next: ContactErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!enquiryType) next.enquiryType = 'Please select an enquiry type.';
    if (message.trim().length < 15) {
      next.message = 'Please share a brief message (at least 15 characters).';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          enquiryType,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error || 'Could not submit enquiry.');
        return;
      }
      setReceiptMessage(`${data.message} (Ref: ${data.referenceId})`);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setServerError('Network error while sending your message. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full pt-16">
      <section className="bg-[var(--bg-canvas)] text-[var(--text-primary)] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Warm intro, editable placeholders & direct division routes */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Contact Dewole&apos;s
              </p>
              <h1 className="font-display font-bold text-4xl sm:text-6xl leading-[0.98]">
                Start a conversation.
              </h1>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                Whether you are a business looking for capable talent, an applicant exploring opportunities, or enquiring about Dewole&apos;s Bag, we would love to hear from you.
              </p>
            </div>

            {/* Routes for both audiences */}
            <div className="space-y-3 pt-4 border-t border-[var(--border-hairline)]">
              <a
                href="/apply"
                onClick={(e) => handleLink(e, 'apply')}
                className="w-full min-h-[48px] px-5 py-3 bg-[#E56B6F] text-[#171315] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#ec8185] transition-colors flex items-center justify-between"
              >
                <span>Applying for a Role? Explore Opportunities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setEnquiryType('Business seeking talent');
                  document.getElementById('contact-message')?.focus();
                }}
                className="w-full min-h-[48px] px-5 py-3 border border-[var(--border-strong)] text-[var(--text-primary)] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[var(--bg-elevated)] transition-colors flex items-center justify-between"
              >
                <span>Business Seeking Talent? Brief Us Here</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Editable Placeholder Contact Details */}
            <dl className="space-y-6 pt-6 border-t border-[var(--border-hairline)]">
              {EDITABLE_CONTACT_DETAILS.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {detail.label}
                  </dt>
                  <dd className="mt-1 font-display font-bold text-xl text-[var(--text-primary)]">
                    {detail.value}
                  </dd>
                  <dd className="text-xs text-[var(--text-muted)] mt-0.5">{detail.note}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FBF4E7] text-[#171315] border border-[rgba(23,19,21,0.22)] p-7 sm:p-10 space-y-6">
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#171315]">
                  General &amp; Business Enquiry Form
                </h2>
                <p className="text-sm text-[#4E4548] mt-1">
                  All fields marked with an asterisk (*) are required.
                </p>
              </div>

              {receiptMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 bg-[#171315] text-[#F3E4C9] flex items-start gap-3 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#E56B6F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{receiptMessage}</span>
                </div>
              )}

              {serverError && (
                <div
                  role="alert"
                  className="p-4 bg-[#FEE2E2] border border-[#7F1D1D] text-[#7F1D1D] flex items-start gap-2.5 text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{serverError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-[#171315]">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-err-name' : undefined}
                      className="w-full min-h-[48px] px-4 py-3 bg-white text-[#171315] border border-[rgba(23,19,21,0.34)] focus:border-[#171315] focus:outline-none text-base"
                    />
                    {errors.name && (
                      <p id="contact-err-name" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-[#171315]">
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-err-email' : undefined}
                      className="w-full min-h-[48px] px-4 py-3 bg-white text-[#171315] border border-[rgba(23,19,21,0.34)] focus:border-[#171315] focus:outline-none text-base"
                    />
                    {errors.email && (
                      <p id="contact-err-email" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-type" className="block text-sm font-semibold text-[#171315]">
                    Enquiry Type <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="w-full min-h-[48px] px-4 py-3 bg-white text-[#171315] border border-[rgba(23,19,21,0.34)] focus:border-[#171315] focus:outline-none text-base"
                  >
                    <option value="Business seeking talent">Business seeking talent (Dewole&apos;s HR)</option>
                    <option value="General enquiry">General enquiry</option>
                    <option value="Dewole's Bag enquiry">Dewole&apos;s Bag enquiry</option>
                    <option value="Journal / Editorial">Journal / Editorial</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-[#171315]">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-err-message' : undefined}
                    placeholder="Share how we can help..."
                    className="w-full px-4 py-3 bg-white text-[#171315] placeholder:text-[#4E4548] border border-[rgba(23,19,21,0.34)] focus:border-[#171315] focus:outline-none text-base leading-relaxed"
                  />
                  {errors.message && (
                    <p id="contact-err-message" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto min-w-[220px] min-h-[50px] px-8 py-3 bg-[#171315] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#E56B6F] hover:text-[#171315] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Sending…' : 'Send Enquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
