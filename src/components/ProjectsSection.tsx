import { useState } from 'react';
import { ArrowUpRight, FolderKanban, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#1E2534] bg-[#0D1017] transition-colors duration-200 hover:border-[#32405C]"
    >
      {/* Project Visual Banner */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Inspect ${project.title} details`}
        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[#1A1F2C] bg-[#090B10] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3B82F6]"
      >
        {!imgError ? (
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0D1017] p-6 text-center">
            <FolderKanban className="h-8 w-8 text-[#60A5FA]" aria-hidden="true" />
            <span className="font-display text-sm font-semibold text-[#F3F4F6]">
              {project.title}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1017]/80 via-transparent to-transparent"
        />

        <span
          aria-hidden="true"
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#06070A]/75 text-[#E5E7EB] opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
        >
          <Maximize2 className="h-4 w-4" />
        </span>
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs">
            <span className="text-[#60A5FA]">
              {project.featured ? 'Featured' : project.categories[0]}
            </span>
            {project.featured && (
              <>
                <span aria-hidden="true" className="text-[#4B5563]">
                  ·
                </span>
                <span className="text-[#9CA3AF]">
                  {project.categories.join(' / ')}
                </span>
              </>
            )}
            {!project.featured && project.categories.length > 1 && (
              <>
                <span aria-hidden="true" className="text-[#4B5563]">
                  ·
                </span>
                <span className="text-[#9CA3AF]">
                  {project.categories.slice(1).join(' / ')}
                </span>
              </>
            )}
            <span aria-hidden="true" className="text-[#4B5563]">
              ·
            </span>
            <span className="text-[#9CA3AF]">{project.context}</span>
          </div>

          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#F3F4F6]">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left transition-colors duration-150 hover:text-[#60A5FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A8B8]">
            {project.description}
          </p>
        </div>

        <div className="mt-6 border-t border-[#1A1F2C] pt-4">
          <p className="font-mono text-xs leading-relaxed text-[#D1D5DB]">
            {project.tech.map((techItem, idx) => (
              <span key={techItem}>
                <span>{techItem}</span>
                {idx < project.tech.length - 1 && (
                  <span aria-hidden="true" className="mx-1.5 text-[#4B5563]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>

          <div className="mt-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Project overview
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1 text-xs font-medium text-[#60A5FA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#93C5FD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                View on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  const featuredProjects =
    activeFilter === 'All'
      ? filteredProjects.filter((project) => project.featured)
      : [];
  const otherProjects =
    activeFilter === 'All'
      ? filteredProjects.filter((project) => !project.featured)
      : filteredProjects;

  return (
    <section id="projects" className="border-b border-[#1A1F2C] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wide text-[#60A5FA]">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6] text-balance">
              Projects
            </h2>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#1E2534] bg-[#0D1017] p-1"
          >
            {PROJECT_FILTERS.map((category) => {
              const isActive = activeFilter === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(category))
                      .length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={isActive}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`ml-1.5 font-mono tabular-nums ${
                      isActive ? 'text-white/80' : 'text-[#6B7280]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 font-mono text-xs tabular-nums text-[#9CA3AF]">
          Showing {filteredProjects.length}{' '}
          {filteredProjects.length === 1 ? 'project' : 'projects'}
          {activeFilter !== 'All' ? ` in ${activeFilter}` : ''} · Select any
          project to view full details
        </p>

        {activeFilter === 'All' ? (
          <div className="mt-8 space-y-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {otherProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
