import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  PROJECTS,
  ROLE_FITS,
  WHY_CONSIDER_ME,
  type ProjectItem,
} from '../data/portfolioData';

interface RoleFitBandProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function RoleFitBand({ onSelectProject }: RoleFitBandProps) {
  const [selectedRoleId, setSelectedRoleId] = useState(ROLE_FITS[0].id);

  const selectedRole = useMemo(
    () => ROLE_FITS.find((r) => r.id === selectedRoleId) ?? ROLE_FITS[0],
    [selectedRoleId]
  );

  const relatedProjects = useMemo(
    () =>
      selectedRole.relatedProjectIds
        .map((id) => PROJECTS.find((p) => p.id === id))
        .filter((p): p is ProjectItem => Boolean(p)),
    [selectedRole]
  );

  return (
    <section className="bg-[#112F27] text-[#FAF7F2] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Interactive Role Fit Selector */}
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold tracking-[0.05em] text-[#D2E6DC] mb-3">
              Hiring &amp; Collaboration Fit
            </p>
            <h2
              className="font-display font-extrabold text-[#FAF7F2] tracking-[-0.02em] leading-[1.12] mb-6"
              style={{ fontSize: 'clamp(1.75rem, 2.7vw, 2.4rem)', textWrap: 'balance' }}
            >
              Roles I am positioned to deliver from day one.
            </h2>

            {/* Interactive Role Buttons */}
            <div
              role="tablist"
              aria-label="Target engineering roles"
              className="flex flex-wrap gap-2 mb-7"
            >
              {ROLE_FITS.map((role) => {
                const isActive = role.id === selectedRole.id;
                return (
                  <button
                    key={role.id}
                    id={`role-tab-${role.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="role-tabpanel"
                    onClick={() => setSelectedRoleId(role.id)}
                    className={`px-4 py-2.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EE4D2B] ${
                      isActive
                        ? 'bg-[#EE4D2B] text-white'
                        : 'bg-[#183E34] text-[#E4F0EA] hover:bg-[#215145]'
                    }`}
                  >
                    {role.title}
                  </button>
                );
              })}
            </div>

            {/* Active Role Proof Panel */}
            <div
              id="role-tabpanel"
              role="tabpanel"
              aria-labelledby={`role-tab-${selectedRole.id}`}
              className="bg-[#183E34] border border-[#D2E6DC]/18 rounded-2xl p-6 sm:p-7"
            >
              <h3 className="font-display text-xl font-bold text-[#FAF7F2] tracking-[0.005em] mb-2.5">
                {selectedRole.title}
              </h3>
              <p className="text-[15px] leading-[1.68] text-[#E4F0EA]/90 tracking-[0.01em] mb-5">
                {selectedRole.summary}
              </p>

              <p className="text-xs text-[#D2E6DC] tracking-[0.01em] mb-6">
                <span className="font-semibold text-[#FAF7F2]">Core Focus: </span>
                {selectedRole.coreStack.join(' · ')}
              </p>

              <div className="border-t border-[#D2E6DC]/15 pt-5">
                <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[#D2E6DC] mb-3">
                  Relevant Shipped Proof
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {relatedProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left p-3.5 rounded-xl bg-[#112F27]/75 border border-[#D2E6DC]/15 hover:border-[#EE4D2B] transition-colors group focus-visible:outline-2 focus-visible:outline-[#EE4D2B]"
                    >
                      <span className="font-mono-num text-[11px] text-[#EE4D2B] block mb-1">
                        {project.index}
                      </span>
                      <span className="font-display text-[13.5px] font-bold text-[#FAF7F2] group-hover:text-[#EE4D2B] transition-colors flex items-center justify-between gap-2">
                        <span className="truncate">{project.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-75 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Why Consider Me */}
          <div className="lg:col-span-5 lg:pt-8">
            <h3 className="font-display text-sm font-bold tracking-[0.05em] uppercase text-[#D2E6DC] mb-5">
              Why Teams Work With Me
            </h3>

            <ul className="space-y-4">
              {WHY_CONSIDER_ME.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3.5 text-[14.5px] leading-[1.65] text-[#E4F0EA]/90 tracking-[0.01em]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#EE4D2B]/20 text-[#EE4D2B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
