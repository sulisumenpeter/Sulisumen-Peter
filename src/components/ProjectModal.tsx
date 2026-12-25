import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectSchematic } from './ProjectSchematic';
import { safeExternalUrl } from '../utils/security';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0C221C]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] border border-[#E6E0D6] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF7F2]/95 backdrop-blur-xs border-b border-[#E6E0D6]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#183E34]">
            <span className="font-mono-num font-semibold text-[#EE4D2B]">
              Project {project.index}
            </span>
            <span aria-hidden="true" className="text-[#B8B0A4]">
              ·
            </span>
            <span>{project.domains.join(' · ')}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 rounded-full border border-[#E6E0D6] bg-white text-[#141A17] hover:border-[#EE4D2B] hover:text-[#EE4D2B] transition-colors flex items-center justify-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#EE4D2B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Schematic Preview for Flagship Systems */}
        {project.tier === 'flagship' && (
          <div className="border-b border-[#E6E0D6] aspect-[420/170] w-full overflow-hidden">
            <ProjectSchematic type={project.schematicType} />
          </div>
        )}

        {/* Content */}
        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="font-display text-2xl sm:text-3xl font-extrabold text-[#141A17] tracking-[-0.02em] mb-3"
          >
            {project.title}
          </h3>

          <p className="text-[15.5px] leading-[1.68] text-[#36403B] mb-6">
            {project.summary}
          </p>

          <div className="border-t border-[#E6E0D6] pt-6 mb-6">
            <h4 className="font-display text-xs font-bold tracking-[0.06em] uppercase text-[#183E34] mb-4">
              Architecture &amp; Engineering Highlights
            </h4>
            <ul className="space-y-3">
              {project.architectureHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-[#36403B]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#183E34] shrink-0 mt-1" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#E6E0D6] pt-5 mb-6">
            <h4 className="font-display text-xs font-bold tracking-[0.06em] uppercase text-[#183E34] mb-2">
              Engineering Stack
            </h4>
            <p className="text-[14px] leading-[1.65] text-[#36403B]">
              {project.engineering.join(' · ')}
            </p>
          </div>

          {project.note && (
            <div className="mb-6 p-4 rounded-xl bg-[#F3EFE7] border border-[#E6E0D6] text-[13px] text-[#4B5650]">
              <strong className="font-semibold text-[#141A17]">Scope Note: </strong>
              {project.note}
            </div>
          )}

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {safeExternalUrl(project.liveUrl) && (
              <a
                href={safeExternalUrl(project.liveUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.05em] uppercase text-white bg-[#EE4D2B] hover:bg-[#D83E1E] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112F27]"
              >
                <span>{project.liveLabel ?? 'Open Live Platform'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}

            {safeExternalUrl(project.githubUrl) && (
              <a
                href={safeExternalUrl(project.githubUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.05em] uppercase text-[#112F27] bg-white border border-[#112F27]/20 hover:border-[#112F27] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
              >
                <Github className="w-4 h-4" />
                <span>View Source</span>
              </a>
            )}

            {safeExternalUrl(project.relatedUrl) && (
              <a
                href={safeExternalUrl(project.relatedUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#183E34] hover:text-[#EE4D2B] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{project.relatedLabel ?? 'Related Project'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
