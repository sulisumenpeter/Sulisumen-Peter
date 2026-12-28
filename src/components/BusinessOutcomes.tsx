import { ArrowRight, ArrowUpRight, Globe, Search, MessageSquare, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { safeAnchorHref, safeExternalUrl } from '../utils/security';

const OUTCOMES = [
  {
    title: 'Turn visitors into customers',
    description: 'A fast, custom website or app that makes your offer clear and gives visitors an easy way to buy, book or enquire.',
    proof: 'ApexRise Consulting website',
    href: 'https://apexriseconsult.com/',
    icon: Globe,
  },
  {
    title: 'Get found by the right people',
    description: 'Improve how customers discover your business on Google and AI search, with clear service pages and measurable visibility.',
    proof: 'Explore SEO, AEO & GEO',
    href: '/search-ai-visibility/',
    icon: Search,
  },
  {
    title: 'Stop losing enquiries',
    description: 'Answer questions, qualify leads and follow up while your team is busy. Keep sales opportunities moving instead of letting messages go cold.',
    proof: 'See LisumenQ in action',
    href: PROFILE.lisumenqRootUrl,
    icon: MessageSquare,
  },
  {
    title: 'Save time and reduce costly errors',
    description: 'Connect your tools, automate repetitive tasks, reconcile data and build secure systems that make daily operations easier.',
    proof: 'Explore LedgerSync & secure systems',
    href: '#work',
    icon: ShieldCheck,
  },
] as const;

export function BusinessOutcomes() {
  return (
    <section id="business-outcomes" aria-labelledby="business-outcomes-heading" className="border-b border-[#E6E0D6] bg-[#FAF7F2] scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-4 lg:gap-10 items-end mb-8">
          <div className="lg:col-span-6">
            <h2 id="business-outcomes-heading" className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-extrabold text-[#141A17] tracking-[-0.025em] leading-[1.12]">How I help your business grow.</h2>
          </div>
          <p className="lg:col-span-6 text-[15.5px] leading-relaxed text-[#36403B]">Through Lisumen Innovative Hub, I help business owners and lean teams attract customers, recover missed opportunities and reduce the work it takes to serve them.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OUTCOMES.map(({title, description, proof, href, icon: Icon}) => (
            <article key={title} className="flex flex-col gap-3 border border-[#E6E0D6] bg-white rounded-xl p-5 sm:p-6">
              <Icon aria-hidden="true" className="w-6 h-6 text-[#183E34]" />
              <h3 className="font-display text-lg font-extrabold leading-snug text-[#141A17]">{title}</h3>
              <p className="text-[14.5px] leading-relaxed text-[#36403B] flex-1">{description}</p>
              <a href={safeAnchorHref(href)} target={href.startsWith('https://') ? '_blank' : undefined} rel={href.startsWith('https://') ? 'noopener noreferrer' : undefined} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#183E34] hover:text-[#EE4D2B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EE4D2B]">{proof} <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 shrink-0" /></a>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-[#36403B]">Need training for your team or short-form video clips to reach more customers? <a href="#capabilities" className="font-semibold underline underline-offset-4 text-[#112F27]">Explore my full capabilities.</a></p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={safeExternalUrl(PROFILE.businessChatUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.06em] uppercase text-white bg-[#EE4D2B] hover:bg-[#D83E1E] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112F27]">Discuss your project in chat <ArrowRight aria-hidden="true" className="w-4 h-4" /></a>
          <a href="#work" className="text-sm font-semibold text-[#112F27] underline underline-offset-4 hover:text-[#EE4D2B]">Review my engineering work</a>
        </div>
      </div>
    </section>
  );
}
