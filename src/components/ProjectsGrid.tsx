import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreview';

interface ProjectsGridProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsGrid({ onSelectProject }: ProjectsGridProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-10 sm:py-14">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-blue-400">
            <Layers className="h-3.5 w-3.5" />
            <span>Featured Engineering &amp; Analytics</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Selected Projects
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Click any card to inspect architecture highlights, metrics, and stack details.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#111113]/90 p-1"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-blue-500/35 bg-blue-500/15"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              whileHover={{ y: -3 }}
              className="bento-card bento-card-hover group flex cursor-pointer flex-col justify-between rounded-2xl p-6"
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open details for ${project.title}`}
            >
              <div className="space-y-4">
                <ProjectPreview project={project} compact />

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                        project.accent === 'emerald'
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                      }`}
                    >
                      {project.category}
                    </span>

                    <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors group-hover:text-white">
                      <span>Inspect</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-zinc-400">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-300">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
