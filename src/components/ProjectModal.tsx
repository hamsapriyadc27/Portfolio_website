import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  projects,
  onClose,
  onSelect,
}: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const currentIndex = projects.findIndex((item) => item.id === project.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && currentIndex >= 0) {
        onSelect(projects[(currentIndex + 1) % projects.length]);
      } else if (e.key === 'ArrowLeft' && currentIndex >= 0) {
        onSelect(
          projects[(currentIndex - 1 + projects.length) % projects.length]
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, projects, onClose, onSelect]);

  if (!project) return null;

  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#1E2534] bg-[#0D1017]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#1A1F2C] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#60A5FA]">
              {project.featured ? 'Featured' : project.categories[0]}
              <span aria-hidden="true" className="mx-1.5 text-[#4B5563]">
                ·
              </span>
              <span className="text-[#9CA3AF]">
                {project.categories.join(' / ')}
              </span>
              <span aria-hidden="true" className="mx-1.5 text-[#4B5563]">
                ·
              </span>
              <span className="text-[#9CA3AF]">{project.context}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#F3F4F6]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project overview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1E2534] bg-[#080A0F] text-[#E5E7EB] transition-colors duration-150 hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="aspect-[16/9] w-full border-b border-[#1A1F2C] bg-[#06070A]">
            {!imgError ? (
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                <FolderKanban
                  className="h-10 w-10 text-[#60A5FA]"
                  aria-hidden="true"
                />
                <p className="font-display text-base font-semibold text-[#F3F4F6]">
                  {project.title}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6 p-5 sm:p-6">
            <div>
              <p className="font-mono text-xs text-[#9CA3AF]">Overview</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#D1D5DB]">
                {project.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-[#1A1F2C] pt-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs text-[#9CA3AF]">Technologies</p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#E5E7EB]">
                  {project.tech.join(' · ')}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#9CA3AF]">Context</p>
                <p className="mt-1.5 text-sm text-[#E5E7EB]">
                  {project.context}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions & navigation */}
        <div className="flex flex-col gap-3 border-t border-[#1A1F2C] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                Open GitHub Repository
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="font-mono text-xs text-[#9CA3AF]">
                Repository link not published
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelect(prevProject)}
              aria-label="Previous project"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#1E2534] bg-[#080A0F] px-3 py-1.5 text-xs font-medium text-[#E5E7EB] transition-colors duration-150 hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Prev
            </button>
            <span className="px-2 font-mono text-xs tabular-nums text-[#9CA3AF]">
              {currentIndex + 1} / {projects.length}
            </span>
            <button
              type="button"
              onClick={() => onSelect(nextProject)}
              aria-label="Next project"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#1E2534] bg-[#080A0F] px-3 py-1.5 text-xs font-medium text-[#E5E7EB] transition-colors duration-150 hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
