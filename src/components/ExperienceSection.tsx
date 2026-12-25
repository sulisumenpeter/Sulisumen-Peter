import { ENTREPRENEURSHIP_IMPACT } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="impact"
      className="border-t border-[#E6E0D6] bg-[#FAF7F2] py-16 sm:py-20 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-[#E4F0EA]/65 border border-[#D2E6DC] rounded-2xl p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold tracking-[0.04em] text-[#183E34] mb-2">
                Entrepreneurship &amp; Delivery Impact
              </p>
              <h2
                className="font-display font-extrabold text-[#141A17] tracking-[-0.025em] leading-[1.15]"
                style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2.15rem)', textWrap: 'balance' }}
              >
                Practical delivery across five African countries.
              </h2>
            </div>

            <p className="text-[13px] leading-[1.6] text-[#4B5650] max-w-md">
              Delivery and training engagements across five African countries. Seed-funding figure reflects entrepreneurship programme support rather than client revenue.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {ENTREPRENEURSHIP_IMPACT.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#FAF7F2] rounded-xl px-5 py-5 border border-[#E6E0D6]"
              >
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#EE4D2B] tabular-nums leading-none">
                  {stat.value}
                </div>
                <div className="text-[13.5px] font-medium text-[#36403B] mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
