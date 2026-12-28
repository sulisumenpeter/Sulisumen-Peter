import { ArrowRight, BriefcaseBusiness, Building2, Handshake } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { safeExternalUrl } from '../utils/security';

const PATHS = [
  {
    title: 'Hire a systems engineer',
    description: 'Recruit for a worldwide remote software, intelligent systems, automation or integration role.',
    engagement: 'Full-Time / Remote Role',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Solve a business problem',
    description: 'Turn more enquiries into customers, save time on repetitive work and build the systems your business needs to grow.',
    engagement: 'Business Project / Consulting',
    icon: Building2,
  },
  {
    title: 'Build a product together',
    description: 'Explore a product partnership if you bring a strong complementary business, sales or distribution capability.',
    engagement: 'Co-founder / Product Partnership',
    icon: Handshake,
  },
] as const;

export function OpportunityPaths({ onSelectEngagement }: { onSelectEngagement: (engagement: string) => void }) {
  return (
    <section id="collaborate" aria-labelledby="collaborate-heading" className="border-y border-[#E6E0D6] bg-[#E4F0EA]/50 scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-3 mb-7">
          <h2 id="collaborate-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-[#112F27] tracking-[-0.025em]">Choose the outcome you need.</h2>
          <p className="text-sm text-[#36403B]">For employers, business owners and product partners.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PATHS.map(({ title, description, engagement, icon: Icon }) => (
            <a key={engagement} href="#contact" onClick={() => onSelectEngagement(engagement)}
              className="group flex flex-col gap-3 bg-white border border-[#D2E6DC] rounded-xl p-5 sm:p-6 hover:border-[#183E34] hover:shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112F27]">
              <Icon aria-hidden="true" className="w-6 h-6 text-[#183E34]" />
              <h3 className="font-display text-lg font-extrabold text-[#141A17]">{title}</h3>
              <p className="text-sm leading-relaxed text-[#36403B] flex-1">{description}</p>
              <span aria-hidden="true" className="inline-flex items-center gap-2 text-sm font-semibold text-[#183E34]">{engagement === 'Full-Time / Remote Role' ? 'Discuss a role' : engagement === 'Business Project / Consulting' ? 'Discuss your project' : 'Explore a partnership'} <ArrowRight className="w-4 h-4" /></span>
            </a>
          ))}
        </div>
        <p className="mt-5 text-sm text-[#36403B]">Explore <a className="font-semibold underline underline-offset-4 text-[#112F27] hover:text-[#EE4D2B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]" href={safeExternalUrl(PROFILE.lisumenqRootUrl)} target="_blank" rel="noopener noreferrer">LisumenQ</a>, a live product from Lisumen Innovative Hub, or see how I can support your business below.</p>
      </div>
    </section>
  );
}
