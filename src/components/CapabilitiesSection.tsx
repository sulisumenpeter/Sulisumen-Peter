import { ArrowRight } from 'lucide-react';
import { CAPABILITIES, PROCESS_STEPS, TOOLKIT } from '../data/portfolioData';
import { safeAnchorHref } from '../utils/security';

interface CapabilitiesSectionProps {
  onSelectEngagement?: (engagementType: string) => void;
}

export function CapabilitiesSection({ onSelectEngagement }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="border-t border-[#E6E0D6] bg-[#FAF7F2] py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 lg:mb-16">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#183E34] mb-3">
              Professional Profile &amp; Capabilities
            </p>
            <h2
              className="font-display font-extrabold text-[#141A17] tracking-[-0.025em] leading-[1.12]"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', textWrap: 'balance' }}
            >
              Engineering breadth grounded in practical delivery.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end gap-4 text-[15.5px] leading-[1.68] text-[#36403B]">
            <p>
              My work goes well beyond configuring no-code tools or prompting models. I design and build complete software systems that connect responsive user interfaces, backend APIs, relational databases, AI models, and operational workflows into maintainable products.
            </p>
            <p>
              Over a decade across IT consulting, database administration, software engineering, and cybersecurity, I have specialized in taking unfamiliar or poorly defined operational problems and turning them into reliable shipped systems.
            </p>
          </div>
        </div>

        {/* Core Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 border-t border-[#E6E0D6] pt-10 lg:pt-12">
          {CAPABILITIES.map((item) => (
            <div key={item.number} className="flex flex-col">
              <span className="font-mono-num text-xs font-medium text-[#EE4D2B] mb-2.5">
                {item.number}
              </span>
              <h3 className="font-display text-lg font-bold text-[#141A17] tracking-[-0.015em] mb-2.5">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[#4B5650]">
                {item.description}
              </p>
              {item.ctaLabel && safeAnchorHref(item.ctaHref) && (
                <a
                  href={safeAnchorHref(item.ctaHref)}
                  onClick={() => {
                    if (item.engagementType && onSelectEngagement) {
                      onSelectEngagement(item.engagementType);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 self-start mt-4 py-1 text-xs font-semibold tracking-[0.06em] uppercase text-[#112F27] border-b-[1.5px] border-[#112F27] hover:text-[#EE4D2B] hover:border-[#EE4D2B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EE4D2B]"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Clean Unboxed Technical Toolkit Index */}
        <div className="mt-16 lg:mt-20 pt-10 border-t border-[#E6E0D6]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-display text-xl font-bold text-[#141A17] tracking-[-0.015em]">
              Technical Toolkit
            </h3>
            <p className="text-[13px] text-[#5D6963]">
              Production stack across web, backend, AI, automation, and cloud delivery
            </p>
          </div>

          <div className="divide-y divide-[#E6E0D6] border-t border-b border-[#E6E0D6]">
            {TOOLKIT.map((row) => (
              <div
                key={row.category}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
              >
                <div className="md:col-span-4 text-[14px] font-semibold text-[#183E34]">
                  {row.category}
                </div>
                <div className="md:col-span-8 text-[14.5px] leading-[1.6] text-[#36403B]">
                  {row.items.map((tech, index) => (
                    <span key={tech}>
                      <span>{tech}</span>
                      {index < row.items.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-[#B8B0A4]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How I Work: 4-Step Editorial Delivery Path */}
        <div id="process" className="mt-16 lg:mt-20 pt-12 border-t border-[#E6E0D6] scroll-mt-24">
          <div className="max-w-2xl mb-10">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#183E34] mb-2">
              Delivery Process
            </p>
            <h3
              className="font-display font-extrabold text-[#141A17] tracking-[-0.02em] leading-[1.15]"
              style={{ fontSize: 'clamp(1.5rem, 2.3vw, 2rem)', textWrap: 'balance' }}
            >
              How I take systems from ambiguous brief to live handover.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white border border-[#E6E0D6] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-num text-sm font-medium text-[#EE4D2B]">
                      {step.number}.
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 ml-3 bg-[#E6E0D6]"
                    />
                  </div>
                  <h4 className="font-display text-[16px] font-bold text-[#141A17] mb-2">
                    {step.title}
                  </h4>
                  <p className="text-[14px] leading-[1.6] text-[#4B5650]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
