import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[#1D2230] bg-[#10131A] p-6 transition-colors duration-150 hover:border-[#2E374D]">
      <div>
        <div className="flex items-center justify-between gap-3 text-xs font-mono">
          <span className="text-[#60A5FA]">
            {project.featured ? 'Featured' : project.categories[0]}
            {project.featured && (
              <>
                <span aria-hidden="true" className="mx-1.5 text-[#4B5563]">
                  ·
                </span>
                <span className="text-[#9CA3AF]">
                  {project.categories.join(' / ')}
                </span>
              </>
            )}
            {!project.featured && project.categories.length > 1 && (
              <>
                <span aria-hidden="true" className="mx-1.5 text-[#4B5563]">
                  ·
                </span>
                <span className="text-[#9CA3AF]">
                  {project.categories.slice(1).join(' / ')}
                </span>
              </>
            )}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#F3F4F6]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
          {project.description}
        </p>
      </div>

      <div className="mt-6 border-t border-[#1D2230] pt-4">
        <p className="font-mono text-xs text-[#D1D5DB]">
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

        <div className="mt-3 flex items-center justify-between gap-4">
          <span className="text-xs text-[#9CA3AF]">{project.context}</span>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#60A5FA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#93C5FD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              View on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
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
    <section id="projects" className="border-b border-[#1D2230] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wide text-[#60A5FA]">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] text-balance">
              Projects
            </h2>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1D2230] bg-[#10131A] p-1"
          >
            {PROJECT_FILTERS.map((category) => {
              const isActive = activeFilter === category;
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
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 font-mono text-xs tabular-nums text-[#9CA3AF]">
          Showing {filteredProjects.length}{' '}
          {filteredProjects.length === 1 ? 'project' : 'projects'}
          {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
        </p>

        {activeFilter === 'All' ? (
          <div className="mt-8 space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
