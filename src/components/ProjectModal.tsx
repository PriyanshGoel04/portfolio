import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="bento-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-zinc-400 transition-colors hover:bg-white/[0.1] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-6">
              <div className="pr-10">
                <span
                  className={`inline-block rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium ${
                    project.accent === 'emerald'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                  }`}
                >
                  {project.category}
                </span>

                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-400 sm:text-sm">
                  {project.subtitle}
                </p>
              </div>

              <ProjectPreview project={project} />

              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Overview
                </h4>
                <p className="text-sm leading-relaxed text-zinc-200 sm:text-base">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.keyMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3"
                  >
                    <p className="font-mono text-[11px] text-zinc-500">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-mono text-xs font-semibold text-zinc-100">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Problem &amp; Architecture Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.architectureHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          project.accent === 'emerald'
                            ? 'text-emerald-400'
                            : 'text-blue-400'
                        }`}
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={project.liveUrl}
                    onClick={(e) => {
                      if (project.liveUrl === '#') e.preventDefault();
                    }}
                    title="Placeholder link — configure liveUrl in src/data/portfolioData.ts"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>

                  <a
                    href={project.githubUrl}
                    onClick={(e) => {
                      if (project.githubUrl === '#') e.preventDefault();
                    }}
                    title="Placeholder link — configure githubUrl in src/data/portfolioData.ts"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repo</span>
                  </a>
                </div>

                <span className="font-mono text-[11px] text-zinc-500">
                  Esc or click outside to close
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
