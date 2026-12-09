import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { DeepSyncOcean3D } from './DeepSyncOcean3D';
import { LinguaGuardPreview } from './LinguaGuardPreview';
import { EditorialImage } from './MotionPrimitives';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0
      ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040714]/86 p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.985 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto max-h-[92vh] w-full max-w-[1060px] overflow-y-auto rounded-[28px] bg-[#F7F4ED] text-[#17213B] shadow-[0_40px_120px_rgba(0,0,0,0.65)]"
          >
            {/* Sticky Editorial Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#17213B]/10 bg-[#F7F4ED]/96 px-6 py-4 sm:px-9">
              <div className="flex items-center gap-3 text-xs text-[#69758A] min-w-0">
                <span className="font-mono font-medium text-[#315DAD] tabular-nums shrink-0">
                  Case Study {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.category}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#17213B]/15 bg-white text-[#17213B] transition-colors hover:bg-[#080D25] hover:text-white cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-6 py-8 sm:px-10 sm:py-10 space-y-10">
              {/* Header */}
              <div>
                <h2
                  id="case-study-title"
                  className="font-editorial text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.06] text-[#080D25]"
                >
                  {project.fullTitle}
                </h2>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#69758A]">
                    {project.technologies.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <span className="font-medium text-[#17213B]">{tech}</span>
                        {idx < project.technologies.length - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#080D25] px-5 py-2.5 text-xs font-medium text-[#F7F4ED] transition-colors hover:bg-[#315DAD] whitespace-nowrap shrink-0"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              {/* Hero Visual / Live 3D Scene for DeepSync / Live Multilingual Studio for LinguaGuard */}
              <div>
                {project.visualType === 'deepsync' ? (
                  <DeepSyncOcean3D />
                ) : project.visualType === 'linguaguard' ? (
                  <LinguaGuardPreview />
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-[#17213B]/10 bg-[#080D25]">
                    <EditorialImage
                      src={project.imageUrl}
                      alt={project.fullTitle}
                      fallbackTitle={project.shortTitle}
                      fallbackSubtitle={project.category}
                      aspectClassName="aspect-[16/10]"
                    />
                  </div>
                )}
              </div>

              {/* 1. Overview, 2. Problem, 3. Solution */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 border-t border-[#17213B]/12 pt-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#315DAD]">
                    01 · Project Overview
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#17213B]/85">
                    {project.overview}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#315DAD]">
                    02 · Problem Statement
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#17213B]/85">
                    {project.problemStatement}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#315DAD]">
                    03 · Proposed Solution
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#17213B]/85">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>

              {/* 4. Main Features */}
              <div className="border-t border-[#17213B]/12 pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#315DAD]">
                  04 · Main Features
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.mainFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className="rounded-2xl bg-white p-5 border border-[#17213B]/8 text-sm leading-relaxed text-[#17213B]"
                    >
                      <span className="font-mono text-xs text-[#315DAD] mr-2 tabular-nums">
                        0{idx + 1}.
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5. Technical Architecture */}
              <div className="rounded-3xl bg-[#080D25] p-6 sm:p-8 text-[#F7F4ED]">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#DCEBFA]/70">
                  05 · Technical Architecture
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {project.architecture.map((node) => (
                    <div
                      key={node.stage}
                      className="rounded-2xl bg-[#101A38] p-5 border border-[#DCEBFA]/12 flex flex-col justify-between"
                    >
                      <div>
                        <span className="font-mono text-xs text-[#DCEBFA]/65 tabular-nums">
                          Stage {node.stage}
                        </span>
                        <h4 className="mt-2 font-editorial text-xl font-medium text-[#F7F4ED]">
                          {node.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[#DCEBFA]/75">
                          {node.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Technology Stack & 7. My Contribution */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 border-t border-[#17213B]/12 pt-8">
                <div className="md:col-span-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#315DAD]">
                    06 · Technology Stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-base font-editorial text-[#080D25]">
                    {project.technologies.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <span className="text-xl font-medium">{tech}</span>
                        {idx < project.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-[#315DAD]">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#315DAD]">
                    07 · My Contribution
                  </p>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#17213B]/85">
                    {project.contribution}
                  </p>
                </div>
              </div>

              {/* Next / Previous Case Study Switcher */}
              {prevProject && nextProject && (
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#17213B]/12 pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#17213B] hover:text-[#315DAD] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>
                      {prevProject.index} · {prevProject.shortTitle}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#17213B] hover:text-[#315DAD] transition-colors cursor-pointer"
                  >
                    <span>
                      {nextProject.index} · {nextProject.shortTitle}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
