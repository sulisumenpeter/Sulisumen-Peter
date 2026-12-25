import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  MAX_CONTACT_EMAIL_LENGTH,
  MAX_CONTACT_MESSAGE_LENGTH,
  MAX_CONTACT_NAME_LENGTH,
  safeExternalUrl,
  sanitizeMultiLine,
  sanitizeSingleLine,
} from '../utils/security';

const ENGAGEMENT_TYPES = [
  'Full-Time / Remote Role',
  'Business Project / Consulting',
  'Co-founder / Product Partnership',
  'AI System or Agent Build',
  'Full-Stack Web / SaaS Product',
  'Workflow & CRM Automation',
  'Search & AI Visibility (SEO, AEO & GEO)',
  'Video Clipping',
  'Technical Advisory',
];

interface ContactSectionProps {
  selectedEngagement?: string | null;
  engagementRevision?: number;
}

export function ContactSection({ selectedEngagement, engagementRevision }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [engagement, setEngagement] = useState(ENGAGEMENT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (selectedEngagement && ENGAGEMENT_TYPES.includes(selectedEngagement)) {
      setEngagement(selectedEngagement);
      setSubmitted(false);
    }
  }, [selectedEngagement, engagementRevision]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const getSafeEngagement = () =>
    ENGAGEMENT_TYPES.includes(engagement) ? engagement : ENGAGEMENT_TYPES[0];

  const buildEmailPayload = () => {
    const safeName = sanitizeSingleLine(name, MAX_CONTACT_NAME_LENGTH);
    const safeEmail = sanitizeSingleLine(email, MAX_CONTACT_EMAIL_LENGTH);
    const safeEngagement = getSafeEngagement();
    const safeMessage = sanitizeMultiLine(message, MAX_CONTACT_MESSAGE_LENGTH);

    const subject = `[Portfolio Inquiry] ${safeEngagement} - ${safeName || 'New Contact'}`;
    const body = [
      `Name: ${safeName}`,
      `Email: ${safeEmail}`,
      `Engagement Type: ${safeEngagement}`,
      '',
      'Brief:',
      safeMessage,
    ].join('\n');
    return { subject, body };
  };

  const buildMailtoHref = () => {
    const { subject, body } = buildEmailPayload();
    return (
      safeExternalUrl(
        `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      ) ?? `mailto:${PROFILE.email}`
    );
  };

  const buildGmailHref = () => {
    const { subject, body } = buildEmailPayload();
    return (
      safeExternalUrl(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      ) ?? `mailto:${PROFILE.email}`
    );
  };

  const buildOutlookHref = () => {
    const { subject, body } = buildEmailPayload();
    return (
      safeExternalUrl(
        `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(PROFILE.email)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      ) ?? `mailto:${PROFILE.email}`
    );
  };

  const buildYahooHref = () => {
    const { subject, body } = buildEmailPayload();
    return (
      safeExternalUrl(
        `https://compose.mail.yahoo.com/?to=${encodeURIComponent(PROFILE.email)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      ) ?? `mailto:${PROFILE.email}`
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const safeName = sanitizeSingleLine(name, MAX_CONTACT_NAME_LENGTH);
    const safeEmail = sanitizeSingleLine(email, MAX_CONTACT_EMAIL_LENGTH);
    const safeMessage = sanitizeMultiLine(message, MAX_CONTACT_MESSAGE_LENGTH);

    if (!safeName || !safeEmail || !safeMessage) {
      setError('Please enter your name, email address, and a brief description of your project or role.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setName(safeName);
    setEmail(safeEmail);
    setEngagement(getSafeEngagement());
    setMessage(safeMessage);
    setError('');
    setSubmitted(true);
  };

  const handleCopyBrief = async () => {
    const safeName = sanitizeSingleLine(name, MAX_CONTACT_NAME_LENGTH);
    const safeEmail = sanitizeSingleLine(email, MAX_CONTACT_EMAIL_LENGTH);
    const safeEngagement = getSafeEngagement();
    const safeMessage = sanitizeMultiLine(message, MAX_CONTACT_MESSAGE_LENGTH);
    const text = `To: ${PROFILE.email}\nEngagement: ${safeEngagement}\nFrom: ${safeName} (${safeEmail})\n\n${safeMessage}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E6E0D6] bg-[#FAF7F2] py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Details & PDF Download */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#183E34] mb-3">
              Start a Conversation
            </p>
            <h2
              className="font-display font-extrabold text-[#141A17] tracking-[-0.025em] leading-[1.12] mb-4"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', textWrap: 'balance' }}
            >
              Let&apos;s build useful software.
            </h2>
            <p className="text-[15.5px] leading-[1.68] text-[#36403B] mb-8">
              Available for worldwide remote software and systems roles, paid business projects through Lisumen Innovative Hub, and serious conversations with complementary early-stage founders.
            </p>

            {/* Contact Info Rows */}
            <div className="space-y-4 border-t border-b border-[#E6E0D6] py-6 mb-7">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-3 text-[14.5px] font-semibold text-[#141A17] hover:text-[#EE4D2B] transition-colors min-w-0"
                >
                  <span className="w-10 h-10 rounded-full bg-[#E4F0EA] text-[#183E34] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#183E34] bg-white border border-[#E6E0D6] hover:border-[#EE4D2B] hover:text-[#EE4D2B] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EE4D2B]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#183E34]" />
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

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-[14.5px] font-medium text-[#36403B] hover:text-[#141A17] transition-colors"
              >
                <span className="w-10 h-10 rounded-full bg-[#E4F0EA] text-[#183E34] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <span className="tabular-nums">{PROFILE.phone}</span>
              </a>

              <div className="flex items-center gap-3 text-[14.5px] font-medium text-[#36403B]">
                <span className="w-10 h-10 rounded-full bg-[#E4F0EA] text-[#183E34] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <span>{PROFILE.location}</span>
              </div>
            </div>

            {/* External Profiles & Full PDF Download */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.pdfUrl}
                download="Sulisumen_Peter_Professional_Portfolio_2026.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.05em] uppercase text-[#FAF7F2] bg-[#112F27] hover:bg-[#183E34] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
              >
                <FileDown className="w-4 h-4" />
                <span>Download 2026 Portfolio PDF</span>
              </a>

              <a
                href={safeExternalUrl(PROFILE.linkedinUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#141A17] bg-white border border-[#E6E0D6] hover:border-[#EE4D2B] hover:text-[#EE4D2B] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={safeExternalUrl(PROFILE.githubUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#141A17] bg-white border border-[#E6E0D6] hover:border-[#EE4D2B] hover:text-[#EE4D2B] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Project / Role Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E6E0D6] rounded-2xl p-6 sm:p-8 lg:p-9">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#141A17] mb-1">
                      Start a project, role or partnership conversation
                    </h3>
                    <p className="text-[13.5px] text-[#5D6963]">
                      Outline the role, business problem, or product idea. Your brief stays in this browser until you choose a mail app and send it.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#141A17] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={MAX_CONTACT_NAME_LENGTH}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full h-11 px-3.5 rounded-lg bg-[#FAF7F2] border border-[#E6E0D6] text-[14.5px] text-[#141A17] placeholder:text-[#8E9691] focus:outline-none focus:border-[#112F27]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#141A17] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={MAX_CONTACT_EMAIL_LENGTH}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="w-full h-11 px-3.5 rounded-lg bg-[#FAF7F2] border border-[#E6E0D6] text-[14.5px] text-[#141A17] placeholder:text-[#8E9691] focus:outline-none focus:border-[#112F27]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#141A17] mb-2">
                      Engagement Focus
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ENGAGEMENT_TYPES.map((type) => {
                        const selected = engagement === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setEngagement(type)}
                            aria-pressed={selected}
                            className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EE4D2B] ${
                              selected
                                ? 'bg-[#112F27] text-[#FAF7F2] border-[#112F27]'
                                : 'bg-[#FAF7F2] text-[#36403B] border-[#E6E0D6] hover:border-[#112F27]/40'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#141A17] mb-1.5"
                    >
                      Project, role or partnership details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      maxLength={MAX_CONTACT_MESSAGE_LENGTH}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share the business problem, role, or product idea and what you hope to achieve..."
                      className="w-full p-3.5 rounded-lg bg-[#FAF7F2] border border-[#E6E0D6] text-[14.5px] text-[#141A17] placeholder:text-[#8E9691] focus:outline-none focus:border-[#112F27] resize-y"
                    />
                    <p className="mt-1.5 text-[11.5px] text-[#5D6963] text-right tabular-nums">
                      {message.length} / {MAX_CONTACT_MESSAGE_LENGTH}
                    </p>
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-semibold text-[#D83E1E]">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.06em] uppercase text-white bg-[#EE4D2B] hover:bg-[#D83E1E] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112F27]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Prepare Inquiry</span>
                    </button>
                    <span className="text-xs text-[#5D6963]">
                      Direct response via {PROFILE.email}
                    </span>
                  </div>
                </form>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#E4F0EA] text-[#183E34] flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#141A17]">
                        Inquiry Ready to Send
                      </h3>
                      <p className="text-xs text-[#5D6963]">
                        Choose Gmail or your preferred email client to send your pre-filled brief.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#FAF7F2] border border-[#E6E0D6] p-4 text-[13.5px] text-[#36403B] space-y-1.5">
                    <p>
                      <strong className="text-[#141A17]">To:</strong> {PROFILE.email}
                    </p>
                    <p>
                      <strong className="text-[#141A17]">Focus:</strong> {engagement}
                    </p>
                    <p>
                      <strong className="text-[#141A17]">From:</strong> {name} ({email})
                    </p>
                    <p className="pt-2 border-t border-[#E6E0D6] whitespace-pre-wrap">
                      {message}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildGmailHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.05em] uppercase text-white bg-[#EE4D2B] hover:bg-[#D83E1E] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112F27]"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open in Gmail</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.05em] uppercase text-[#FAF7F2] bg-[#112F27] hover:bg-[#183E34] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Open Default Mail App</span>
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildOutlookHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#36403B] bg-[#FAF7F2] border border-[#E6E0D6] hover:border-[#112F27] hover:text-[#141A17] rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Outlook Web</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href={buildYahooHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#36403B] bg-[#FAF7F2] border border-[#E6E0D6] hover:border-[#112F27] hover:text-[#141A17] rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Yahoo Mail</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#112F27] bg-[#FAF7F2] border border-[#E6E0D6] hover:border-[#112F27] rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        {copiedBrief ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Brief Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-2.5 py-2.5 text-xs font-semibold text-[#5D6963] hover:text-[#141A17] transition-colors whitespace-nowrap shrink-0"
                      >
                        Edit Message
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
