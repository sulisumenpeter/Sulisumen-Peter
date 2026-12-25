import { useMemo, useState } from 'react';
import { ArrowUpRight, FolderOpen, Github } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectSchematic } from './ProjectSchematic';
import { safeExternalUrl } from '../utils/security';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'ai-security', label: 'AI & Security' },
  { id: 'fintech-voice', label: 'Fintech & Voice' },
  { id: 'fullstack-saas', label: 'Full-Stack & SaaS' },
  { id: 'automation-web', label: 'Automation & Web' },
];

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const flagshipProjects = useMemo(
    () => filteredProjects.filter((p) => p.tier === 'flagship'),
    [filteredProjects]
  );

  const productProjects = useMemo(
    () => filteredProjects.filter((p) => p.tier === 'product'),
    [filteredProjects]
  );

  return (
    <section
      id="work"
      className="border-t border-[#E6E0D6] bg-[#F4F0E8] py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Segmented Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#183E34] mb-3">
              Selected Systems &amp; Shipped Products
            </p>
            <h2
              className="font-display font-extrabold text-[#141A17] tracking-[-0.025em] leading-[1.12]"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', textWrap: 'balance' }}
            >
              Software products, AI platforms, and automation workflows.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E9E4DA] rounded-lg self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`work-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="work-tabpanel"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EE4D2B] ${
                    active
                      ? 'bg-[#112F27] text-[#FAF7F2]'
                      : 'text-[#36403B] hover:text-[#141A17]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="work-tabpanel"
          role="tabpanel"
          aria-labelledby={`work-tab-${activeCategory}`}
        >
        {/* Flagship Projects Showcase Grid (2-column architectural cards) */}
        {flagshipProjects.length > 0 && (
          <div className="mb-14">
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="font-display text-sm font-bold tracking-[0.05em] uppercase text-[#5D6963]">
                Flagship Systems
              </h3>
              <span className="font-mono-num text-xs text-[#5D6963]">
                {flagshipProjects.length} {flagshipProjects.length === 1 ? 'system' : 'systems'}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {flagshipProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-[#FAF7F2] border border-[#E6E0D6] rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    {/* Architectural Visual Header */}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="block w-full aspect-[420/170] overflow-hidden border-b border-[#E6E0D6] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#EE4D2B]"
                      aria-label={`Inspect ${project.title} architecture`}
                    >
                      <ProjectSchematic type={project.schematicType} />
                    </button>

                    <div className="p-6 sm:p-7">
                      {/* Clean unboxed index & domain metadata */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#183E34] mb-2.5">
                        <span className="font-mono-num font-semibold text-[#EE4D2B]">
                          {project.index}
                        </span>
                        <span aria-hidden="true" className="text-[#B8B0A4]">
                          /
                        </span>
                        {project.domains.map((domain, idx) => (
                          <span key={domain} className="inline-flex items-center">
                            <span>{domain}</span>
                            {idx < project.domains.length - 1 && (
                              <span aria-hidden="true" className="mx-1.5 text-[#B8B0A4]">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <h4 className="font-display text-xl sm:text-2xl font-extrabold text-[#141A17] tracking-[-0.02em] mb-3">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left hover:text-[#EE4D2B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                        >
                          {project.title}
                        </button>
                      </h4>

                      <p className="text-[14.5px] leading-[1.65] text-[#36403B] mb-5">
                        {project.summary}
                      </p>

                      {/* Unboxed engineering stack line */}
                      <p className="text-xs leading-[1.6] text-[#5D6963]">
                        <span className="font-semibold text-[#141A17]">Engineering: </span>
                        {project.engineering.join(' · ')}
                      </p>

                      {project.note && (
                        <p className="mt-3 text-xs italic text-[#5D6963]">
                          Note: {project.note}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="px-6 sm:px-7 py-4 border-t border-[#E6E0D6] flex flex-wrap items-center justify-between gap-3 bg-white/60">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-semibold tracking-[0.04em] uppercase text-[#112F27] hover:text-[#EE4D2B] transition-colors py-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                    >
                      Inspect Architecture
                    </button>

                    <div className="flex items-center gap-4">
                      {safeExternalUrl(project.liveUrl) && (
                        <a
                          href={safeExternalUrl(project.liveUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#EE4D2B] hover:text-[#D83E1E] transition-colors py-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                        >
                          <span>{project.liveLabel ?? 'Live App'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {safeExternalUrl(project.githubUrl) && (
                        <a
                          href={safeExternalUrl(project.githubUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#36403B] hover:text-[#141A17] transition-colors py-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Software, Websites & Applied AI Products (05 - 09) */}
        {productProjects.length > 0 && (
          <div>
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="font-display text-sm font-bold tracking-[0.05em] uppercase text-[#5D6963]">
                Software, Websites &amp; Applied AI Products
              </h3>
              <span className="font-mono-num text-xs text-[#5D6963]">
                {productProjects.length} {productProjects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>

            <div className="bg-[#FAF7F2] border border-[#E6E0D6] rounded-2xl divide-y divide-[#E6E0D6]">
              {productProjects.map((project) => (
                <article
                  key={project.id}
                  className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start hover:bg-white/75 transition-colors duration-150"
                >
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-2 text-xs text-[#183E34] font-medium mb-1.5">
                      <span className="font-mono-num font-semibold text-[#EE4D2B]">
                        {project.index}
                      </span>
                      <span aria-hidden="true" className="text-[#B8B0A4]">
                        /
                      </span>
                      <span>{project.domains.join(' · ')}</span>
                    </div>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-[#141A17] tracking-[-0.015em]">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left hover:text-[#EE4D2B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                      >
                        {project.title}
                      </button>
                    </h4>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-[14.5px] leading-[1.62] text-[#36403B] mb-2.5">
                      {project.summary}
                    </p>
                    <p className="text-xs text-[#5D6963]">
                      {project.engineering.join(' · ')}
                    </p>
                    {project.note && (
                      <p className="mt-2 text-xs italic text-[#5D6963]">
                        {project.note}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-start lg:items-end justify-start gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="px-3.5 py-2 text-xs font-semibold text-[#112F27] border border-[#112F27]/20 hover:border-[#EE4D2B] hover:text-[#EE4D2B] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
                    >
                      View Details
                    </button>

                    <div className="flex items-center gap-4 pt-1">
                      {safeExternalUrl(project.liveUrl) && (
                        <a
                          href={safeExternalUrl(project.liveUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#EE4D2B] hover:text-[#D83E1E] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{project.liveLabel ?? 'Live'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {safeExternalUrl(project.githubUrl) && (
                        <a
                          href={safeExternalUrl(project.githubUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#36403B] hover:text-[#141A17] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
        </div>

        {/* Additional Automation Collection Callout */}
        <div className="mt-10 bg-white border border-[#E6E0D6] rounded-xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="max-w-2xl">
            <h4 className="font-display text-base font-bold text-[#141A17] mb-1">
              Additional Automation &amp; Client Delivery Archive
            </h4>
            <p className="text-[14px] leading-[1.6] text-[#4B5650]">
              Includes Make-based operational lead pipelines, business lead research systems, AI support and knowledge-base assistants, helpdesk ticketing workflows, employee onboarding, and custom business client implementations.
            </p>
          </div>
          <a
            href={safeExternalUrl(PROFILE.automationDriveUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.04em] uppercase text-[#FAF7F2] bg-[#112F27] hover:bg-[#183E34] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
          >
            <FolderOpen className="w-4 h-4" />
            <span>Open Automation Archive</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
