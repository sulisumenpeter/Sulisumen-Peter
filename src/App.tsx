import { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { BusinessOutcomes } from './components/BusinessOutcomes';
import { OpportunityPaths } from './components/OpportunityPaths';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { SearchVisibilitySection } from './components/SearchVisibilitySection';
import { WorkSection } from './components/WorkSection';
import { ExperienceSection } from './components/ExperienceSection';
import { RoleFitBand } from './components/RoleFitBand';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { PROFILE, type ProjectItem } from './data/portfolioData';
import { safeExternalUrl } from './utils/security';

const SECTION_IDS = ['home', 'capabilities', 'work', 'impact', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedEngagement, setSelectedEngagement] = useState<string | null>(null);
  const [engagementRevision, setEngagementRevision] = useState(0);
  const chooseEngagement = (engagement: string) => {
    setSelectedEngagement(engagement);
    setEngagementRevision((revision) => revision + 1);
  };

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#112F27] p-0 sm:p-3 lg:p-5">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-[#FAF7F2] focus:text-[#112F27] focus:font-semibold focus:shadow-lg focus:outline-2 focus:outline-[#EE4D2B]"
      >
        Skip to main content
      </a>
      {/* Main Framed Editorial Sheet inspired by the reference matte frame */}
      <div className="max-w-[1440px] mx-auto bg-[#FAF7F2] sm:rounded-[26px] overflow-x-clip shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
        <TopNav activeSection={activeSection} />

        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <OpportunityPaths onSelectEngagement={chooseEngagement} />
          <BusinessOutcomes />
          <CapabilitiesSection onSelectEngagement={chooseEngagement} />
          <SearchVisibilitySection onSelectEngagement={chooseEngagement} />
          <WorkSection onSelectProject={setSelectedProject} />
          <ExperienceSection />
          <RoleFitBand onSelectProject={setSelectedProject} />
          <ContactSection selectedEngagement={selectedEngagement} engagementRevision={engagementRevision} />
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#E6E0D6] bg-[#FAF7F2]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5D6963]">
            <p className="font-medium text-[#36403B]">
              &copy; 2026 {PROFILE.name} · {PROFILE.location}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 justify-center sm:justify-end">
              <a
                href="#collaborate"
                className="hover:text-[#141A17] transition-colors whitespace-nowrap"
              >
                Explore Solutions
              </a>
              <a
                href="#work"
                className="hover:text-[#141A17] transition-colors whitespace-nowrap"
              >
                Selected Work
              </a>
              <a
                href="/websites/"
                className="hover:text-[#141A17] transition-colors whitespace-nowrap"
              >
                Website Portfolio
              </a>
              <a
                href="/search-ai-visibility/"
                className="hover:text-[#141A17] transition-colors whitespace-nowrap"
              >
                Search &amp; AI Visibility
              </a>
              <a
                href="/llms.txt"
                className="hover:text-[#141A17] transition-colors whitespace-nowrap"
              >
                AI Summary
              </a>
              <a
                href={safeExternalUrl(PROFILE.githubUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#141A17] transition-colors whitespace-nowrap"
              >
                GitHub
              </a>
              <a
                href={safeExternalUrl(PROFILE.linkedinUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#141A17] transition-colors whitespace-nowrap"
              >
                LinkedIn
              </a>
              <a
                href={safeExternalUrl(PROFILE.pdfUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#141A17] transition-colors whitespace-nowrap"
              >
                Portfolio PDF
              </a>
            </div>
          </div>
        </footer>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <WhatsAppButton />
    </div>
  );
}
