import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react';
import {
  PROFILE,
  SEARCH_VISIBILITY_DELIVERABLES,
  SEARCH_VISIBILITY_FAQS,
  SEARCH_VISIBILITY_PILLARS,
  SEARCH_VISIBILITY_PLATFORMS,
} from '../data/portfolioData';
import { safeExternalUrl } from '../utils/security';

const VISIBILITY_ENGAGEMENT_TYPE = 'Search & AI Visibility (SEO, AEO & GEO)';

interface SearchVisibilitySectionProps {
  onSelectEngagement?: (engagementType: string) => void;
}

export function SearchVisibilitySection({ onSelectEngagement }: SearchVisibilitySectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const lisumenqHref = safeExternalUrl(PROFILE.lisumenqUrl);
  const whatsappHref = safeExternalUrl(PROFILE.whatsappUrl);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="search-visibility"
      aria-labelledby="search-visibility-heading"
      className="border-t border-[#E6E0D6] bg-[#F4F0E8] py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 lg:mb-14">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#183E34] mb-3">
              Search &amp; AI Visibility
            </p>
            <h2
              id="search-visibility-heading"
              className="font-display font-extrabold text-[#141A17] tracking-[-0.025em] leading-[1.12]"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', textWrap: 'balance' }}
            >
              Help customers find and understand your business across search and AI.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end gap-4 text-[15.5px] leading-[1.68] text-[#36403B]">
            <p>
              Buyers no longer rely on a single search box. They look for providers across traditional search engines and AI assistants, asking direct questions about what you offer, who you serve, and why your business is credible.
            </p>
            <p>
              This service combines SEO, AEO, and GEO in plain business terms: fixing technical barriers, clarifying your service pages, and organizing verified business facts so both search engines and AI platforms can discover and describe your website accurately.
            </p>
            <p className="pt-1 font-mono-num text-xs font-medium tracking-[0.04em] text-[#183E34]">
              {SEARCH_VISIBILITY_PLATFORMS.map((platform, index) => (
                <span key={platform}>
                  <span>{platform}</span>
                  {index < SEARCH_VISIBILITY_PLATFORMS.length - 1 && (
                    <span aria-hidden="true" className="mx-2 text-[#B8B0A4]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* 3-Column SEO / AEO / GEO Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14 lg:mb-16">
          {SEARCH_VISIBILITY_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              className="bg-[#FAF7F2] border border-[#E6E0D6] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 mb-4 pb-3 border-b border-[#E6E0D6]">
                  <span className="font-mono-num text-xs font-semibold tracking-[0.08em] uppercase text-[#EE4D2B]">
                    {pillar.code}
                  </span>
                  <span className="text-[12px] text-[#5D6963] text-right">
                    {pillar.fullName}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#141A17] tracking-[-0.015em] mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#4B5650]">
                  {pillar.summary}
                </p>
              </div>
              <p className="text-[12.5px] font-medium text-[#183E34]">
                Focus: {pillar.focusPlatforms}
              </p>
            </article>
          ))}
        </div>

        {/* 6-Item Deliverables Grid */}
        <div className="border-t border-[#E6E0D6] pt-10 lg:pt-12 mb-14 lg:mb-16">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-xl font-bold text-[#141A17] tracking-[-0.015em]">
              What Is Included
            </h3>
            <p className="text-[13px] text-[#5D6963]">
              Practical engineering, content clarity, and transparent reporting
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {SEARCH_VISIBILITY_DELIVERABLES.map((item) => (
              <div key={item.number} className="flex flex-col">
                <span className="font-mono-num text-xs font-medium text-[#EE4D2B] mb-2.5">
                  {item.number}
                </span>
                <h4 className="font-display text-lg font-bold text-[#141A17] tracking-[-0.015em] mb-2">
                  {item.title}
                </h4>
                <p className="text-[14.5px] leading-[1.65] text-[#4B5650]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* LisumenQ Implementation Example + Consultation CTA */}
        <div className="rounded-2xl bg-[#112F27] text-[#FAF7F2] p-7 sm:p-10 lg:p-12 mb-14 lg:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="font-mono-num text-xs font-medium tracking-[0.08em] uppercase text-[#E4F0EA]/80 mb-3">
                Live Implementation Example
              </p>
              <h3
                className="font-display font-extrabold text-[#FAF7F2] tracking-[-0.02em] leading-[1.15] mb-4"
                style={{ fontSize: 'clamp(1.45rem, 2.3vw, 2rem)', textWrap: 'balance' }}
              >
                LisumenQ AI Sales Assistant
              </h3>
              <p className="text-[15px] leading-[1.68] text-[#FAF7F2]/88 mb-4">
                LisumenQ runs on a dedicated service URL (<span className="font-mono-num text-[13.5px] text-[#E4F0EA]">lisumenq.sulisumen.com.ng/ai-sales-assistant</span>) built to explain a single offering in straightforward language with a focused call to action. Giving each core service its own clear page URL creates the foundation needed for ongoing crawling, indexing, structured data, and AI discovery readiness.
              </p>
              <p className="text-[13px] leading-[1.6] text-[#E4F0EA]/75">
                Transparency note: This is shared as a real implementation structure, not a traffic or ranking claim. Search engines and AI platforms control their own rankings and citations independently, so no guaranteed positions or invented performance figures are shown here.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4 lg:pt-7">
              {lisumenqHref && (
                <a
                  href={lisumenqHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-md border border-[#E4F0EA]/30 bg-[#183E34] hover:border-[#FAF7F2]/70 text-xs font-semibold tracking-[0.05em] uppercase text-[#FAF7F2] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                >
                  <span>Visit LisumenQ Service Page</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              )}

              <a
                href="#contact"
                onClick={() => {
                  onSelectEngagement?.(VISIBILITY_ENGAGEMENT_TYPE);
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-md bg-[#EE4D2B] hover:bg-[#D83E1E] text-xs font-semibold tracking-[0.06em] uppercase text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
              >
                <span>Book a Visibility Consultation</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2 text-xs font-semibold tracking-[0.04em] text-[#E4F0EA] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Prefer WhatsApp? Message directly</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Accessible FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#183E34] mb-2">
              Common Questions
            </p>
            <h3 className="font-display text-2xl font-bold text-[#141A17] tracking-[-0.02em] leading-[1.2] mb-3">
              Plain answers before you commit.
            </h3>
            <p className="text-[14.5px] leading-[1.62] text-[#4B5650]">
              How SEO, AEO, and GEO work together, what is realistic to expect, and what happens on our first review call.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E6E0D6] border-t border-b border-[#E6E0D6]">
            {SEARCH_VISIBILITY_FAQS.map((item, index) => {
              const isOpen = openFaqIndex === index;
              const panelId = `visibility-faq-panel-${index}`;
              const buttonId = `visibility-faq-button-${index}`;

              return (
                <div key={item.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(index)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                  >
                    <span className="font-display text-[16px] sm:text-[17px] font-bold text-[#141A17] leading-[1.35]">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-[#183E34] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-5 pr-8 text-[14.5px] leading-[1.68] text-[#4B5650]"
                  >
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
