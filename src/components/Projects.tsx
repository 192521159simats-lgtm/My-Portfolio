import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
  X,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './SocialIcons';

type CategoryFilter = (typeof PROJECT_CATEGORIES)[number];

const statusBadgeStyle: Record<ProjectItem['status'], string> = {
  'Academic AI Project':
    'bg-violet-500/15 text-violet-200 border-violet-400/30',
  'Development Practice':
    'bg-emerald-500/15 text-emerald-200 border-emerald-400/30',
  'Academic Concept':
    'bg-blue-500/15 text-blue-200 border-blue-400/30',
  'Academic Prototype':
    'bg-sky-500/15 text-sky-200 border-sky-400/30',
};

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-[#0c0c0f]/70 border-y border-white/[0.05] overflow-hidden"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-indigo-600/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-violet-300">
              <span className="h-px w-6 bg-violet-400/70" aria-hidden="true" />
              Selected Work
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
              Projects That Bring{' '}
              <span className="text-gradient">Ideas to Life.</span>
            </h2>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-zinc-400">
              A curated collection of academic projects, prototypes, system concepts, and
              website development work — clearly labeled to distinguish concepts from
              ongoing builds.
            </p>
          </motion.div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-zinc-100 border border-white/10 bg-white/[0.02]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600/85 to-blue-600/80 shadow-[0_0_24px_-8px_rgba(139,92,246,0.7)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFeatured = selectedCategory === 'All' && index === 0;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`group glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col ${
                    isFeatured ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {/* Thumbnail Stage */}
                  <div
                    className={`relative overflow-hidden bg-[#0a0a0d] ${
                      isFeatured ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d11]/90 via-transparent to-black/30"
                    />

                    {/* Number & Status Badges */}
                    <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-black/65 border border-white/15 px-3 py-1 font-display text-xs font-bold tracking-[0.14em] text-white backdrop-blur-md">
                        PROJECT {project.number}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                          statusBadgeStyle[project.status]
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Details Content */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 ${
                      isFeatured ? 'lg:col-span-5' : 'flex-1'
                    }`}
                  >
                    <div>
                      <h3
                        className={`font-display font-bold text-white tracking-tight leading-snug group-hover:text-violet-200 transition-colors ${
                          isFeatured ? 'text-2xl sm:text-[1.75rem]' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {project.name}
                      </h3>

                      <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={`${project.id}-${tech}`}
                            className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions Row */}
                    <div className="mt-7 pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/12 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-violet-400/50 hover:bg-violet-500/15 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                      >
                        <span>View Overview</span>
                        <ArrowUpRight className="w-4 h-4 text-violet-300" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View source repository for ${project.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-zinc-300 hover:border-violet-400/50 hover:text-white transition-colors"
                          >
                            <GitHubIcon className="w-4 h-4" />
                          </a>
                        ) : null}
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live preview for ${project.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-zinc-300 hover:border-blue-400/50 hover:text-white transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
                            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{project.category}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Transparency Note */}
        <p className="mt-10 text-center text-xs sm:text-sm text-zinc-500 flex items-center justify-center gap-2">
          <Info className="w-4 h-4 text-violet-400/80 shrink-0" aria-hidden="true" />
          <span>
            Academic concepts and prototypes are clearly marked. Repository and live demo
            links can be configured anytime in <code className="text-zinc-300">src/data/portfolio.ts</code>.
          </span>
        </p>
      </div>

      {/* Interactive Project Overview Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/12 bg-[#101014] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95)]"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 border border-white/15 text-zinc-200 hover:text-white hover:border-violet-400/50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header Image */}
              <div className="relative aspect-[16/8.5] overflow-hidden bg-black">
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101014] via-[#101014]/25 to-transparent"
                />
                <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-black/70 border border-white/15 px-3 py-1 font-display text-xs font-bold tracking-[0.14em] text-white backdrop-blur-md">
                    PROJECT {activeProject.number}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${
                      statusBadgeStyle[activeProject.status]
                    }`}
                  >
                    {activeProject.status}
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8">
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
                >
                  {activeProject.name}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {activeProject.longDescription}
                </p>

                {/* Highlights */}
                <div className="mt-7">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                    Key Focus Areas
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {activeProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-violet-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-7">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                    Technologies &amp; Focus
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={`modal-${activeProject.id}-${tech}`}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Honest Status Notice */}
                <div className="mt-7 rounded-2xl border border-violet-400/20 bg-violet-500/[0.07] p-4 flex items-start gap-3">
                  <Info
                    className="w-5 h-5 text-violet-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
                    {activeProject.statusNote}
                  </p>
                </div>

                {/* Modal Actions */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/[0.08]">
                  <a
                    href="#contact"
                    onClick={() => setActiveProject(null)}
                    className="inline-flex items-center gap-2 rounded-full btn-primary-glow px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    <span>Ask About This Project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
