import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { EditorialImage, MagneticButton } from './MotionPrimitives';
import { LinguaGuardPreview } from './LinguaGuardPreview';

interface FeaturedProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function FeaturedProjectsSection({
  onSelectProject,
}: FeaturedProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative bg-[#080D25] text-[#F7F4ED] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Section Editorial Header */}
        <div className="flex flex-col gap-6 border-b border-[#DCEBFA]/14 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DCEBFA]/70">
              Featured Case Studies
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.65rem,5vw,4.6rem)] font-medium leading-[1.03] text-[#F7F4ED]">
              Engineered <em className="italic font-normal text-[#DCEBFA]">systems</em>{' '}
              &amp; applied AI.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#DCEBFA]/72">
            Five curated engineering case studies spanning 3D oceanographic visualization, autonomous data analytics, multi-agent insurance RAG, environmental monitoring, and multilingual NLP.
          </p>
        </div>

        {/* Editorial Case Study Spreads */}
        <div className="mt-16 space-y-24 lg:space-y-32">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 border-b border-[#DCEBFA]/12 pb-20 lg:pb-28 last:border-b-0 last:pb-0"
            >
              {/* Left Column: Editorial Serif Title, Narrative & Minimal Actions */}
              <div className="lg:col-span-5 flex flex-col items-start">
                <div className="flex items-center gap-3 text-xs text-[#DCEBFA]/70">
                  <span className="font-mono text-[#DCEBFA] tabular-nums">
                    {project.index}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span className="tracking-[0.06em]">{project.category}</span>
                </div>

                <h3 className="mt-4 font-editorial text-[clamp(2.2rem,3.6vw,3.45rem)] font-medium leading-[1.06] text-[#F7F4ED]">
                  {project.fullTitle}
                </h3>

                <p className="mt-5 text-[15px] leading-[1.72] text-[#DCEBFA]/78">
                  {project.description}
                </p>

                {/* Clean Unboxed Technology Stack List */}
                <div className="mt-7 w-full border-t border-[#DCEBFA]/12 pt-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DCEBFA]/55">
                    Core Stack
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#F7F4ED]">
                    {project.technologies.map((tech, tIdx) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {tIdx < project.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-[#315DAD]">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Minimal Action Row */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <MagneticButton
                    onClick={() => onSelectProject(project)}
                    className="rounded-full bg-[#F7F4ED] px-6 py-3 text-xs sm:text-sm font-semibold text-[#080D25] transition-colors hover:bg-[#DCEBFA] gap-2"
                  >
                    <span>
                      {project.visualType === 'deepsync'
                        ? 'View Case Study & 3D Scene'
                        : 'View Case Study'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#DCEBFA]/28 px-5 py-3 text-xs sm:text-sm font-medium text-[#F7F4ED] transition-colors hover:border-[#F7F4ED] hover:bg-[#101A38] whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Large Warm Cream / Ivory Editorial Interface Surface */}
              <div className="lg:col-span-7">
                <div className="group relative rounded-[32px] bg-[#F1EBDD] p-4 sm:p-6 lg:p-7 text-[#17213B] shadow-[0_30px_90px_rgba(3,6,18,0.52)] transition-transform duration-500 hover:-translate-y-1">
                  {/* Top Editorial Framing Bar */}
                  <div className="mb-4 flex items-center justify-between px-1 text-xs text-[#69758A]">
                    <span className="font-medium text-[#17213B]">
                      {project.shortTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#315DAD] hover:text-[#080D25] cursor-pointer whitespace-nowrap"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>
                        {project.visualType === 'deepsync'
                          ? 'Launch 3D Explorer'
                          : 'Inspect Architecture'}
                      </span>
                    </button>
                  </div>

                  {/* Visual Surface: Bespoke Editorial Artwork OR Live Interactive LinguaGuard Studio */}
                  {project.visualType === 'linguaguard' ? (
                    <LinguaGuardPreview compact />
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Open full case study for ${project.shortTitle}`}
                      className="block w-full text-left overflow-hidden rounded-2xl border border-[#17213B]/10 bg-[#080D25] cursor-pointer"
                    >
                      <EditorialImage
                        src={project.imageUrl}
                        alt={project.fullTitle}
                        fallbackTitle={project.shortTitle}
                        fallbackSubtitle={project.category}
                        aspectClassName="aspect-[4/3]"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                  )}

                  {/* Bottom Subtle Architecture Highlight Strip */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#69758A]">
                    <span>{project.galleryCaption}</span>
                    <span className="font-mono text-[11px] tabular-nums text-[#315DAD]">
                      Case 0{idx + 1} / 0{PROJECTS.length}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
