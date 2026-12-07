import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CV_PDF_PATH, PERSONAL_INFO, REFERENCES } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenCvModal: () => void;
}

export default function ContactSection({ onOpenCvModal }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Backend Architecture & Java');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Verified References Section */}
      <section
        id="references"
        className="py-20 border-t border-slate-200 dark:border-zinc-800/80"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 tracking-wide">
              04. Professional References
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
              Direct engineering and leadership contacts
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {REFERENCES.map((ref) => {
              const isCopied = copiedKey === ref.name;
              return (
                <div
                  key={ref.name}
                  className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      {ref.organization}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-zinc-50">
                      {ref.name}
                    </h3>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                    <a
                      href={`tel:${ref.phone.replace(/\s+/g, '')}`}
                      className="font-mono-tech text-sm text-slate-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {ref.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue(ref.name, ref.phone)}
                      aria-label={`Copy phone number for ${ref.name}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Direct Channels Section */}
      <section
        id="contact"
        className="py-20 border-t border-slate-200 dark:border-zinc-800/80"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Contact Info */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400 tracking-wide">
                05. Contact & Availability
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
                Let&apos;s build reliable backend systems together
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-300">
                Available for senior backend engineering roles, microservice architecture consulting, API integration, and fintech system delivery.
              </p>

              <div className="mt-8 space-y-4 border-t border-slate-200 dark:border-zinc-800 pt-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-slate-400 dark:text-zinc-500 shrink-0" />
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-medium text-slate-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('email', PERSONAL_INFO.email)}
                    className="text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100"
                  >
                    {copiedKey === 'email' ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-slate-400 dark:text-zinc-500 shrink-0" />
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                      className="font-mono-tech font-medium text-slate-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('phone', PERSONAL_INFO.phone)}
                    className="text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100"
                  >
                    {copiedKey === 'phone' ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-zinc-400">
                  <MapPin className="w-4 h-4 text-slate-400 dark:text-zinc-500 shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>

              {/* External Profiles & CV PDF */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-zinc-800 flex flex-wrap gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-slate-800 dark:text-zinc-200 hover:border-slate-400 dark:hover:border-zinc-600 transition-colors"
                >
                  LinkedIn <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-slate-800 dark:text-zinc-200 hover:border-slate-400 dark:hover:border-zinc-600 transition-colors"
                >
                  GitHub <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PERSONAL_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-slate-800 dark:text-zinc-200 hover:border-slate-400 dark:hover:border-zinc-600 transition-colors"
                >
                  codeguru-pro.com <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onOpenCvModal}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-slate-800 dark:text-zinc-200 hover:border-blue-500 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  Preview CV
                </button>
                <a
                  href={CV_PDF_PATH}
                  download="Sangwa_Emmanuel_CV.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download CV
                </a>
              </div>
            </div>

            {/* Right Interactive Inquiry Form */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <div className="w-11 h-11 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-zinc-50">
                    Message prepared for {PERSONAL_INFO.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-zinc-300">
                    Thank you, {name}. You can also launch your email client directly with your inquiry pre-filled or reach Sangwa at{' '}
                    <span className="font-mono-tech text-slate-900 dark:text-zinc-100">
                      {PERSONAL_INFO.email}
                    </span>
                    .
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                        `Portfolio Inquiry: ${topic}`
                      )}&body=${encodeURIComponent(
                        `From: ${name} (${email})\n\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-blue-600 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-zinc-50">
                      Send a direct inquiry
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                      Discuss backend engineering roles, fintech APIs, or technical leadership.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                    >
                      Focus Area
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
                    >
                      <option value="Backend Architecture & Java">
                        Backend Architecture & Java
                      </option>
                      <option value="Fintech, MoMo & USSD Integrations">
                        Fintech, MoMo & USSD Integrations
                      </option>
                      <option value="Full-Time Senior Engineering Role">
                        Full-Time Senior Engineering Role
                      </option>
                      <option value="Technical Advisory & Mentoring">
                        Technical Advisory & Mentoring
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                    >
                      Project or Role Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about your system, team, or timeline..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 resize-y"
                    />
                  </div>

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
