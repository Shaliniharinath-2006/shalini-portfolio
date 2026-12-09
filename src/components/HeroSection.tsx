import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_ASSETS,
  PROFILE_CONFIG,
  PROJECTS,
  type ProjectCaseStudy,
} from '../data/portfolio';
import { HeroCanvas3D } from './HeroCanvas3D';
import { EditorialImage, MagneticButton } from './MotionPrimitives';

interface HeroSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 7 });
  };

  const handlePortraitLeave = () => setTilt({ x: 0, y: 0 });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#080D25] text-[#F7F4ED] flex flex-col justify-between pt-24 pb-10"
    >
      {/* Subtle atmospheric radial depth behind Three.js canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 38%, rgba(49, 93, 173, 0.24) 0%, rgba(16, 26, 56, 0.4) 36%, rgba(8, 13, 37, 0.96) 76%)',
        }}
      />

      {/* Interactive 3D orbital canvas */}
      <HeroCanvas3D />

      {/* Main Editorial Split Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-center gap-12 px-6 py-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Column: Oversized Editorial Introduction */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-medium tracking-[0.22em] text-[#DCEBFA]"
          >
            {PROFILE_CONFIG.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-editorial text-[clamp(2.65rem,4.9vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#F7F4ED] max-w-2xl"
          >
            I build <em className="italic font-normal text-[#DCEBFA]">intelligent systems</em>{' '}
            that turn complex ideas into{' '}
            <em className="italic font-normal text-[#F1EBDD]">meaningful</em> experiences.
          </motion.h1>

          {/* Professional identity — clean unboxed typography with separators */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-[15px] font-medium tracking-[0.02em] text-[#DCEBFA]"
          >
            {PROFILE_CONFIG.identities.map((role, idx) => (
              <React.Fragment key={role}>
                <span>{role}</span>
                {idx < PROFILE_CONFIG.identities.length - 1 && (
                  <span aria-hidden="true" className="text-[#315DAD]">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#DCEBFA]/78 tracking-[0.01em]"
          >
            {PROFILE_CONFIG.supportingCopy}
          </motion.p>

          {/* CTA Controls */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="rounded-full bg-[#F7F4ED] px-7 py-3.5 text-sm font-semibold text-[#080D25] transition-colors hover:bg-[#DCEBFA] gap-2"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection('contact')}
              className="rounded-full border border-[#DCEBFA]/35 bg-[#101A38]/80 px-7 py-3.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:border-[#F7F4ED] hover:bg-[#315DAD]/40"
            >
              Let&apos;s Connect
            </MagneticButton>
          </motion.div>

          {/* Subtle static availability note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-7 text-xs tracking-[0.05em] text-[#DCEBFA]/60"
          >
            {PROFILE_CONFIG.availabilityText}
          </motion.p>
        </div>

        {/* Right Column: Large Editorial Portrait + Floating Curated Project Thumbnails */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex flex-col items-center lg:items-end"
        >
          <div
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            className="relative w-full max-w-[440px]"
            style={{ perspective: '1000px' }}
          >
            {/* Subtle architectural arch frame behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-t-[240px] rounded-b-3xl border border-[#DCEBFA]/18"
            />

            <div
              className="relative overflow-hidden rounded-t-[228px] rounded-b-2xl border border-[#DCEBFA]/22 bg-[#101A38] shadow-[0_30px_90px_rgba(3,6,20,0.68)]"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <EditorialImage
                src={PORTFOLIO_ASSETS.heroPortrait}
                alt="Editorial studio portrait of Shalini H, Software Engineer and AI/ML Developer"
                fallbackTitle="Shalini H"
                fallbackSubtitle="AI/ML & Software Engineering"
                aspectClassName="aspect-[3/4]"
                imgClassName="object-top scale-[1.01]"
                priority
              />
              {/* Measured bottom scrim for crisp integration into deep navy */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080D25]/90 via-[#080D25]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-6 py-5 text-xs text-[#DCEBFA]/90">
                <div>
                  <p className="font-editorial text-lg italic text-[#F7F4ED] leading-none">
                    Shalini H
                  </p>
                  <p className="mt-1 text-[11px] text-[#DCEBFA]/75">
                    CSBS Undergraduate · AI/ML &amp; Agentic Systems
                  </p>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#DCEBFA]/70">
                  2023–2027
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Floating Featured Work Thumbnails + Scroll Indicator */}
      <div className="relative z-10 mx-auto mt-4 w-full max-w-[1320px] border-t border-[#DCEBFA]/12 px-6 pt-6 lg:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          {/* Interactive animated project preview strip */}
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
            <span className="text-[11px] tracking-[0.16em] uppercase text-[#DCEBFA]/55 shrink-0 mr-1">
              Featured Index
            </span>
            {PROJECTS.slice(0, 3).map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group flex items-center gap-3 rounded-xl border border-[#DCEBFA]/14 bg-[#101A38]/85 p-1.5 pr-4 text-left transition-all hover:border-[#DCEBFA]/45 hover:-translate-y-0.5 shrink-0 cursor-pointer"
              >
                <div className="h-10 w-14 overflow-hidden rounded-lg bg-[#080D25] shrink-0">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.shortTitle}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] text-[#DCEBFA]/60 tabular-nums">
                    {project.index}
                  </p>
                  <p className="text-xs font-medium text-[#F7F4ED] whitespace-nowrap">
                    {project.shortTitle}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Scroll Indicator */}
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#DCEBFA]/70 hover:text-[#F7F4ED] transition-colors self-start md:self-auto shrink-0 cursor-pointer"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DCEBFA]/25"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
