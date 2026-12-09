import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { EditorialImage } from './MotionPrimitives';

interface SelectedWorkGalleryProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function SelectedWorkGallery({ onSelectProject }: SelectedWorkGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const nextIdx = Math.max(0, Math.min(PROJECTS.length - 1, activeIndex + direction));
    setActiveIndex(nextIdx);
    const cardWidth = el.firstElementChild?.clientWidth ?? 460;
    el.scrollTo({
      left: nextIdx * (cardWidth + 28),
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = (el.firstElementChild?.clientWidth ?? 460) + 28;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(PROJECTS.length - 1, idx)));
  };

  return (
    <section
      aria-label="Selected Work Visual Gallery"
      className="relative bg-[#F7F4ED] text-[#17213B] py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Header & Horizontal Controls */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#315DAD]">
              Selected Work Gallery
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.4rem,4.5vw,4.1rem)] font-medium leading-[1.05] text-[#17213B]">
              Visual <em className="italic font-normal text-[#315DAD]">storytelling</em>{' '}
              in motion.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-[#69758A] tabular-nums">
              0{activeIndex + 1} / 0{PROJECTS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={activeIndex === 0}
                aria-label="Scroll gallery left"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#17213B]/18 bg-white text-[#17213B] transition-colors hover:bg-[#080D25] hover:text-white disabled:opacity-35 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={activeIndex === PROJECTS.length - 1}
                aria-label="Scroll gallery right"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#17213B]/18 bg-white text-[#17213B] transition-colors hover:bg-[#080D25] hover:text-white disabled:opacity-35 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Showcase Rail */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="mt-12 flex gap-7 overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 lg:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] pb-6"
      >
        {PROJECTS.map((project, idx) => (
          <motion.button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.06 }}
            className="group snap-start shrink-0 w-[84vw] sm:w-[460px] lg:w-[540px] text-left cursor-pointer"
          >
            {/* Large Tall Studio Visual Frame */}
            <div className="relative overflow-hidden rounded-[28px] bg-[#080D25] border border-[#17213B]/10 shadow-[0_24px_60px_rgba(23,33,59,0.12)]">
              {project.visualType === 'linguaguard' ? (
                <div className="aspect-[16/11] w-full bg-gradient-to-br from-[#080D25] via-[#101A38] to-[#315DAD] p-8 flex flex-col justify-between text-[#F7F4ED] transition-transform duration-700 group-hover:scale-[1.02]">
                  <div className="flex items-center justify-between text-xs text-[#DCEBFA]/75">
                    <span>English · Français · தமிழ் · 日本語</span>
                    <span className="font-mono tabular-nums">NLP + Speech</span>
                  </div>
                  <div className="my-auto py-4">
                    <p className="font-editorial text-3xl sm:text-4xl italic leading-tight text-[#F7F4ED]">
                      &ldquo;Interactive translation &amp; conversational voice practice.&rdquo;
                    </p>
                    <div className="mt-6 flex items-end gap-1.5 h-10" aria-hidden="true">
                      {[30, 60, 90, 45, 75, 100, 55, 85, 40, 70, 95, 50, 65, 35].map(
                        (bar, bIdx) => (
                          <span
                            key={bIdx}
                            style={{ height: `${bar}%` }}
                            className="w-1.5 rounded-full bg-[#DCEBFA]/75"
                          />
                        )
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-[#DCEBFA]/70">
                    Text-to-Text · Speech-to-Text · Text-to-Speech
                  </p>
                </div>
              ) : (
                <EditorialImage
                  src={project.imageUrl}
                  alt={project.fullTitle}
                  fallbackTitle={project.shortTitle}
                  fallbackSubtitle={project.category}
                  aspectClassName="aspect-[16/11]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              )}

              {/* Corner Index & Hover Arrow */}
              <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F4ED]/92 text-[#080D25] transition-transform duration-300 group-hover:scale-110">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>

            {/* Clean Editorial Caption Below Image */}
            <div className="mt-5 flex items-baseline justify-between gap-4 px-1">
              <div>
                <p className="text-xs text-[#69758A]">{project.category}</p>
                <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#17213B] group-hover:text-[#315DAD] transition-colors">
                  {project.shortTitle}
                </h3>
              </div>
              <span className="font-editorial text-4xl font-normal italic text-[#315DAD]/45 tabular-nums">
                {project.index}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Progress Track */}
      <div className="mx-auto mt-6 max-w-[1320px] px-6 lg:px-10">
        <div className="h-[2px] w-full bg-[#17213B]/10 overflow-hidden rounded-full">
          <div
            className="h-full bg-[#315DAD] transition-all duration-300"
            style={{
              width: `${((activeIndex + 1) / PROJECTS.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
