import { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Code2,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Users,
  CalendarClock,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { safeExternalUrl } from '../utils/security';

const METRIC_ICONS = [CalendarClock, Briefcase, Users, Globe];

export function HeroSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="home"
      className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-14 lg:pt-14 lg:pb-16"
    >
      {/* 3-Column Editorial Hero Composition inspired by reference layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 xl:gap-8 items-center">
        {/* Left Column: Editorial Headline & Primary CTA */}
        <div className="lg:col-span-4 flex flex-col items-start">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#183E34] mb-4">
            {PROFILE.headlineKicker}
          </p>

          <h1
            className="font-display font-extrabold text-[#141A17] tracking-[-0.03em] leading-[1.06] mb-5"
            style={{
              fontSize: 'clamp(2.35rem, 3.6vw, 3.55rem)',
              textWrap: 'balance',
            }}
          >
            {PROFILE.headline}
          </h1>

          <p className="text-[15.5px] leading-[1.65] text-[#36403B] max-w-[38ch] mb-8">
            {PROFILE.lead}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.06em] uppercase text-white bg-[#EE4D2B] hover:bg-[#D83E1E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112F27]"
            >
              <span>View Selected Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#collaborate"
              className="inline-flex items-center py-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#112F27] border-b-[1.5px] border-[#112F27] hover:text-[#EE4D2B] hover:border-[#EE4D2B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EE4D2B]"
            >
              Explore Solutions
            </a>
          </div>
        </div>

        {/* Center Column: Signature Arch Portrait Frame + Vermilion Orb */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="relative w-full max-w-[330px] sm:max-w-[360px] lg:max-w-[350px] pt-4 pb-2 px-3">
            {/* Soft Sage Arch Halo Backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 bottom-0 bg-[#D6E9E0] rounded-t-[999px] rounded-b-2xl"
            />

            {/* Signature Vermilion Geometric Orb */}
            <div
              aria-hidden="true"
              className="absolute top-[18%] -right-2 sm:-right-3 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EE4D2B] z-20 shadow-[0_8px_24px_rgba(238,77,43,0.22)]"
            />

            {/* Inner Arched Portrait Container */}
            <div className="relative z-10 mt-3 mx-2 overflow-hidden rounded-t-[999px] rounded-b-xl bg-[#16181A] aspect-[4/4.9] border-4 border-[#FAF7F2]">
              {!portraitFailed ? (
                <img
                  src={PROFILE.headshotUrl}
                  alt="Portrait of Sulisumen Peter, Software and Intelligent Systems Engineer"
                  width={896}
                  height={896}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#112F27] text-[#FAF7F2] p-6 text-center">
                  <span className="font-display text-4xl font-extrabold tracking-tight">SP</span>
                  <span className="mt-2 text-xs text-[#D2E6DC]">{PROFILE.name}</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111415]/55 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Stacked AI + CODE + AUTOMATION + CYBERSECURITY Pillar */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-center xl:pl-4">
          <div className="w-full max-w-[290px]">
            <div
              aria-label="AI + Code + Automation + Cybersecurity"
              className="text-left lg:text-center mb-5"
            >
              {['AI', 'CODE', 'AUTOMATION', 'CYBERSECURITY'].map((term, idx) => (
                <div key={term}>
                  <div className="font-display font-extrabold text-[22px] sm:text-[24px] xl:text-[26px] leading-[1.06] tracking-[-0.02em] text-[#141A17] whitespace-nowrap">
                    {term}
                  </div>
                  {idx < 3 && (
                    <div
                      aria-hidden="true"
                      className="font-display font-bold text-base leading-none text-[#EE4D2B] my-1"
                    >
                      +
                    </div>
                  )}
                </div>
              ))}
              <p className="mt-3 text-[13.5px] font-medium text-[#36403B]">
                One engineer. Full delivery path.
              </p>
            </div>

            <ul className="space-y-2.5 border-t border-[#E6E0D6] pt-4 mb-5">
              <li className="flex items-center gap-3 text-[14px] font-medium text-[#141A17]">
                <span className="w-9 h-9 rounded-full bg-[#E4F0EA] text-[#183E34] flex items-center justify-center shrink-0">
                  <Code2 className="w-4 h-4" />
                </span>
                <span>Full-Stack &amp; SaaS</span>
              </li>
              <li className="flex items-center gap-3 text-[14px] font-medium text-[#141A17]">
                <span className="w-9 h-9 rounded-full bg-[#E4F0EA] text-[#183E34] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </span>
                <span>Applied AI &amp; Agents</span>
              </li>
              <li className="flex items-center gap-3 text-[14px] font-medium text-[#141A17]">
                <span className="w-9 h-9 rounded-full bg-[#E4F0EA] text-[#183E34] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span>Automation &amp; Cybersecurity</span>
              </li>
            </ul>

            {/* Direct Profile Links */}
            <div className="flex items-center lg:justify-center gap-2.5">
              <a
                href={safeExternalUrl(PROFILE.githubUrl)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="w-10 h-10 rounded-full bg-[#141A17] text-[#FAF7F2] hover:bg-[#EE4D2B] transition-colors duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={safeExternalUrl(PROFILE.linkedinUrl)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="w-10 h-10 rounded-full bg-[#141A17] text-[#FAF7F2] hover:bg-[#EE4D2B] transition-colors duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={safeExternalUrl(`mailto:${PROFILE.email}`)}
                aria-label="Email Sulisumen Peter"
                title={PROFILE.email}
                className="w-10 h-10 rounded-full bg-[#141A17] text-[#FAF7F2] hover:bg-[#EE4D2B] transition-colors duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={safeExternalUrl(PROFILE.pdfUrl)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download 2026 Portfolio PDF"
                title="Download 2026 Portfolio PDF"
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-[#141A17]/20 bg-white text-[#141A17] hover:border-[#EE4D2B] hover:text-[#EE4D2B] text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>CV PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Bottom Metric Strip (directly below hero split) */}
      <div className="mt-12 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(220px,1.25fr)] gap-4 items-stretch">
        {HERO_METRICS.map((metric, idx) => {
          const Icon = METRIC_ICONS[idx];
          return (
            <div
              key={metric.label}
              className="bg-white border border-[#E6E0D6] rounded-xl px-4 xl:px-5 py-4 flex items-center gap-3.5"
            >
              <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-[#E4F0EA] text-[#183E34] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 xl:w-5 xl:h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-2xl xl:text-[26px] font-extrabold text-[#EE4D2B] leading-none tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-1 text-[13px] font-semibold text-[#141A17] leading-tight">
                  {metric.label}
                </div>
              </div>
            </div>
          );
        })}

        {/* Quiet Editorial Location & Availability Anchor */}
        <div className="sm:col-span-2 lg:col-span-1 flex items-center gap-3.5 pl-1 lg:pl-5 lg:border-l lg:border-[#EE4D2B]/45 py-2">
          <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-[#E4F0EA] text-[#183E34] flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 xl:w-5 xl:h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-[#141A17] leading-snug">
              {PROFILE.location}
            </p>
            <p className="text-[12.5px] text-[#5D6963] leading-snug">
              {PROFILE.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
